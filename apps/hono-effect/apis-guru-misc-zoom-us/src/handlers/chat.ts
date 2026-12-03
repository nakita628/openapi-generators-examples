import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const chatHandler = new Hono()
  .get(
    '/chat/channels/:channelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/channels/:channelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'A new name for the channel.' }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'A new name for the channel.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/channels/:channelId/members/me',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ channelId: Schema.String, memberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('company'))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/me/contacts/:contactId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_presence_status: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: "Member's email address." }),
              }),
            ).annotate({
              description:
                'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Name of the channel.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([1, 2, 3]).annotate({
              description:
                'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({ description: "Member's email address." }),
                  }),
                ),
              ),
            ).annotate({
              description:
                'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Name of the channel.' }),
          ),
          type: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
              .annotate({
                description:
                  'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'A new name for the channel.' }),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'A new name for the channel.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, channelId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({ description: 'Email adress of the member.' }),
              }),
            ).annotate({
              description:
                'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          members: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({ description: 'Email adress of the member.' }),
                  }),
                ),
              ),
            ).annotate({
              description:
                'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: Schema.String, channelId: Schema.String, memberId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/users/:userId/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to_contact: Schema.optionalKey(Schema.String),
          to_channel: Schema.optionalKey(Schema.String),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_page_token: Schema.optionalKey(Schema.String),
          include_deleted_and_edited_message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/users/:userId/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          at_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                at_contact: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                  }),
                ),
                at_type: Schema.optionalKey(
                  Schema.Literals([1, 2]).annotate({
                    description:
                      'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                  }),
                ),
                end_position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                  }),
                ),
                start_position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                  }),
                ),
              }),
            ).annotate({
              description:
                '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            }),
          ),
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The message to be sent.' }),
          to_channel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Channel Id of the channel where you would like to send a message.',
            }),
          ),
          to_contact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the contact to whom you would like to send the message.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          at_items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    at_contact: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
                      }),
                    ),
                    at_type: Schema.optionalKey(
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
                        .pipe(Schema.decodeTo(Schema.Literals([1, 2])))
                        .annotate({
                          description:
                            'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
                        }),
                    ),
                    end_position: Schema.optionalKey(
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
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
                        }),
                    ),
                    start_position: Schema.optionalKey(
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
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
                        }),
                    ),
                  }),
                ),
              ),
            ).annotate({
              description:
                '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
            }),
          ),
          message: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The message to be sent.' }),
          to_channel: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Channel Id of the channel where you would like to send a message.',
            }),
          ),
          to_contact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the contact to whom you would like to send the message.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, messageId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The edited message.' }),
          ),
          to_channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            }),
          ),
          to_contact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The edited message.' }),
          ),
          to_channel: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
            }),
          ),
          to_contact: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, messageId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to_contact: Schema.optionalKey(Schema.String),
          to_channel: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
