import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The room ID. Required when deleting by `msgId`.',
            }),
          ),
          msgId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the message to delete. Required together with `roomId`.',
            }),
          ),
          fileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
            }),
          ),
          asUser: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Should the message be deleted as the user who sent it? It is `false` by default.',
            }),
          ),
        }).annotate({
          description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.react',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to react to.' }),
          emoji: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
            }),
          ),
          reaction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The reaction to use. It's required if you aren't using the `emoji` parameter.",
            }),
          ),
          shouldReact: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean to specify if the reaction should be added or removed.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.update',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID where the message is.' }),
          msgId: Schema.String.annotate({ description: 'The message ID to update.' }),
          text: Schema.String.annotate({ description: 'Updated text for the message.' }),
          previewUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array to define which URL previews should be retrieved from each message.',
            }),
          ),
          customFields: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
              jsonSchemaExamples: [{ priority: 'high' }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.reportMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to report.' }),
          description: Schema.String.annotate({ description: 'The description of report.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.followMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mid: Schema.String.annotate({ description: 'The `id` of the message to follow.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mid: Schema.String.annotate({ description: 'The message ID to unfollow.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessage',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ msgId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadsList',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          rid: Schema.String,
          type: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          since: Schema.String,
          roomId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getDiscussions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          messageId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.getMessages',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            messageIds: Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description: 'The IDs of the messages to fetch.',
                jsonSchemaExamples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']],
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['messageIds'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          tmid: Schema.String,
          aroundId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.readThread',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            tmid: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: "The ID of the thread's main message." }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['tmid'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.ignoreUser',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.String,
          userId: Schema.String,
          ignore: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.pinMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description: 'The message ID that you want to pin.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unPinMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({
            description: 'The message ID you want to to unpin.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.postMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            alias: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed.',
              }),
            ),
            avatar: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of an image to display as the message avatar.',
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji to display as the message avatar.',
                jsonSchemaExamples: [':smile:'],
              }),
            ),
            roomId: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
              jsonSchemaExamples: ['#general'],
            }),
            text: Schema.optionalKey(
              Schema.String.annotate({ description: 'The message text to send.' }),
            ),
            parseUrls: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  audio_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Providing this makes the author's name clickable and points to the provided link.",
                    }),
                  ),
                  author_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the author.' }),
                  ),
                  collapsed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        short: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Schema.String.annotate({ description: 'The title of this field.' }),
                        value: Schema.String.annotate({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The text to display in the attachment.',
                    }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Displays the time next to the text portion.',
                    }),
                  ),
                  video_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    }),
                  ),
                }),
              ),
            ),
            tmid: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
              }),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                jsonSchemaExamples: [{ priority: 'high' }],
              }),
            ),
          }),
          Schema.Struct({
            alias: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed.',
              }),
            ),
            avatar: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The URL of an image to display as the message avatar.',
              }),
            ),
            channel: Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
              jsonSchemaExamples: ['#test-room'],
            }),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji to display as the message avatar.',
                jsonSchemaExamples: [':smile:'],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({ description: 'The message text to send.' }),
            ),
            parseUrls: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  audio_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Providing this makes the author's name clickable and points to the provided link.",
                    }),
                  ),
                  author_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the author.' }),
                  ),
                  collapsed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        short: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Schema.String.annotate({ description: 'The title of this field.' }),
                        value: Schema.String.annotate({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The text to display in the attachment.',
                    }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Displays the time next to the text portion.',
                    }),
                  ),
                  video_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    }),
                  ),
                }),
              ),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                jsonSchemaExamples: [{ priority: 'high' }],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          roomId: Schema.String,
          searchText: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.sendMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.Struct({
            t: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
              }),
            ),
            rid: Schema.String.annotate({
              description: 'The room ID where the message is to be sent.',
            }),
            msg: Schema.optionalKey(
              Schema.String.annotate({ description: 'The message text to send.' }),
            ),
            alias: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({ description: 'An emoji to display as the message avatar.' }),
            ),
            avatar: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
              }),
            ),
            attachments: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  audio_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                    }),
                  ),
                  author_icon: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Displays a tiny icon to the left of the author's name.",
                    }),
                  ),
                  author_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the author name clickable and points to this link.',
                    }),
                  ),
                  author_name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the author.' }),
                  ),
                  collapsed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    }),
                  ),
                  color: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        short: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether this field should be a short field.',
                          }),
                        ),
                        title: Schema.String.annotate({ description: 'The title of this field.' }),
                        value: Schema.String.annotate({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                      }),
                    ),
                  ),
                  image_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The URL of the image to display in the attachment.',
                    }),
                  ),
                  message_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                    }),
                  ),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The text to display in the attachment.',
                    }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    }),
                  ),
                  title_link: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    }),
                  ),
                  title_link_download: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    }),
                  ),
                  ts: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Displays the time next to the text portion.',
                    }),
                  ),
                  video_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                    }),
                  ),
                }),
              ).annotate({
                description: 'An array of attachment objects with the following properties.',
              }),
            ),
            tmid: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the message to reply to in a thread.',
              }),
            ),
            tshow: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
              }),
            ),
            blocks: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  text: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(Schema.String),
                      text: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  fields: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        text: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                }),
              ).annotate({
                description:
                  "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
              }),
            ),
            customFields: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                jsonSchemaExamples: [{ priority: 'high' }],
              }),
            ),
            _id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                jsonSchemaExamples: ['Kx7Pq2LmZr4TnB9vW'],
              }),
            ),
            location: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                jsonSchemaExamples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }],
              }),
            ),
            groupable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                jsonSchemaExamples: [false],
              }),
            ),
            parseUrls: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                jsonSchemaExamples: [true],
              }),
            ),
            text: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                jsonSchemaExamples: ['Hello from the API'],
              }),
            ),
            e2e: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                jsonSchemaExamples: ['pending'],
              }),
            ),
            e2eMentions: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                jsonSchemaExamples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
              }),
            ),
            content: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
                jsonSchemaExamples: [
                  {
                    algorithm: 'rc.v2.aes-sha2',
                    ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                    iv: 'c2FtcGxlLWl2LXZhbHVl',
                    kid: 'a1b2c3d4-kid',
                  },
                ],
              }),
            ),
          }).annotate({
            description:
              'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          }),
          previewUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The URLs in `msg` to preview.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.starMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to star.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/chat.unStarMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: 'The message ID to unstar.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(Schema.Unknown),
          rid: Schema.String.annotate({ jsonSchemaExamples: ['J8Sqi5zPw62WgE4Md'] }),
          updatedSince: Schema.String.annotate({ jsonSchemaExamples: ['2026-01-01T00:00:00Z'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          updatedSince: Schema.String,
          tmid: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.syncMessages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          lastUpdate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          fromTs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['UPDATED', 'DELETED'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chat.getURLPreview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ jsonSchemaExamples: ['Xnb2kLD2Pnhdwe3RH'] }),
          url: Schema.String.annotate({
            jsonSchemaExamples: ['http://www.w3schools.com/tags/movie.mp4'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/im.blockUser',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The direct message room ID.' }),
          block: Schema.Boolean.annotate({
            description: 'Set to `true` to block the other user, or `false` to unblock them.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.close',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ roomId: Schema.String.annotate({ description: 'The room ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.counters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ roomId: Schema.String, userId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.create',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            username: Schema.String.annotate({
              description: 'The username of the user to open a direct message session.',
              jsonSchemaExamples: ['kim.dok'],
            }),
            excludeSelf: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
                jsonSchemaExamples: [false],
              }),
            ),
          }),
          Schema.Struct({
            usernames: Schema.String.annotate({
              description:
                'Comma-separated list of usernames to open a multiple direct message session.',
              jsonSchemaExamples: ['kim.dok,g1'],
            }),
            excludeSelf: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.delete',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            roomId: Schema.String.annotate({
              description:
                "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
            }),
          }),
          Schema.Struct({
            username: Schema.String.annotate({
              description: 'The username of the user in the DM.',
            }),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.files',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          typeGroup: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          roomId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.history',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          latest: Schema.optionalKey(Schema.String),
          oldest: Schema.optionalKey(Schema.String),
          inclusive: Schema.optionalKey(Schema.String),
          showThreadMessages: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          unreads: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list.everyone',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.members',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
          roomId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          roomId: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          mentionIds: Schema.optionalKey(Schema.String),
          starredIds: Schema.optionalKey(Schema.String),
          pinned: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/dm.messages.others',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String,
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.open',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ roomId: Schema.String.annotate({ description: 'The room ID.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/dm.setTopic',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: 'The room ID of the direct message.' }),
          topic: Schema.String.annotate({ description: 'The topic of the DM.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ targetLanguage: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roomId: Schema.String.annotate({ description: "The room's id to apply setting." }),
          field: Schema.String.annotate({
            description: "The setting to apply to user's subscription.",
          }),
          value: Schema.Boolean.annotate({
            description:
              'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
          }),
          defaultLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'The default language.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.String.annotate({ description: "The message's id to be translated." }),
          targetLanguage: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The target language that the message will be translated.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
