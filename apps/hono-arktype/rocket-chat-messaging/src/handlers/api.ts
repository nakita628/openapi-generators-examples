import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'roomId?': type('string').describe('The room ID. Required when deleting by `msgId`.'),
        'msgId?': type('string').describe(
          'The ID of the message to delete. Required together with `roomId`.',
        ),
        'fileId?': type('string').describe(
          'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
        ),
        'asUser?': type('boolean').describe(
          'Should the message be deleted as the user who sent it? It is `false` by default.',
        ),
      }).describe('Provide either `roomId` and `msgId` together, or `fileId` on its own.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.react',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        messageId: type('string').describe('The message ID to react to.'),
        'emoji?': type('string').describe(
          "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
        ),
        'reaction?': type('string').describe(
          "The reaction to use. It's required if you aren't using the `emoji` parameter.",
        ),
        'shouldReact?': type('boolean').describe(
          'Boolean to specify if the reaction should be added or removed.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.update',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The room ID where the message is.'),
        msgId: type('string').describe('The message ID to update.'),
        text: type('string').describe('Updated text for the message.'),
        'previewUrls?': type('string[]').describe(
          'An array to define which URL previews should be retrieved from each message.',
        ),
        'customFields?': type({}).describe(
          "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.reportMessage',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        messageId: type('string').describe('The message ID to report.'),
        description: type('string').describe('The description of report.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.followMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ mid: type('string').describe('The `id` of the message to follow.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ mid: type('string').describe('The message ID to unfollow.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessage',
    sValidator('query', type({ msgId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadsList',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        rid: 'string',
        'type?': 'string',
        'text?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        since: 'string',
        roomId: 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDiscussions',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'text?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        messageId: 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.getMessages',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        messageIds: type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 100'))
          .describe('The IDs of the messages to fetch.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        tmid: 'string',
        'aroundId?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.readThread',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        tmid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe("The ID of the thread's main message."),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.ignoreUser',
    sValidator(
      'query',
      type({
        rid: 'string',
        userId: 'string',
        ignore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.pinMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ messageId: type('string').describe('The message ID that you want to pin.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unPinMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ messageId: type('string').describe('The message ID you want to to unpin.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.postMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'alias?': type('string').describe(
            'The name to display on the message instead of your name. Your username is still displayed.',
          ),
          'avatar?': type('string').describe(
            'The URL of an image to display as the message avatar.',
          ),
          'emoji?': type('string').describe('An emoji to display as the message avatar.'),
          roomId: type('string | string[]').describe(
            'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
          ),
          'text?': type('string').describe('The message text to send.'),
          'parseUrls?': type('boolean').describe(
            'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
          ),
          'attachments?': type(
            type({
              'audio_url?': type('string').describe(
                "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
              ),
              'author_icon?': type('string').describe(
                "Displays a tiny icon to the left of the author's name.",
              ),
              'author_link?': type('string').describe(
                "Providing this makes the author's name clickable and points to the provided link.",
              ),
              'author_name?': type('string').describe('Name of the author.'),
              'collapsed?': type('boolean').describe(
                'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              ),
              'color?': type('string').describe(
                "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
              ),
              'fields?': type(
                type({
                  'short?': type('boolean').describe('Whether this field should be a short field.'),
                  title: type('string').describe('The title of this field.'),
                  value: type('string').describe(
                    'The value of this field, displayed underneath the title value.',
                  ),
                }),
              ).array(),
              'image_url?': type('string').describe(
                'The URL of the image to display in the attachment.',
              ),
              'message_link?': type('string').describe(
                'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
              ),
              'text?': type('string').describe('The text to display in the attachment.'),
              'thumb_url?': type('string').describe(
                'The URL of a thumbnail image to display to the left of the attachment text.',
              ),
              'title?': type('string').describe(
                'Title to display for this attachment, displays under the author.',
              ),
              'title_link?': type('string').describe(
                'Providing this makes the title clickable, pointing to this link.',
              ),
              'title_link_download?': type('boolean').describe(
                'When this is true, a download icon appears and clicking this saves the link to file.',
              ),
              'ts?': type('string').describe('Displays the time next to the text portion.'),
              'video_url?': type('string').describe(
                "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
              ),
            }),
          ).array(),
          'tmid?': type('string').describe(
            'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
          ),
          'customFields?': type({}).describe(
            "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          ),
        }),
      ).or(
        type({
          'alias?': type('string').describe(
            'The name to display on the message instead of your name. Your username is still displayed.',
          ),
          'avatar?': type('string').describe(
            'The URL of an image to display as the message avatar.',
          ),
          channel: type('string | string[]').describe(
            'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
          ),
          'emoji?': type('string').describe('An emoji to display as the message avatar.'),
          'text?': type('string').describe('The message text to send.'),
          'parseUrls?': type('boolean').describe(
            'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
          ),
          'attachments?': type(
            type({
              'audio_url?': type('string').describe(
                "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
              ),
              'author_icon?': type('string').describe(
                "Displays a tiny icon to the left of the author's name.",
              ),
              'author_link?': type('string').describe(
                "Providing this makes the author's name clickable and points to the provided link.",
              ),
              'author_name?': type('string').describe('Name of the author.'),
              'collapsed?': type('boolean').describe(
                'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              ),
              'color?': type('string').describe(
                "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
              ),
              'fields?': type(
                type({
                  'short?': type('boolean').describe('Whether this field should be a short field.'),
                  title: type('string').describe('The title of this field.'),
                  value: type('string').describe(
                    'The value of this field, displayed underneath the title value.',
                  ),
                }),
              ).array(),
              'image_url?': type('string').describe(
                'The URL of the image to display in the attachment.',
              ),
              'message_link?': type('string').describe(
                'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
              ),
              'text?': type('string').describe('The text to display in the attachment.'),
              'thumb_url?': type('string').describe(
                'The URL of a thumbnail image to display to the left of the attachment text.',
              ),
              'title?': type('string').describe(
                'Title to display for this attachment, displays under the author.',
              ),
              'title_link?': type('string').describe(
                'Providing this makes the title clickable, pointing to this link.',
              ),
              'title_link_download?': type('boolean').describe(
                'When this is true, a download icon appears and clicking this saves the link to file.',
              ),
              'ts?': type('string').describe('Displays the time next to the text portion.'),
              'video_url?': type('string').describe(
                "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
              ),
            }),
          ).array(),
          'customFields?': type({}).describe(
            "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.search',
    sValidator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        roomId: 'string',
        searchText: 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.sendMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        message: type({
          't?': type('string').describe(
            'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
          ),
          rid: type('string').describe('The room ID where the message is to be sent.'),
          'msg?': type('string').describe('The message text to send.'),
          'alias?': type('string').describe(
            'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
          ),
          'emoji?': type('string').describe('An emoji to display as the message avatar.'),
          'avatar?': type('string').describe(
            'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
          ),
          'attachments?': type(
            type({
              'audio_url?': type('string').describe(
                "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
              ),
              'author_icon?': type('string').describe(
                "Displays a tiny icon to the left of the author's name.",
              ),
              'author_link?': type('string').describe(
                'Providing this makes the author name clickable and points to this link.',
              ),
              'author_name?': type('string').describe('Name of the author.'),
              'collapsed?': type('boolean').describe(
                'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
              ),
              'color?': type('string').describe(
                "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
              ),
              'fields?': type(
                type({
                  'short?': type('boolean').describe('Whether this field should be a short field.'),
                  title: type('string').describe('The title of this field.'),
                  value: type('string').describe(
                    'The value of this field, displayed underneath the title value.',
                  ),
                }),
              ).array(),
              'image_url?': type('string').describe(
                'The URL of the image to display in the attachment.',
              ),
              'message_link?': type('string').describe(
                'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
              ),
              'text?': type('string').describe('The text to display in the attachment.'),
              'thumb_url?': type('string').describe(
                'The URL of a thumbnail image to display to the left of the attachment text.',
              ),
              'title?': type('string').describe(
                'Title to display for this attachment, displays under the author.',
              ),
              'title_link?': type('string').describe(
                'Providing this makes the title clickable, pointing to this link.',
              ),
              'title_link_download?': type('boolean').describe(
                'When this is true, a download icon appears and clicking this saves the link to file.',
              ),
              'ts?': type('string').describe('Displays the time next to the text portion.'),
              'video_url?': type('string').describe(
                "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
              ),
            }),
          )
            .array()
            .describe('An array of attachment objects with the following properties.'),
          'tmid?': type('string').describe('The ID of the message to reply to in a thread.'),
          'tshow?': type('boolean').describe(
            'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
          ),
          'blocks?': type(
            type({
              'type?': 'string',
              'text?': type({ 'type?': 'string', 'text?': 'string' }),
              'fields?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
            }),
          )
            .array()
            .describe(
              "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
            ),
          'customFields?': type({}).describe(
            "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
          ),
          '_id?': type('string').describe(
            "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
          ),
          'location?': type({}).describe(
            "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
          ),
          'groupable?': type('boolean').describe(
            "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
          ),
          'parseUrls?': type('boolean').describe(
            'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
          ),
          'text?': type('string').describe(
            'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
          ),
          'e2e?': type('string').describe(
            'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
          ),
          'e2eMentions?': type({}).describe(
            'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
          ),
          'content?': type({}).describe(
            'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
          ),
        }).describe(
          'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
        ),
        'previewUrls?': type('string[]').describe('The URLs in `msg` to preview.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.starMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ messageId: type('string').describe('The message ID to star.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unStarMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ messageId: type('string').describe('The message ID to unstar.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    sValidator('query', type({ 'sort?': 'unknown', rid: 'string', updatedSince: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        updatedSince: 'string',
        tmid: 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncMessages',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'fromTs?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'next?': 'string',
        'previous?': 'string',
        'type?': "'UPDATED' | 'DELETED'",
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getURLPreview',
    sValidator('query', type({ roomId: 'string', url: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/im.blockUser',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The direct message room ID.'),
        block: type('boolean').describe(
          'Set to `true` to block the other user, or `false` to unblock them.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.close',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ roomId: type('string').describe('The room ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.counters',
    sValidator('query', type({ roomId: 'string', 'userId?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type(
        type({
          username: type('string').describe(
            'The username of the user to open a direct message session.',
          ),
          'excludeSelf?': type('boolean').describe(
            'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
          ),
        }),
      ).or(
        type({
          usernames: type('string').describe(
            'Comma-separated list of usernames to open a multiple direct message session.',
          ),
          'excludeSelf?': type('boolean').describe(
            'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type(
        type({
          roomId: type('string').describe(
            "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
          ),
        }),
      ).or(type({ username: type('string').describe('The username of the user in the DM.') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.files',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'typeGroup?': 'string',
        'name?': 'string',
        'roomId?': 'string',
        'username?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.history',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'latest?': 'string',
        'oldest?': 'string',
        'inclusive?': 'string',
        'showThreadMessages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list.everyone',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.members',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'roomId?': 'string',
        'username?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'roomId?': 'string',
        'username?': 'string',
        'mentionIds?': 'string',
        'starredIds?': 'string',
        'pinned?': 'string',
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages.others',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.open',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ roomId: type('string').describe('The room ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.setTopic',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The room ID of the direct message.'),
        topic: type('string').describe('The topic of the DM.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    sValidator('query', type({ targetLanguage: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The room's id to apply setting."),
        field: type('string').describe("The setting to apply to user's subscription."),
        value: type('boolean').describe(
          'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
        ),
        'defaultLanguage?': type('string').describe('The default language.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        messageId: type('string').describe("The message's id to be translated."),
        'targetLanguage?': type('string').describe(
          'The target language that the message will be translated.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
