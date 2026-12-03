import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          roomId: Type.Optional(
            Type.String({ description: 'The room ID. Required when deleting by `msgId`.' }),
          ),
          msgId: Type.Optional(
            Type.String({
              description: 'The ID of the message to delete. Required together with `roomId`.',
            }),
          ),
          fileId: Type.Optional(
            Type.String({
              description:
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
            }),
          ),
          asUser: Type.Optional(
            Type.Boolean({
              description:
                'Should the message be deleted as the user who sent it? It is `false` by default.',
            }),
          ),
        },
        { description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.react',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({ description: 'The message ID to react to.' }),
        emoji: Type.Optional(
          Type.String({
            description:
              "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
          }),
        ),
        reaction: Type.Optional(
          Type.String({
            description:
              "The reaction to use. It's required if you aren't using the `emoji` parameter.",
          }),
        ),
        shouldReact: Type.Optional(
          Type.Boolean({
            description: 'Boolean to specify if the reaction should be added or removed.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The room ID where the message is.' }),
        msgId: Type.String({ description: 'The message ID to update.' }),
        text: Type.String({ description: 'Updated text for the message.' }),
        previewUrls: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array to define which URL previews should be retrieved from each message.',
          }),
        ),
        customFields: Type.Optional(
          Type.Object(
            {},
            {
              description:
                "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
              examples: [{ priority: 'high' }],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.reportMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({ description: 'The message ID to report.' }),
        description: Type.String({ description: 'The description of report.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.followMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ mid: Type.String({ description: 'The `id` of the message to follow.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ mid: Type.String({ description: 'The message ID to unfollow.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessage',
    tbValidator('query', Type.Object({ msgId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadsList',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        rid: Type.String(),
        type: Type.Optional(Type.String()),
        text: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        since: Type.String(),
        roomId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDiscussions',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        text: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        messageId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.getMessages',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          messageIds: Type.Array(Type.String({ minLength: 1 }), {
            minItems: 1,
            maxItems: 100,
            description: 'The IDs of the messages to fetch.',
            examples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        tmid: Type.String(),
        aroundId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.readThread',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          tmid: Type.String({ minLength: 1, description: "The ID of the thread's main message." }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.ignoreUser',
    tbValidator(
      'query',
      Type.Object({
        rid: Type.String(),
        userId: Type.String(),
        ignore: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.pinMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({ description: 'The message ID that you want to pin.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unPinMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({ description: 'The message ID you want to to unpin.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.postMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          alias: Type.Optional(
            Type.String({
              description:
                'The name to display on the message instead of your name. Your username is still displayed.',
            }),
          ),
          avatar: Type.Optional(
            Type.String({ description: 'The URL of an image to display as the message avatar.' }),
          ),
          emoji: Type.Optional(
            Type.String({
              description: 'An emoji to display as the message avatar.',
              examples: [':smile:'],
            }),
          ),
          roomId: Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
            examples: ['#general'],
          }),
          text: Type.Optional(Type.String({ description: 'The message text to send.' })),
          parseUrls: Type.Optional(
            Type.Boolean({
              description:
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
            }),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                audio_url: Type.Optional(
                  Type.String({
                    description:
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                  }),
                ),
                author_icon: Type.Optional(
                  Type.String({
                    description: "Displays a tiny icon to the left of the author's name.",
                  }),
                ),
                author_link: Type.Optional(
                  Type.String({
                    description:
                      "Providing this makes the author's name clickable and points to the provided link.",
                  }),
                ),
                author_name: Type.Optional(Type.String({ description: 'Name of the author.' })),
                collapsed: Type.Optional(
                  Type.Boolean({
                    description:
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                  }),
                ),
                color: Type.Optional(
                  Type.String({
                    description:
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                  }),
                ),
                fields: Type.Optional(
                  Type.Array(
                    Type.Object({
                      short: Type.Optional(
                        Type.Boolean({
                          description: 'Whether this field should be a short field.',
                        }),
                      ),
                      title: Type.String({ description: 'The title of this field.' }),
                      value: Type.String({
                        description:
                          'The value of this field, displayed underneath the title value.',
                      }),
                    }),
                  ),
                ),
                image_url: Type.Optional(
                  Type.String({
                    description: 'The URL of the image to display in the attachment.',
                  }),
                ),
                message_link: Type.Optional(
                  Type.String({
                    description:
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                  }),
                ),
                text: Type.Optional(
                  Type.String({ description: 'The text to display in the attachment.' }),
                ),
                thumb_url: Type.Optional(
                  Type.String({
                    description:
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                  }),
                ),
                title: Type.Optional(
                  Type.String({
                    description: 'Title to display for this attachment, displays under the author.',
                  }),
                ),
                title_link: Type.Optional(
                  Type.String({
                    description: 'Providing this makes the title clickable, pointing to this link.',
                  }),
                ),
                title_link_download: Type.Optional(
                  Type.Boolean({
                    description:
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                  }),
                ),
                ts: Type.Optional(
                  Type.String({ description: 'Displays the time next to the text portion.' }),
                ),
                video_url: Type.Optional(
                  Type.String({
                    description:
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                  }),
                ),
              }),
            ),
          ),
          tmid: Type.Optional(
            Type.String({
              description:
                'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
            }),
          ),
          customFields: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                examples: [{ priority: 'high' }],
              },
            ),
          ),
        }),
        Type.Object({
          alias: Type.Optional(
            Type.String({
              description:
                'The name to display on the message instead of your name. Your username is still displayed.',
            }),
          ),
          avatar: Type.Optional(
            Type.String({ description: 'The URL of an image to display as the message avatar.' }),
          ),
          channel: Type.Union([Type.String(), Type.Array(Type.String())], {
            description:
              'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
            examples: ['#test-room'],
          }),
          emoji: Type.Optional(
            Type.String({
              description: 'An emoji to display as the message avatar.',
              examples: [':smile:'],
            }),
          ),
          text: Type.Optional(Type.String({ description: 'The message text to send.' })),
          parseUrls: Type.Optional(
            Type.Boolean({
              description:
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
            }),
          ),
          attachments: Type.Optional(
            Type.Array(
              Type.Object({
                audio_url: Type.Optional(
                  Type.String({
                    description:
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                  }),
                ),
                author_icon: Type.Optional(
                  Type.String({
                    description: "Displays a tiny icon to the left of the author's name.",
                  }),
                ),
                author_link: Type.Optional(
                  Type.String({
                    description:
                      "Providing this makes the author's name clickable and points to the provided link.",
                  }),
                ),
                author_name: Type.Optional(Type.String({ description: 'Name of the author.' })),
                collapsed: Type.Optional(
                  Type.Boolean({
                    description:
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                  }),
                ),
                color: Type.Optional(
                  Type.String({
                    description:
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                  }),
                ),
                fields: Type.Optional(
                  Type.Array(
                    Type.Object({
                      short: Type.Optional(
                        Type.Boolean({
                          description: 'Whether this field should be a short field.',
                        }),
                      ),
                      title: Type.String({ description: 'The title of this field.' }),
                      value: Type.String({
                        description:
                          'The value of this field, displayed underneath the title value.',
                      }),
                    }),
                  ),
                ),
                image_url: Type.Optional(
                  Type.String({
                    description: 'The URL of the image to display in the attachment.',
                  }),
                ),
                message_link: Type.Optional(
                  Type.String({
                    description:
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                  }),
                ),
                text: Type.Optional(
                  Type.String({ description: 'The text to display in the attachment.' }),
                ),
                thumb_url: Type.Optional(
                  Type.String({
                    description:
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                  }),
                ),
                title: Type.Optional(
                  Type.String({
                    description: 'Title to display for this attachment, displays under the author.',
                  }),
                ),
                title_link: Type.Optional(
                  Type.String({
                    description: 'Providing this makes the title clickable, pointing to this link.',
                  }),
                ),
                title_link_download: Type.Optional(
                  Type.Boolean({
                    description:
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                  }),
                ),
                ts: Type.Optional(
                  Type.String({ description: 'Displays the time next to the text portion.' }),
                ),
                video_url: Type.Optional(
                  Type.String({
                    description:
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                  }),
                ),
              }),
            ),
          ),
          customFields: Type.Optional(
            Type.Object(
              {},
              {
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                examples: [{ priority: 'high' }],
              },
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.search',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        roomId: Type.String(),
        searchText: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.sendMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        message: Type.Object(
          {
            t: Type.Optional(
              Type.String({
                description:
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
              }),
            ),
            rid: Type.String({ description: 'The room ID where the message is to be sent.' }),
            msg: Type.Optional(Type.String({ description: 'The message text to send.' })),
            alias: Type.Optional(
              Type.String({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
              }),
            ),
            emoji: Type.Optional(
              Type.String({ description: 'An emoji to display as the message avatar.' }),
            ),
            avatar: Type.Optional(
              Type.String({
                description:
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
              }),
            ),
            attachments: Type.Optional(
              Type.Array(
                Type.Object({
                  audio_url: Type.Optional(
                    Type.String({
                      description:
                        "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Type.Optional(
                    Type.String({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Type.Optional(
                    Type.String({
                      description:
                        'Providing this makes the author name clickable and points to this link.',
                    }),
                  ),
                  author_name: Type.Optional(Type.String({ description: 'Name of the author.' })),
                  collapsed: Type.Optional(
                    Type.Boolean({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Type.Optional(
                    Type.String({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                    }),
                  ),
                  fields: Type.Optional(
                    Type.Array(
                      Type.Object({
                        short: Type.Optional(
                          Type.Boolean({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Type.String({ description: 'The title of this field.' }),
                        value: Type.String({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Type.Optional(
                    Type.String({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Type.Optional(
                    Type.String({
                      description:
                        'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Type.Optional(
                    Type.String({ description: 'The text to display in the attachment.' }),
                  ),
                  thumb_url: Type.Optional(
                    Type.String({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Type.Optional(
                    Type.String({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Type.Optional(
                    Type.String({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Type.Optional(
                    Type.Boolean({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Type.Optional(
                    Type.String({ description: 'Displays the time next to the text portion.' }),
                  ),
                  video_url: Type.Optional(
                    Type.String({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                    }),
                  ),
                }),
                { description: 'An array of attachment objects with the following properties.' },
              ),
            ),
            tmid: Type.Optional(
              Type.String({ description: 'The ID of the message to reply to in a thread.' }),
            ),
            tshow: Type.Optional(
              Type.Boolean({
                description:
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
              }),
            ),
            blocks: Type.Optional(
              Type.Array(
                Type.Object({
                  type: Type.Optional(Type.String()),
                  text: Type.Optional(
                    Type.Object({
                      type: Type.Optional(Type.String()),
                      text: Type.Optional(Type.String()),
                    }),
                  ),
                  fields: Type.Optional(
                    Type.Array(
                      Type.Object({
                        type: Type.Optional(Type.String()),
                        text: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                }),
                {
                  description:
                    "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
                },
              ),
            ),
            customFields: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                  examples: [{ priority: 'high' }],
                },
              ),
            ),
            _id: Type.Optional(
              Type.String({
                description:
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                examples: ['Kx7Pq2LmZr4TnB9vW'],
              }),
            ),
            location: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                  examples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }],
                },
              ),
            ),
            groupable: Type.Optional(
              Type.Boolean({
                description:
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                examples: [false],
              }),
            ),
            parseUrls: Type.Optional(
              Type.Boolean({
                description:
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                examples: [true],
              }),
            ),
            text: Type.Optional(
              Type.String({
                description:
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                examples: ['Hello from the API'],
              }),
            ),
            e2e: Type.Optional(
              Type.String({
                description:
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                examples: ['pending'],
              }),
            ),
            e2eMentions: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                  examples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
                },
              ),
            ),
            content: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
                  examples: [
                    {
                      algorithm: 'rc.v2.aes-sha2',
                      ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                      iv: 'c2FtcGxlLWl2LXZhbHVl',
                      kid: 'a1b2c3d4-kid',
                    },
                  ],
                },
              ),
            ),
          },
          {
            description:
              'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          },
        ),
        previewUrls: Type.Optional(
          Type.Array(Type.String(), { description: 'The URLs in `msg` to preview.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.starMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ messageId: Type.String({ description: 'The message ID to star.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unStarMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ messageId: Type.String({ description: 'The message ID to unstar.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.Any()),
        rid: Type.String({ examples: ['J8Sqi5zPw62WgE4Md'] }),
        updatedSince: Type.String({ examples: ['2026-01-01T00:00:00Z'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        updatedSince: Type.String(),
        tmid: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncMessages',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
        fromTs: Type.Optional(Type.String({ format: 'date-time' })),
        next: Type.Optional(Type.String()),
        previous: Type.Optional(Type.String()),
        type: Type.Optional(Type.Union([Type.Literal('UPDATED'), Type.Literal('DELETED')])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getURLPreview',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String({ examples: ['Xnb2kLD2Pnhdwe3RH'] }),
        url: Type.String({ examples: ['http://www.w3schools.com/tags/movie.mp4'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/im.blockUser',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The direct message room ID.' }),
        block: Type.Boolean({
          description: 'Set to `true` to block the other user, or `false` to unblock them.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.close',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ roomId: Type.String({ description: 'The room ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.counters',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.String(), userId: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          username: Type.String({
            description: 'The username of the user to open a direct message session.',
            examples: ['kim.dok'],
          }),
          excludeSelf: Type.Optional(
            Type.Boolean({
              description:
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
              examples: [false],
            }),
          ),
        }),
        Type.Object({
          usernames: Type.String({
            description:
              'Comma-separated list of usernames to open a multiple direct message session.',
            examples: ['kim.dok,g1'],
          }),
          excludeSelf: Type.Optional(
            Type.Boolean({
              description:
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
              examples: [true],
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          roomId: Type.String({
            description:
              "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
          }),
        }),
        Type.Object({
          username: Type.String({ description: 'The username of the user in the DM.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.files',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        typeGroup: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        roomId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.history',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        latest: Type.Optional(Type.String()),
        oldest: Type.Optional(Type.String()),
        inclusive: Type.Optional(Type.String()),
        showThreadMessages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        unreads: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list.everyone',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.members',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        roomId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        roomId: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        mentionIds: Type.Optional(Type.String()),
        starredIds: Type.Optional(Type.String()),
        pinned: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages.others',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.open',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ roomId: Type.String({ description: 'The room ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.setTopic',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The room ID of the direct message.' }),
        topic: Type.String({ description: 'The topic of the DM.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    tbValidator('query', Type.Object({ targetLanguage: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The room's id to apply setting." }),
        field: Type.String({ description: "The setting to apply to user's subscription." }),
        value: Type.Boolean({
          description:
            'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
        }),
        defaultLanguage: Type.Optional(Type.String({ description: 'The default language.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messageId: Type.String({ description: "The message's id to be translated." }),
        targetLanguage: Type.Optional(
          Type.String({ description: 'The target language that the message will be translated.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
