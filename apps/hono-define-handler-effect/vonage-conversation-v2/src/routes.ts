import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const EventSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The member ID of the sender',
      jsonSchemaExamples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the event',
      jsonSchemaExamples: [9],
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time that the event happened',
      jsonSchemaExamples: ['2019-09-12T19:49:21.823Z'],
    }),
  ),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const TextEventSchema = (() => {
  const M0 = Schema.Struct({
    body: Schema.optionalKey(
      Schema.Struct({
        text: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The text sent in this event',
            jsonSchemaExamples: ['Hello World'],
          }),
        ),
      }).annotate({ description: 'The body of the `text` event' }),
    ),
    conversation_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The ID of the Conversation that the member belongs to',
        jsonSchemaExamples: ['CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The event type (`text`)',
        jsonSchemaExamples: ['text'],
      }),
    ),
  }).annotate({ description: 'Text' })
  const M1 = EventSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TextEvent = Schema.Schema.Type<typeof TextEventSchema>

export const CustomEventSchema = (() => {
  const M0 = Schema.Struct({
    body: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The body of your `custom` event',
        jsonSchemaExamples: [{ my: 'Custom Data' }],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The event type (`custom:<YOUR_IDENTIFIER>`)',
        jsonSchemaExamples: ['custom:my_event'],
      }),
    ),
  }).annotate({ description: 'Custom' })
  const M1 = EventSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CustomEvent = Schema.Schema.Type<typeof CustomEventSchema>

export const MemberListSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of the User',
      jsonSchemaExamples: ['Ashley Arthur'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Member ID',
      jsonSchemaExamples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the User', jsonSchemaExamples: ['ashley'] }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['INVITED', 'JOINED']).annotate({
      description: 'The state that the member is in for this conversation',
      jsonSchemaExamples: ['JOINED'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the User',
      jsonSchemaExamples: ['USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e'],
    }),
  ),
})

export type MemberList = Schema.Schema.Type<typeof MemberListSchema>

export const MemberSchema = (() => {
  const M0 = MemberListSchema
  const M1 = Schema.Struct({
    channel: Schema.optionalKey(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literal('app').annotate({
            description: 'The channel that the member joins with',
            jsonSchemaExamples: ['app'],
          }),
        ),
      }),
    ),
    initiator: Schema.optionalKey(
      Schema.Struct({
        invited: Schema.optionalKey(
          Schema.Struct({
            is_system: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
        joined: Schema.optionalKey(
          Schema.Struct({
            is_system: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          }),
        ),
      }),
    ),
    media: Schema.optionalKey(
      Schema.Struct({
        audio_settings: Schema.optionalKey(
          Schema.Struct({
            earmuffed: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Can the member hear other participants?',
                jsonSchemaExamples: [false],
              }),
            ),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Is audio enabled?',
                jsonSchemaExamples: [false],
              }),
            ),
            muted: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Can the member speak to other participants?',
                jsonSchemaExamples: [false],
              }),
            ),
          }).annotate({ description: 'The current audio state for the member' }),
        ),
      }).annotate({ description: 'The current media state for the member' }),
    ),
    timestamp: Schema.optionalKey(
      Schema.Struct({
        invited: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The time that an invitation was sent',
            jsonSchemaExamples: ['2019-09-03T18:40:24.324Z'],
          }),
        ),
        joined: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The time that the conversation was joined',
            jsonSchemaExamples: ['2019-09-12T16:27:07.450Z'],
          }),
        ),
        left: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The time that the member left the conversation',
            jsonSchemaExamples: ['2019-09-13T02:16:55.390Z'],
          }),
        ),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MemberInvitedEventSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The event type (`member:invited`)',
        jsonSchemaExamples: ['member:invited'],
      }),
    ),
  }).annotate({ description: 'Member Invited' })
  const M1 = EventSchema
  const M2 = Schema.Struct({ body: Schema.optionalKey(MemberSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MemberInvitedEvent = Schema.Schema.Type<typeof MemberInvitedEventSchema>

export const MemberLeftEventSchema = (() => {
  const M0 = Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The event type (`member:left`)',
        jsonSchemaExamples: ['member:left'],
      }),
    ),
  }).annotate({ description: 'Member Left' })
  const M1 = EventSchema
  const M2 = Schema.Struct({ body: Schema.optionalKey(MemberSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type MemberLeftEvent = Schema.Schema.Type<typeof MemberLeftEventSchema>

export const AllEventsSchema = Schema.Union([
  TextEventSchema,
  CustomEventSchema,
  MemberInvitedEventSchema,
  MemberLeftEventSchema,
])

export type AllEvents = Schema.Schema.Type<typeof AllEventsSchema>

export const ConversationDisplayNameSchema = Schema.String.annotate({
  description: 'The public facing name of the conversation',
  jsonSchemaExamples: ['Conversation with Ashley'],
})

export type ConversationDisplayName = Schema.Schema.Type<typeof ConversationDisplayNameSchema>

export const ConversationIdSchema = Schema.String.annotate({
  description: 'Automatically generated conversation ID',
  jsonSchemaExamples: ['CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c'],
})

export type ConversationId = Schema.Schema.Type<typeof ConversationIdSchema>

export const ConversationImageUrlSchema = Schema.String.annotate({
  description: 'An image URL that you associate with the conversation',
  jsonSchemaExamples: ['https://example.com/my-image.png'],
})

export type ConversationImageUrl = Schema.Schema.Type<typeof ConversationImageUrlSchema>

export const ConversationNameSchema = Schema.String.annotate({
  description: 'Your internal conversation name. Must be unique',
  jsonSchemaExamples: ['my-conversation'],
})

export type ConversationName = Schema.Schema.Type<typeof ConversationNameSchema>

export const ConversationListSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  display_name: Schema.optionalKey(ConversationDisplayNameSchema),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the conversation',
      jsonSchemaExamples: ['CON-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
    }),
  ),
  image_url: Schema.optionalKey(ConversationImageUrlSchema),
  name: Schema.optionalKey(ConversationNameSchema),
  timestamp: Schema.optionalKey(
    Schema.Struct({
      created: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The time that the conversation was created',
          jsonSchemaExamples: ['2019-09-03T18:40:24.324Z'],
        }),
      ),
    }),
  ),
})

