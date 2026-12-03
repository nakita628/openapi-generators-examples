import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BasicChannelBaseSchema,
  BasicChannelSchema,
  JsonSuccessBaseSchema,
  JsonSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsStreamIdMembers: t.procedure
    .input(type({ stream_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'subscribers?': type('number.integer[]').describe(
            'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      type({
        'include_public?': 'boolean',
        'include_web_public?': 'boolean',
        'include_subscribed?': 'boolean',
        'exclude_archived?': 'boolean',
        'include_all_active?': 'boolean',
        'include_all?': 'boolean',
        'include_default?': 'boolean',
        'include_owner_subscribed?': 'boolean',
        'include_can_access_content?': 'boolean',
      }),
    )
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'streams?': type(
            type(BasicChannelBaseSchema).and(
              type({
                stream_id: 'unknown',
                name: 'unknown',
                is_archived: 'unknown',
                description: 'unknown',
                date_created: 'unknown',
                creator_id: 'unknown | null',
                invite_only: 'unknown',
                rendered_description: 'unknown',
                is_web_public: 'unknown',
                stream_post_policy: 'unknown',
                message_retention_days: 'unknown | null',
                default_push_notifications: 'unknown',
                history_public_to_subscribers: 'unknown',
                'topics_policy?': 'unknown',
                first_message_id: 'unknown | null',
                folder_id: 'unknown | null',
                is_recently_active: 'unknown',
                is_announcement_only: 'unknown',
                'can_add_subscribers_group?': 'unknown',
                can_remove_subscribers_group: 'unknown',
                'can_administer_channel_group?': 'unknown',
                'can_delete_any_message_group?': 'unknown',
                'can_delete_own_message_group?': 'unknown',
                'can_move_messages_out_of_channel_group?': 'unknown',
                'can_move_messages_within_channel_group?': 'unknown',
                'can_send_message_group?': 'unknown',
                'can_resolve_topics_group?': 'unknown',
                can_subscribe_group: 'unknown',
                'can_create_topic_group?': 'unknown',
                subscriber_count: 'unknown',
                stream_weekly_traffic: type('number.integer | null').describe(
                  'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                ),
                'is_default?': type('boolean').describe(
                  'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                ),
                '+': 'reject',
              }),
            ),
          )
            .array()
            .describe('A list of channel objects with details on the requested channels.\n'),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamId: t.procedure
    .input(type({ stream_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'stream?': BasicChannelSchema,
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStreamsStreamId: t.procedure
    .input(type({ stream_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStreamsStreamId: t.procedure
    .input(type({ stream_id: 'number.integer' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsStreamIdEmailAddress: t.procedure
    .input(type({ stream_id: 'number.integer', 'sender_id?': 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          'email?': type('string').describe('Email address of the channel.\n'),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsStreamIdDeleteTopic: t.procedure
    .input(type({ stream_id: 'number.integer' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'ignored_parameters_unsupported?': 'unknown',
          complete: type('boolean').describe(
            'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
          ),
          '+': 'reject',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
