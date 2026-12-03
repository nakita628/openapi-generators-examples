import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z
        .object({
          roomId: z
            .string()
            .meta({ description: 'The room ID. Required when deleting by `msgId`.' })
            .exactOptional(),
          msgId: z
            .string()
            .meta({
              description: 'The ID of the message to delete. Required together with `roomId`.',
            })
            .exactOptional(),
          fileId: z
            .string()
            .meta({
              description:
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
            })
            .exactOptional(),
          asUser: z
            .boolean()
            .meta({
              description:
                'Should the message be deleted as the user who sent it? It is `false` by default.',
            })
            .exactOptional(),
        })
        .meta({
          description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.react',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        messageId: z.string().meta({ description: 'The message ID to react to.' }),
        emoji: z
          .string()
          .meta({
            description:
              "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
          })
          .exactOptional(),
        reaction: z
          .string()
          .meta({
            description:
              "The reaction to use. It's required if you aren't using the `emoji` parameter.",
          })
          .exactOptional(),
        shouldReact: z
          .boolean()
          .meta({ description: 'Boolean to specify if the reaction should be added or removed.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The room ID where the message is.' }),
        msgId: z.string().meta({ description: 'The message ID to update.' }),
        text: z.string().meta({ description: 'Updated text for the message.' }),
        previewUrls: z
          .array(z.string())
          .meta({
            description:
              'An array to define which URL previews should be retrieved from each message.',
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
            examples: [{ priority: 'high' }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.reportMessage',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        messageId: z.string().meta({ description: 'The message ID to report.' }),
        description: z.string().meta({ description: 'The description of report.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.followMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ mid: z.string().meta({ description: 'The `id` of the message to follow.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ mid: z.string().meta({ description: 'The message ID to unfollow.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessage',
    sValidator('query', z.object({ msgId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadsList',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        rid: z.string(),
        type: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        since: z.string(),
        roomId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDiscussions',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        messageId: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.getMessages',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        messageIds: z
          .array(z.string().min(1))
          .min(1)
          .max(100)
          .meta({
            description: 'The IDs of the messages to fetch.',
            examples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        tmid: z.string(),
        aroundId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.readThread',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        tmid: z.string().min(1).meta({ description: "The ID of the thread's main message." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.ignoreUser',
    sValidator('query', z.object({ rid: z.string(), userId: z.string(), ignore: z.stringbool() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.pinMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        messageId: z.string().meta({ description: 'The message ID that you want to pin.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unPinMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        messageId: z.string().meta({ description: 'The message ID you want to to unpin.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.postMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          alias: z
            .string()
            .meta({
              description:
                'The name to display on the message instead of your name. Your username is still displayed.',
            })
            .exactOptional(),
          avatar: z
            .string()
            .meta({ description: 'The URL of an image to display as the message avatar.' })
            .exactOptional(),
          emoji: z
            .string()
            .meta({
              description: 'An emoji to display as the message avatar.',
              examples: [':smile:'],
            })
            .exactOptional(),
          roomId: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
              examples: ['#general'],
            }),
          text: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
          parseUrls: z
            .boolean()
            .meta({
              description:
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
            })
            .exactOptional(),
          attachments: z
            .array(
              z.object({
                audio_url: z
                  .string()
                  .meta({
                    description:
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                  })
                  .exactOptional(),
                author_icon: z
                  .string()
                  .meta({ description: "Displays a tiny icon to the left of the author's name." })
                  .exactOptional(),
                author_link: z
                  .string()
                  .meta({
                    description:
                      "Providing this makes the author's name clickable and points to the provided link.",
                  })
                  .exactOptional(),
                author_name: z
                  .string()
                  .meta({ description: 'Name of the author.' })
                  .exactOptional(),
                collapsed: z
                  .boolean()
                  .meta({
                    description:
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                  })
                  .exactOptional(),
                color: z
                  .string()
                  .meta({
                    description:
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                  })
                  .exactOptional(),
                fields: z
                  .array(
                    z.object({
                      short: z
                        .boolean()
                        .meta({ description: 'Whether this field should be a short field.' })
                        .exactOptional(),
                      title: z.string().meta({ description: 'The title of this field.' }),
                      value: z
                        .string()
                        .meta({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                    }),
                  )
                  .exactOptional(),
                image_url: z
                  .string()
                  .meta({ description: 'The URL of the image to display in the attachment.' })
                  .exactOptional(),
                message_link: z
                  .string()
                  .meta({
                    description:
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                  })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ description: 'The text to display in the attachment.' })
                  .exactOptional(),
                thumb_url: z
                  .string()
                  .meta({
                    description:
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({
                    description: 'Title to display for this attachment, displays under the author.',
                  })
                  .exactOptional(),
                title_link: z
                  .string()
                  .meta({
                    description: 'Providing this makes the title clickable, pointing to this link.',
                  })
                  .exactOptional(),
                title_link_download: z
                  .boolean()
                  .meta({
                    description:
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                  })
                  .exactOptional(),
                ts: z
                  .string()
                  .meta({ description: 'Displays the time next to the text portion.' })
                  .exactOptional(),
                video_url: z
                  .string()
                  .meta({
                    description:
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          tmid: z
            .string()
            .meta({
              description:
                'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
            })
            .exactOptional(),
          customFields: z
            .object({})
            .meta({
              description:
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              examples: [{ priority: 'high' }],
            })
            .exactOptional(),
        }),
        z.object({
          alias: z
            .string()
            .meta({
              description:
                'The name to display on the message instead of your name. Your username is still displayed.',
            })
            .exactOptional(),
          avatar: z
            .string()
            .meta({ description: 'The URL of an image to display as the message avatar.' })
            .exactOptional(),
          channel: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
              examples: ['#test-room'],
            }),
          emoji: z
            .string()
            .meta({
              description: 'An emoji to display as the message avatar.',
              examples: [':smile:'],
            })
            .exactOptional(),
          text: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
          parseUrls: z
            .boolean()
            .meta({
              description:
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
            })
            .exactOptional(),
          attachments: z
            .array(
              z.object({
                audio_url: z
                  .string()
                  .meta({
                    description:
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                  })
                  .exactOptional(),
                author_icon: z
                  .string()
                  .meta({ description: "Displays a tiny icon to the left of the author's name." })
                  .exactOptional(),
                author_link: z
                  .string()
                  .meta({
                    description:
                      "Providing this makes the author's name clickable and points to the provided link.",
                  })
                  .exactOptional(),
                author_name: z
                  .string()
                  .meta({ description: 'Name of the author.' })
                  .exactOptional(),
                collapsed: z
                  .boolean()
                  .meta({
                    description:
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                  })
                  .exactOptional(),
                color: z
                  .string()
                  .meta({
                    description:
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                  })
                  .exactOptional(),
                fields: z
                  .array(
                    z.object({
                      short: z
                        .boolean()
                        .meta({ description: 'Whether this field should be a short field.' })
                        .exactOptional(),
                      title: z.string().meta({ description: 'The title of this field.' }),
                      value: z
                        .string()
                        .meta({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                    }),
                  )
                  .exactOptional(),
                image_url: z
                  .string()
                  .meta({ description: 'The URL of the image to display in the attachment.' })
                  .exactOptional(),
                message_link: z
                  .string()
                  .meta({
                    description:
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                  })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ description: 'The text to display in the attachment.' })
                  .exactOptional(),
                thumb_url: z
                  .string()
                  .meta({
                    description:
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({
                    description: 'Title to display for this attachment, displays under the author.',
                  })
                  .exactOptional(),
                title_link: z
                  .string()
                  .meta({
                    description: 'Providing this makes the title clickable, pointing to this link.',
                  })
                  .exactOptional(),
                title_link_download: z
                  .boolean()
                  .meta({
                    description:
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                  })
                  .exactOptional(),
                ts: z
                  .string()
                  .meta({ description: 'Displays the time next to the text portion.' })
                  .exactOptional(),
                video_url: z
                  .string()
                  .meta({
                    description:
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          customFields: z
            .object({})
            .meta({
              description:
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              examples: [{ priority: 'high' }],
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.search',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        roomId: z.string(),
        searchText: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.sendMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        message: z
          .object({
            t: z
              .string()
              .meta({
                description:
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
              })
              .exactOptional(),
            rid: z.string().meta({ description: 'The room ID where the message is to be sent.' }),
            msg: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
            alias: z
              .string()
              .meta({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
              })
              .exactOptional(),
            emoji: z
              .string()
              .meta({ description: 'An emoji to display as the message avatar.' })
              .exactOptional(),
            avatar: z
              .string()
              .meta({
                description:
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
              })
              .exactOptional(),
            attachments: z
              .array(
                z.object({
                  audio_url: z
                    .string()
                    .meta({
                      description:
                        "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                    })
                    .exactOptional(),
                  author_icon: z
                    .string()
                    .meta({ description: "Displays a tiny icon to the left of the author's name." })
                    .exactOptional(),
                  author_link: z
                    .string()
                    .meta({
                      description:
                        'Providing this makes the author name clickable and points to this link.',
                    })
                    .exactOptional(),
                  author_name: z
                    .string()
                    .meta({ description: 'Name of the author.' })
                    .exactOptional(),
                  collapsed: z
                    .boolean()
                    .meta({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    })
                    .exactOptional(),
                  color: z
                    .string()
                    .meta({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                    })
                    .exactOptional(),
                  fields: z
                    .array(
                      z.object({
                        short: z
                          .boolean()
                          .meta({ description: 'Whether this field should be a short field.' })
                          .exactOptional(),
                        title: z.string().meta({ description: 'The title of this field.' }),
                        value: z
                          .string()
                          .meta({
                            description:
                              'The value of this field, displayed underneath the title value.',
                          }),
                      }),
                    )
                    .exactOptional(),
                  image_url: z
                    .string()
                    .meta({ description: 'The URL of the image to display in the attachment.' })
                    .exactOptional(),
                  message_link: z
                    .string()
                    .meta({
                      description:
                        'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                    })
                    .exactOptional(),
                  text: z
                    .string()
                    .meta({ description: 'The text to display in the attachment.' })
                    .exactOptional(),
                  thumb_url: z
                    .string()
                    .meta({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    })
                    .exactOptional(),
                  title_link: z
                    .string()
                    .meta({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    })
                    .exactOptional(),
                  title_link_download: z
                    .boolean()
                    .meta({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    })
                    .exactOptional(),
                  ts: z
                    .string()
                    .meta({ description: 'Displays the time next to the text portion.' })
                    .exactOptional(),
                  video_url: z
                    .string()
                    .meta({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'An array of attachment objects with the following properties.',
              })
              .exactOptional(),
            tmid: z
              .string()
              .meta({ description: 'The ID of the message to reply to in a thread.' })
              .exactOptional(),
            tshow: z
              .boolean()
              .meta({
                description:
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
              })
              .exactOptional(),
            blocks: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  text: z
                    .object({ type: z.string().exactOptional(), text: z.string().exactOptional() })
                    .exactOptional(),
                  fields: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
              })
              .exactOptional(),
            customFields: z
              .object({})
              .meta({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                examples: [{ priority: 'high' }],
              })
              .exactOptional(),
            _id: z
              .string()
              .meta({
                description:
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                examples: ['Kx7Pq2LmZr4TnB9vW'],
              })
              .exactOptional(),
            location: z
              .object({})
              .meta({
                description:
                  "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                examples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }],
              })
              .exactOptional(),
            groupable: z
              .boolean()
              .meta({
                description:
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                examples: [false],
              })
              .exactOptional(),
            parseUrls: z
              .boolean()
              .meta({
                description:
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                examples: [true],
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                examples: ['Hello from the API'],
              })
              .exactOptional(),
            e2e: z
              .string()
              .meta({
                description:
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                examples: ['pending'],
              })
              .exactOptional(),
            e2eMentions: z
              .object({})
              .meta({
                description:
                  'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                examples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
              })
              .exactOptional(),
            content: z
              .object({})
              .meta({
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
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          }),
        previewUrls: z
          .array(z.string())
          .meta({ description: 'The URLs in `msg` to preview.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.starMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ messageId: z.string().meta({ description: 'The message ID to star.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unStarMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ messageId: z.string().meta({ description: 'The message ID to unstar.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    sValidator(
      'query',
      z.object({
        sort: z.any().exactOptional(),
        rid: z.string().meta({ examples: ['J8Sqi5zPw62WgE4Md'] }),
        updatedSince: z.string().meta({ examples: ['2026-01-01T00:00:00Z'] }),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        updatedSince: z.string(),
        tmid: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncMessages',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
        fromTs: z.iso.datetime({ offset: true }).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        type: z.enum(['UPDATED', 'DELETED']).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getURLPreview',
    sValidator(
      'query',
      z.object({
        roomId: z.string().meta({ examples: ['Xnb2kLD2Pnhdwe3RH'] }),
        url: z.string().meta({ examples: ['http://www.w3schools.com/tags/movie.mp4'] }),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/im.blockUser',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The direct message room ID.' }),
        block: z
          .boolean()
          .meta({
            description: 'Set to `true` to block the other user, or `false` to unblock them.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.close',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ roomId: z.string().meta({ description: 'The room ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.counters',
    sValidator('query', z.object({ roomId: z.string(), userId: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          username: z
            .string()
            .meta({
              description: 'The username of the user to open a direct message session.',
              examples: ['kim.dok'],
            }),
          excludeSelf: z
            .boolean()
            .meta({
              description:
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
              examples: [false],
            })
            .exactOptional(),
        }),
        z.object({
          usernames: z
            .string()
            .meta({
              description:
                'Comma-separated list of usernames to open a multiple direct message session.',
              examples: ['kim.dok,g1'],
            }),
          excludeSelf: z
            .boolean()
            .meta({
              description:
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
              examples: [true],
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          roomId: z
            .string()
            .meta({
              description:
                "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
            }),
        }),
        z.object({
          username: z.string().meta({ description: 'The username of the user in the DM.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.files',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.history',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.string().exactOptional(),
        showThreadMessages: z.stringbool().exactOptional(),
        unreads: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list.everyone',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.members',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        roomId: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        roomId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.string().exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages.others',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.open',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ roomId: z.string().meta({ description: 'The room ID.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.setTopic',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The room ID of the direct message.' }),
        topic: z.string().meta({ description: 'The topic of the DM.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    sValidator('query', z.object({ targetLanguage: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The room's id to apply setting." }),
        field: z.string().meta({ description: "The setting to apply to user's subscription." }),
        value: z
          .boolean()
          .meta({
            description:
              'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
          }),
        defaultLanguage: z.string().meta({ description: 'The default language.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        messageId: z.string().meta({ description: "The message's id to be translated." }),
        targetLanguage: z
          .string()
          .meta({ description: 'The target language that the message will be translated.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