export type ConversationList = Schema.Schema.Type<typeof ConversationListSchema>

export const UserIdSchema = Schema.String.annotate({
  description: 'The ID of the user',
  jsonSchemaExamples: ['USR-e46d9542-752a-4786-8f12-25a2e623a793'],
})

export type UserId = Schema.Schema.Type<typeof UserIdSchema>

export const UserLinksSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793',
          ],
        }),
      ),
    }),
  ),
})

export type UserLinks = Schema.Schema.Type<typeof UserLinksSchema>

export const UserNameSchema = Schema.String.annotate({
  description: 'The name of the user',
  jsonSchemaExamples: ['ashley'],
})

export type UserName = Schema.Schema.Type<typeof UserNameSchema>

export const UserListSchema = Schema.Struct({
  _links: Schema.optionalKey(UserLinksSchema),
  id: Schema.optionalKey(UserIdSchema),
  name: Schema.optionalKey(UserNameSchema),
})

export type UserList = Schema.Schema.Type<typeof UserListSchema>

export const ConversationIdParameterParamsSchema = Schema.String
export const CursorParamsSchema = Schema.String
export const DateEndParamsSchema = Schema.String
export const DateStartParamsSchema = Schema.String
export const EndIdParameterParamsSchema = Schema.String
export const EventIdParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
export const EventTypeParameterParamsSchema = Schema.String
export const MemberIdParameterParamsSchema = Schema.String
export const OrderParamsSchema = Schema.Literals(['asc', 'desc']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('asc')),
)
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const StartIdParameterParamsSchema = Schema.String
export const UserIdParameterParamsSchema = Schema.String

export const getConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      cursor: Schema.optionalKey(Schema.String),
      date_start: Schema.optionalKey(Schema.String),
      date_end: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              conversations: Schema.optionalKey(
                Schema.Array(ConversationListSchema).annotate({
                  description: 'List of conversations matching the provided filter',
                }),
              ),
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          next: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                  ],
                }),
              ),
            }),
          ),
          prev: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                  ],
                }),
              ),
            }),
          ),
          self: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Current cursor',
          jsonSchemaExamples: [
            '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
          ],
        }),
      ),
      page_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results returned on this page.',
          jsonSchemaExamples: [10],
        }),
      ),
    }),
  ),
})

export const getConversationsConversationIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      cursor: Schema.optionalKey(Schema.String),
      start_id: Schema.optionalKey(Schema.String),
      end_id: Schema.optionalKey(Schema.String),
      event_type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              events: Schema.optionalKey(
                Schema.Array(AllEventsSchema).annotate({
                  description: 'List of events matching the provided filter',
                }),
              ),
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
                  ],
                }),
              ),
            }),
          ),
          next: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
                  ],
                }),
              ),
            }),
          ),
          prev: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
                  ],
                }),
              ),
            }),
          ),
          self: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      page_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results returned on this page.',
          jsonSchemaExamples: [10],
        }),
      ),
    }),
  ),
})

export const getConversationsConversationIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              members: Schema.optionalKey(
                Schema.Array(MemberListSchema).annotate({
                  description: 'List of members matching the provided filter',
                }),
              ),
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10',
                  ],
                }),
              ),
            }),
          ),
          next: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                  ],
                }),
              ),
            }),
          ),
          prev: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                  ],
                }),
              ),
            }),
          ),
          self: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      page_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results returned on this page',
          jsonSchemaExamples: [10],
        }),
      ),
    }),
  ),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('asc')),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      _embedded: Schema.optionalKey(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              users: Schema.optionalKey(
                Schema.Array(UserListSchema).annotate({
                  description: 'List of users matching the provided filter',
                }),
              ),
            }),
          ),
        }),
      ),
      _links: Schema.optionalKey(
        Schema.Struct({
          first: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['https://api.nexmo.com/v0.2/users?order=desc&page_size=10'],
                }),
              ),
            }),
          ),
          next: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
                  ],
                }),
              ),
            }),
          ),
          prev: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
                  ],
                }),
              ),
            }),
          ),
          self: Schema.optionalKey(
            Schema.Struct({
              href: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://api.nexmo.com/v0.2/users?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Current cursor',
          jsonSchemaExamples: [
            '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
          ],
        }),
      ),
      page_size: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of results returned on this page',
          jsonSchemaExamples: [10],
        }),
      ),
    }),
  ),
})
