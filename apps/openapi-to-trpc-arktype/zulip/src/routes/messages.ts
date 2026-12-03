import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnchorSchema,
  AttachmentSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
  MessagesBaseSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessages: t.procedure
    .input(
      type({
        'anchor?': AnchorSchema,
        'include_anchor?': 'boolean',
        'anchor_date?': 'string',
        'num_before?': 'number.integer >= 0',
        'num_after?': 'number.integer >= 0',
        'client_gravatar?': 'boolean',
        'apply_markdown?': 'boolean',
        'use_first_unread_anchor?': 'boolean',
        'allow_empty_topic_name?': 'boolean',
      }),
    )
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          result: 'unknown',
          msg: 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'anchor?': type('number.integer').describe(
            'The same `anchor` specified in the request (or the computed one, if\n`use_first_unread_anchor` is `true`).\n\nOnly present if `message_ids` is not provided.\n',
          ),
          'found_newest?': type('boolean').describe(
            'Whether the server promises that the `messages` list includes the very\nnewest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
          ),
          'found_oldest?': type('boolean').describe(
            'Whether the server promises that the `messages` list includes the very\noldest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
          ),
          'found_anchor?': type('boolean').describe(
            'Whether the anchor message is included in the\nresponse. If the message with the ID specified\nin the request does not exist, did not match\nthe narrow, or was excluded via\n`"include_anchor": false`, this will be false.\n',
          ),
          'history_limited?': type('boolean').describe(
            'Whether the message history was limited due to\nplan restrictions. This flag is set to `true`\nonly when the oldest messages(`found_oldest`)\nmatching the narrow is fetched.\n',
          ),
          messages: type(
            type(MessagesBaseSchema).and(
              type({
                'avatar_url?': 'unknown | null',
                'client?': 'unknown',
                'content?': 'unknown',
                'content_type?': 'unknown',
                'display_recipient?': 'unknown',
                'edit_history?': 'unknown',
                'id?': 'unknown',
                'is_me_message?': 'unknown',
                'last_edit_timestamp?': 'unknown',
                'last_moved_timestamp?': 'unknown',
                'reactions?': 'unknown',
                'recipient_id?': 'unknown',
                'sender_email?': 'unknown',
                'sender_full_name?': 'unknown',
                'sender_id?': 'unknown',
                'sender_realm_str?': 'unknown',
                'stream_id?': 'unknown',
                'subject?': 'unknown',
                'submessages?': 'unknown',
                'timestamp?': 'unknown',
                'topic_links?': 'unknown',
                'type?': 'unknown',
                'flags?': type('string[]').describe(
                  "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                ),
                'match_content?': type('string').describe(
                  'Only present if keyword search was included among the narrow parameters.\n\nHTML content of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                ),
                'match_subject?': type('string').describe(
                  'Only present if keyword search was included among the narrow parameters.\n\nHTML-escaped topic of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                ),
                '+': 'reject',
              }),
            ),
          )
            .array()
            .describe(
              'An array of `message` objects.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessages: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          id: type('number.integer').describe('The unique ID assigned to the sent message.\n'),
          message_url: type('string').describe(
            "A URL that [links directly to the sent\nmessage](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nwithin its conversation.\n\nFor channel messages, [the channel's name is included in the\nURL](/api/zulip-urls#encoding-channels) only when the sender has access to\nthe channel's metadata. Otherwise, a URL referencing the channel by ID alone\nis returned, so that the channel's name is not revealed to a sender who\ncannot otherwise access it (such as a bot with permission to post to the\nchannel but not to read it).\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n",
          ),
          message_link: type('string').describe(
            'A [Markdown link](/help/format-your-message-using-markdown#links) to the\nsent message within its conversation, matching the link produced by the\n["Copy link to\nmessage"](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nfeature in the Zulip web app; for example,\n`[#channel name > topic name @ 💬](message_url)`.\n\nFor direct messages, and for channel messages where the channel name is\nomitted from `message_url` as described above, this is the same plain URL as\n`message_url` since there is no suitable text label for the Markdown link\nformatting.\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n',
          ),
          'automatic_new_visibility_policy?': type('2 | 3').describe(
            "If the message's sender had configured their [visibility policy settings](/help/mute-a-topic)\nto potentially automatically follow or unmute topics when sending messages,\nand one of these policies did in fact change the user's visibility policy\nfor the topic where this message was sent, the new value for that user's\nvisibility policy for the recipient topic.\n\nOnly present if the sender's visibility was in fact changed.\n\nThe value can be either [unmuted or followed](/api/update-user-topic#parameter-visibility_policy).\n\nClients will also be notified about the change in policy via a\n`user_topic` event as usual. This field is intended to be used by clients\nto explicitly inform the user when a topic's visibility policy was changed\nautomatically due to sending a message.\n\nFor example, the Zulip web application uses this field to decide whether\nto display a warning or notice suggesting to unmute the topic after\nsending a message to a muted channel. Such a notice would be confusing in\nthe event that the act of sending the message had already resulted in the\nuser automatically unmuting or following the topic in question.\n\n**Changes**: New in Zulip 8.0 (feature level 218).\n",
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdHistory: t.procedure
    .input(type({ message_id: 'number.integer', 'allow_empty_topic_name?': 'boolean' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'message_history?': type(
            type({
              'topic?': type('string').describe(
                'The topic of the message immediately\nafter this edit event.\n',
              ),
              'prev_topic?': type('string').describe(
                "Only present if message's topic was edited.\n\nThe topic of the message immediately\nprior to this edit event.\n",
              ),
              'stream?': type('number.integer').describe(
                "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
              ),
              'prev_stream?': type('number.integer').describe(
                "Only present if message's channel was edited.\n\nThe ID of the channel containing the message immediately\nprior to this edit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
              ),
              'content?': type('string').describe(
                'The raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message\nimmediately after this edit event.\n',
              ),
              'rendered_content?': type('string').describe(
                "The rendered HTML representation of `content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
              ),
              'prev_content?': type('string').describe(
                "Only present if message's content was edited.\n\nThe raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message immediately\nprior to this edit event.\n",
              ),
              'prev_rendered_content?': type('string').describe(
                "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
              ),
              'user_id?': type('number.integer | null').describe(
                'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
              ),
              'content_html_diff?': type('string').describe(
                "Only present if message's content was edited.\n\nAn HTML diff between this version of the message\nand the previous one.\n",
              ),
              'timestamp?': type('number.integer').describe('The UNIX timestamp for this edit.\n'),
              '+': 'reject',
            }),
          )
            .array()
            .describe(
              'A chronologically sorted, oldest to newest, array\nof `snapshot` objects, each one with the values of\nthe message after the edit.\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesFlags: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'messages?': type('number.integer[]').describe(
            'An array with the IDs of the modified messages.\n',
          ),
          'ignored_because_not_subscribed_channels?': type('number.integer[]').describe(
            'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesFlagsNarrow: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          processed_count: type('number.integer').describe(
            'The number of messages that were within the\nupdate range (at most `num_before + 1 +\nnum_after`).\n',
          ),
          updated_count: type('number.integer').describe(
            "The number of messages where the flag's\nvalue was changed (at most\n`processed_count`).\n",
          ),
          first_processed_id: type('number.integer | null').describe(
            'The ID of the oldest message within the\nupdate range, or `null` if the range was\nempty.\n',
          ),
          last_processed_id: type('number.integer | null').describe(
            'The ID of the newest message within the\nupdate range, or `null` if the range was\nempty.\n',
          ),
          found_oldest: type('boolean').describe(
            'Whether the update range reached backward\nfar enough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`first_processed_id`).\n',
          ),
          found_newest: type('boolean').describe(
            'Whether the update range reached forward far\nenough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`last_processed_id`).\n',
          ),
          'ignored_because_not_subscribed_channels?': type('number.integer[]').describe(
            'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesRender: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'rendered?': type('string').describe('The rendered HTML.\n'),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesMessageIdReactions: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesMessageIdReactions: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdReadReceipts: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'user_ids?': type('number.integer[]').describe(
            'An array of IDs of users who have marked the target message as\nread and whose read status is available to the current user.\n\nThe IDs of users who have disabled sending read receipts\n(`"send_read_receipts": false`) will never appear in the response,\nnor will the message\'s sender. Additionally, the IDs of any users\nwho have been muted by the current user or who have muted the\ncurrent user will not be included in the response.\n\nThe current user\'s ID will appear if they have marked the target\nmessage as read.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), the IDs of\nusers who have been muted by or have muted the current user were\nincluded in the response.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMatchesNarrow: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'messages?': type({
            '[string]': type({
              'match_content?': type('string').describe(
                'HTML content of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included, wrapping the matches for the search keywords.\n',
              ),
              'match_subject?': type('string').describe(
                'HTML-escaped topic of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included wrapping the matches for the search keywords.\n',
              ),
              '+': 'reject',
            }).describe(
              '`message_id`: The ID of the message that matches the narrow. No record will be returned\nfor queried messages that do not match the narrow.\n',
            ),
          }).describe(
            'A dictionary with a key for each queried message that matches the narrow,\nwith message IDs as keys and search rendering data as values.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageId: t.procedure
    .input(
      type({
        message_id: 'number.integer',
        'apply_markdown?': 'boolean',
        'allow_empty_topic_name?': 'boolean',
      }),
    )
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'raw_content?': type('string').describe(
            'The raw Markdown content of the message.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n\n**Deprecated** and to be removed once no longer required for\nlegacy clients. Modern clients should prefer passing\n`"apply_markdown": false` to request raw message content.\n',
          ),
          'message?': type(MessagesBaseSchema)
            .and(
              type({
                'avatar_url?': 'unknown | null',
                'client?': 'unknown',
                'content?': 'unknown',
                'content_type?': 'unknown',
                'display_recipient?': 'unknown',
                'edit_history?': 'unknown',
                'id?': 'unknown',
                'is_me_message?': 'unknown',
                'last_edit_timestamp?': 'unknown',
                'last_moved_timestamp?': 'unknown',
                'reactions?': 'unknown',
                'recipient_id?': 'unknown',
                'sender_email?': 'unknown',
                'sender_full_name?': 'unknown',
                'sender_id?': 'unknown',
                'sender_realm_str?': 'unknown',
                'stream_id?': 'unknown',
                'subject?': 'unknown',
                'submessages?': 'unknown',
                'timestamp?': 'unknown',
                'topic_links?': 'unknown',
                'type?': 'unknown',
                'flags?': type('string[]').describe(
                  "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                ),
                '+': 'reject',
              }),
            )
            .describe(
              'An object containing details of the message.\n\n**Changes**: New in Zulip 5.0 (feature level 120).\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessagesMessageId: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMessagesMessageId: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'detached_uploads?': type(AttachmentSchema)
            .array()
            .describe(
              'Details on all files uploaded by the acting user whose only references\nwere removed when editing this message. Clients should ask the acting user\nif they wish to delete the uploaded files returned in this response,\nwhich might otherwise remain visible only in message edit history.\n\nNote that [access to message edit history][edit-history-access]\nis configurable; this detail may be important in presenting the\nquestion clearly to users.\n\nNew in Zulip 10.0 (feature level 285).\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n',
            ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesMessageIdReport: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesMessageIdTyping: t.procedure
    .input(type({ message_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
