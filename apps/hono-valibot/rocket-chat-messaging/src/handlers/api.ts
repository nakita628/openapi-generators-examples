import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            roomId: v.pipe(
              v.string(),
              v.description('The room ID. Required when deleting by `msgId`.'),
            ),
            msgId: v.pipe(
              v.string(),
              v.description('The ID of the message to delete. Required together with `roomId`.'),
            ),
            fileId: v.pipe(
              v.string(),
              v.description(
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
              ),
            ),
            asUser: v.pipe(
              v.boolean(),
              v.description(
                'Should the message be deleted as the user who sent it? It is `false` by default.',
              ),
            ),
          }),
        ),
        v.description('Provide either `roomId` and `msgId` together, or `fileId` on its own.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.react',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID to react to.')),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
            ),
          ),
        ),
        reaction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The reaction to use. It's required if you aren't using the `emoji` parameter.",
            ),
          ),
        ),
        shouldReact: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean to specify if the reaction should be added or removed.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.update',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID where the message is.')),
        msgId: v.pipe(v.string(), v.description('The message ID to update.')),
        text: v.pipe(v.string(), v.description('Updated text for the message.')),
        previewUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array to define which URL previews should be retrieved from each message.',
            ),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
            ),
            v.metadata({ examples: [{ priority: 'high' }] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.reportMessage',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID to report.')),
        description: v.pipe(v.string(), v.description('The description of report.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.followMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ mid: v.pipe(v.string(), v.description('The `id` of the message to follow.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ mid: v.pipe(v.string(), v.description('The message ID to unfollow.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessage',
    sValidator('query', v.object({ msgId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadsList',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        rid: v.string(),
        type: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        since: v.string(),
        roomId: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDiscussions',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        text: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        messageId: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.getMessages',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        messageIds: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1), v.maxLength(100)),
          v.description('The IDs of the messages to fetch.'),
          v.metadata({ examples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        tmid: v.string(),
        aroundId: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.readThread',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        tmid: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("The ID of the thread's main message."),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.ignoreUser',
    sValidator(
      'query',
      v.object({
        rid: v.string(),
        userId: v.string(),
        ignore: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.pinMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID that you want to pin.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unPinMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID you want to to unpin.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.postMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          alias: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name to display on the message instead of your name. Your username is still displayed.',
              ),
            ),
          ),
          avatar: v.optional(
            v.pipe(
              v.string(),
              v.description('The URL of an image to display as the message avatar.'),
            ),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji to display as the message avatar.'),
              v.metadata({ examples: [':smile:'] }),
            ),
          ),
          roomId: v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
            ),
            v.metadata({ examples: ['#general'] }),
          ),
          text: v.optional(v.pipe(v.string(), v.description('The message text to send.'))),
          parseUrls: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              ),
            ),
          ),
          attachments: v.optional(
            v.array(
              v.partial(
                v.object({
                  audio_url: v.pipe(
                    v.string(),
                    v.description(
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    ),
                  ),
                  author_icon: v.pipe(
                    v.string(),
                    v.description("Displays a tiny icon to the left of the author's name."),
                  ),
                  author_link: v.pipe(
                    v.string(),
                    v.description(
                      "Providing this makes the author's name clickable and points to the provided link.",
                    ),
                  ),
                  author_name: v.pipe(v.string(), v.description('Name of the author.')),
                  collapsed: v.pipe(
                    v.boolean(),
                    v.description(
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    ),
                  ),
                  color: v.pipe(
                    v.string(),
                    v.description(
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    ),
                  ),
                  fields: v.array(
                    v.object({
                      short: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Whether this field should be a short field.'),
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('The title of this field.')),
                      value: v.pipe(
                        v.string(),
                        v.description(
                          'The value of this field, displayed underneath the title value.',
                        ),
                      ),
                    }),
                  ),
                  image_url: v.pipe(
                    v.string(),
                    v.description('The URL of the image to display in the attachment.'),
                  ),
                  message_link: v.pipe(
                    v.string(),
                    v.description(
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    ),
                  ),
                  text: v.pipe(v.string(), v.description('The text to display in the attachment.')),
                  thumb_url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                    ),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description(
                      'Title to display for this attachment, displays under the author.',
                    ),
                  ),
                  title_link: v.pipe(
                    v.string(),
                    v.description(
                      'Providing this makes the title clickable, pointing to this link.',
                    ),
                  ),
                  title_link_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                    ),
                  ),
                  ts: v.pipe(
                    v.string(),
                    v.description('Displays the time next to the text portion.'),
                  ),
                  video_url: v.pipe(
                    v.string(),
                    v.description(
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    ),
                  ),
                }),
              ),
            ),
          ),
          tmid: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
              ),
            ),
          ),
          customFields: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              ),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
          ),
        }),
        v.object({
          alias: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name to display on the message instead of your name. Your username is still displayed.',
              ),
            ),
          ),
          avatar: v.optional(
            v.pipe(
              v.string(),
              v.description('The URL of an image to display as the message avatar.'),
            ),
          ),
          channel: v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
            ),
            v.metadata({ examples: ['#test-room'] }),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji to display as the message avatar.'),
              v.metadata({ examples: [':smile:'] }),
            ),
          ),
          text: v.optional(v.pipe(v.string(), v.description('The message text to send.'))),
          parseUrls: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              ),
            ),
          ),
          attachments: v.optional(
            v.array(
              v.partial(
                v.object({
                  audio_url: v.pipe(
                    v.string(),
                    v.description(
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    ),
                  ),
                  author_icon: v.pipe(
                    v.string(),
                    v.description("Displays a tiny icon to the left of the author's name."),
                  ),
                  author_link: v.pipe(
                    v.string(),
                    v.description(
                      "Providing this makes the author's name clickable and points to the provided link.",
                    ),
                  ),
                  author_name: v.pipe(v.string(), v.description('Name of the author.')),
                  collapsed: v.pipe(
                    v.boolean(),
                    v.description(
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    ),
                  ),
                  color: v.pipe(
                    v.string(),
                    v.description(
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    ),
                  ),
                  fields: v.array(
                    v.object({
                      short: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Whether this field should be a short field.'),
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('The title of this field.')),
                      value: v.pipe(
                        v.string(),
                        v.description(
                          'The value of this field, displayed underneath the title value.',
                        ),
                      ),
                    }),
                  ),
                  image_url: v.pipe(
                    v.string(),
                    v.description('The URL of the image to display in the attachment.'),
                  ),
                  message_link: v.pipe(
                    v.string(),
                    v.description(
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    ),
                  ),
                  text: v.pipe(v.string(), v.description('The text to display in the attachment.')),
                  thumb_url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                    ),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description(
                      'Title to display for this attachment, displays under the author.',
                    ),
                  ),
                  title_link: v.pipe(
                    v.string(),
                    v.description(
                      'Providing this makes the title clickable, pointing to this link.',
                    ),
                  ),
                  title_link_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                    ),
                  ),
                  ts: v.pipe(
                    v.string(),
                    v.description('Displays the time next to the text portion.'),
                  ),
                  video_url: v.pipe(
                    v.string(),
                    v.description(
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    ),
                  ),
                }),
              ),
            ),
          ),
          customFields: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              ),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.search',
    sValidator(
      'query',
      v.object({
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        roomId: v.string(),
        searchText: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.sendMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        message: v.pipe(
          v.object({
            t: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
                ),
              ),
            ),
            rid: v.pipe(v.string(), v.description('The room ID where the message is to be sent.')),
            msg: v.optional(v.pipe(v.string(), v.description('The message text to send.'))),
            alias: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
                ),
              ),
            ),
            emoji: v.optional(
              v.pipe(v.string(), v.description('An emoji to display as the message avatar.')),
            ),
            avatar: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
                ),
              ),
            ),
            attachments: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      audio_url: v.pipe(
                        v.string(),
                        v.description(
                          "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                        ),
                      ),
                      author_icon: v.pipe(
                        v.string(),
                        v.description("Displays a tiny icon to the left of the author's name."),
                      ),
                      author_link: v.pipe(
                        v.string(),
                        v.description(
                          'Providing this makes the author name clickable and points to this link.',
                        ),
                      ),
                      author_name: v.pipe(v.string(), v.description('Name of the author.')),
                      collapsed: v.pipe(
                        v.boolean(),
                        v.description(
                          'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                        ),
                      ),
                      color: v.pipe(
                        v.string(),
                        v.description(
                          "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                        ),
                      ),
                      fields: v.array(
                        v.object({
                          short: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Whether this field should be a short field.'),
                            ),
                          ),
                          title: v.pipe(v.string(), v.description('The title of this field.')),
                          value: v.pipe(
                            v.string(),
                            v.description(
                              'The value of this field, displayed underneath the title value.',
                            ),
                          ),
                        }),
                      ),
                      image_url: v.pipe(
                        v.string(),
                        v.description('The URL of the image to display in the attachment.'),
                      ),
                      message_link: v.pipe(
                        v.string(),
                        v.description(
                          'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                        ),
                      ),
                      text: v.pipe(
                        v.string(),
                        v.description('The text to display in the attachment.'),
                      ),
                      thumb_url: v.pipe(
                        v.string(),
                        v.description(
                          'The URL of a thumbnail image to display to the left of the attachment text.',
                        ),
                      ),
                      title: v.pipe(
                        v.string(),
                        v.description(
                          'Title to display for this attachment, displays under the author.',
                        ),
                      ),
                      title_link: v.pipe(
                        v.string(),
                        v.description(
                          'Providing this makes the title clickable, pointing to this link.',
                        ),
                      ),
                      title_link_download: v.pipe(
                        v.boolean(),
                        v.description(
                          'When this is true, a download icon appears and clicking this saves the link to file.',
                        ),
                      ),
                      ts: v.pipe(
                        v.string(),
                        v.description('Displays the time next to the text portion.'),
                      ),
                      video_url: v.pipe(
                        v.string(),
                        v.description(
                          "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('An array of attachment objects with the following properties.'),
              ),
            ),
            tmid: v.optional(
              v.pipe(v.string(), v.description('The ID of the message to reply to in a thread.')),
            ),
            tshow: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
                ),
              ),
            ),
            blocks: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      text: v.partial(v.object({ type: v.string(), text: v.string() })),
                      fields: v.array(v.partial(v.object({ type: v.string(), text: v.string() }))),
                    }),
                  ),
                ),
                v.description(
                  "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
                ),
              ),
            ),
            customFields: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                ),
                v.metadata({ examples: [{ priority: 'high' }] }),
              ),
            ),
            _id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                ),
                v.metadata({ examples: ['Kx7Pq2LmZr4TnB9vW'] }),
              ),
            ),
            location: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                ),
                v.metadata({ examples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }] }),
              ),
            ),
            groupable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            parseUrls: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            text: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                ),
                v.metadata({ examples: ['Hello from the API'] }),
              ),
            ),
            e2e: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                ),
                v.metadata({ examples: ['pending'] }),
              ),
            ),
            e2eMentions: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                ),
                v.metadata({
                  examples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
                }),
              ),
            ),
            content: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
                ),
                v.metadata({
                  examples: [
                    {
                      algorithm: 'rc.v2.aes-sha2',
                      ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                      iv: 'c2FtcGxlLWl2LXZhbHVl',
                      kid: 'a1b2c3d4-kid',
                    },
                  ],
                }),
              ),
            ),
          }),
          v.description(
            'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          ),
        ),
        previewUrls: v.optional(
          v.pipe(v.array(v.string()), v.description('The URLs in `msg` to preview.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.starMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ messageId: v.pipe(v.string(), v.description('The message ID to star.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unStarMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ messageId: v.pipe(v.string(), v.description('The message ID to unstar.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    sValidator(
      'query',
      v.object({
        sort: v.optional(v.any()),
        rid: v.pipe(v.string(), v.metadata({ examples: ['J8Sqi5zPw62WgE4Md'] })),
        updatedSince: v.pipe(v.string(), v.metadata({ examples: ['2026-01-01T00:00:00Z'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        updatedSince: v.string(),
        tmid: v.string(),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncMessages',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        fromTs: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
        type: v.optional(v.picklist(['UPDATED', 'DELETED'])),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getURLPreview',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['Xnb2kLD2Pnhdwe3RH'] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['http://www.w3schools.com/tags/movie.mp4'] }),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/im.blockUser',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The direct message room ID.')),
        block: v.pipe(
          v.boolean(),
          v.description('Set to `true` to block the other user, or `false` to unblock them.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.close',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.object({ roomId: v.pipe(v.string(), v.description('The room ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.counters',
    sValidator('query', v.object({ roomId: v.string(), userId: v.optional(v.string()) })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          username: v.pipe(
            v.string(),
            v.description('The username of the user to open a direct message session.'),
            v.metadata({ examples: ['kim.dok'] }),
          ),
          excludeSelf: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
        }),
        v.object({
          usernames: v.pipe(
            v.string(),
            v.description(
              'Comma-separated list of usernames to open a multiple direct message session.',
            ),
            v.metadata({ examples: ['kim.dok,g1'] }),
          ),
          excludeSelf: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
            ),
          ),
        }),
        v.object({
          username: v.pipe(v.string(), v.description('The username of the user in the DM.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.files',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
          typeGroup: v.string(),
          name: v.string(),
          roomId: v.string(),
          username: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.history',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        latest: v.optional(v.string()),
        oldest: v.optional(v.string()),
        inclusive: v.optional(v.string()),
        showThreadMessages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        unreads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list.everyone',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.members',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
          roomId: v.string(),
          username: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          roomId: v.string(),
          username: v.string(),
          mentionIds: v.string(),
          starredIds: v.string(),
          pinned: v.string(),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages.others',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.open',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.object({ roomId: v.pipe(v.string(), v.description('The room ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.setTopic',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID of the direct message.')),
        topic: v.pipe(v.string(), v.description('The topic of the DM.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    sValidator('query', v.object({ targetLanguage: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The room's id to apply setting.")),
        field: v.pipe(v.string(), v.description("The setting to apply to user's subscription.")),
        value: v.pipe(
          v.boolean(),
          v.description(
            'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
          ),
        ),
        defaultLanguage: v.optional(v.pipe(v.string(), v.description('The default language.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        messageId: v.pipe(v.string(), v.description("The message's id to be translated.")),
        targetLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('The target language that the message will be translated.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
