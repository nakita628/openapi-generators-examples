import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const EventSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        self: Type.Optional(
          Type.Object({
            href: Type.Optional(
              Type.String({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    from: Type.Optional(
      Type.String({
        description: 'The member ID of the sender',
        examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the event', examples: [9] })),
    timestamp: Type.Optional(
      Type.String({
        description: 'The time that the event happened',
        examples: ['2019-09-12T19:49:21.823Z'],
      }),
    ),
  },
  { ref: 'event' },
)

export type Event = Static<typeof EventSchema>

export const TextEventSchema = Type.Intersect(
  [
    Type.Object(
      {
        body: Type.Optional(
          Type.Object(
            {
              text: Type.Optional(
                Type.String({
                  description: 'The text sent in this event',
                  examples: ['Hello World'],
                }),
              ),
            },
            { description: 'The body of the `text` event' },
          ),
        ),
        conversation_id: Type.Optional(
          Type.String({
            description: 'The ID of the Conversation that the member belongs to',
            examples: ['CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625'],
          }),
        ),
        type: Type.Optional(
          Type.String({ description: 'The event type (`text`)', examples: ['text'] }),
        ),
      },
      { description: 'Text' },
    ),
    EventSchema,
  ],
  { ref: 'text_event' },
)

export type TextEvent = Static<typeof TextEventSchema>

export const CustomEventSchema = Type.Intersect(
  [
    Type.Object(
      {
        body: Type.Optional(
          Type.Object(
            {},
            { description: 'The body of your `custom` event', examples: [{ my: 'Custom Data' }] },
          ),
        ),
        type: Type.Optional(
          Type.String({
            description: 'The event type (`custom:<YOUR_IDENTIFIER>`)',
            examples: ['custom:my_event'],
          }),
        ),
      },
      { description: 'Custom' },
    ),
    EventSchema,
  ],
  { ref: 'custom_event' },
)

export type CustomEvent = Static<typeof CustomEventSchema>

export const MemberListSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        self: Type.Optional(
          Type.Object({
            href: Type.Optional(
              Type.String({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    display_name: Type.Optional(
      Type.String({ description: 'The display name of the User', examples: ['Ashley Arthur'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Member ID',
        examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the User', examples: ['ashley'] })),
    state: Type.Optional(
      Type.Union([Type.Literal('INVITED'), Type.Literal('JOINED')], {
        description: 'The state that the member is in for this conversation',
        examples: ['JOINED'],
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The ID of the User',
        examples: ['USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e'],
      }),
    ),
  },
  { ref: 'member_list' },
)

export type MemberList = Static<typeof MemberListSchema>

export const MemberSchema = Type.Intersect(
  [
    MemberListSchema,
    Type.Object({
      channel: Type.Optional(
        Type.Object({
          type: Type.Optional(
            Type.Literal('app', {
              description: 'The channel that the member joins with',
              examples: ['app'],
            }),
          ),
        }),
      ),
      initiator: Type.Optional(
        Type.Object({
          invited: Type.Optional(
            Type.Object({ is_system: Type.Optional(Type.Boolean({ examples: [true] })) }),
          ),
          joined: Type.Optional(
            Type.Object({ is_system: Type.Optional(Type.Boolean({ examples: [true] })) }),
          ),
        }),
      ),
      media: Type.Optional(
        Type.Object(
          {
            audio_settings: Type.Optional(
              Type.Object(
                {
                  earmuffed: Type.Optional(
                    Type.Boolean({
                      description: 'Can the member hear other participants?',
                      examples: [false],
                    }),
                  ),
                  enabled: Type.Optional(
                    Type.Boolean({ description: 'Is audio enabled?', examples: [false] }),
                  ),
                  muted: Type.Optional(
                    Type.Boolean({
                      description: 'Can the member speak to other participants?',
                      examples: [false],
                    }),
                  ),
                },
                { description: 'The current audio state for the member' },
              ),
            ),
          },
          { description: 'The current media state for the member' },
        ),
      ),
      timestamp: Type.Optional(
        Type.Object({
          invited: Type.Optional(
            Type.String({
              description: 'The time that an invitation was sent',
              examples: ['2019-09-03T18:40:24.324Z'],
            }),
          ),
          joined: Type.Optional(
            Type.String({
              description: 'The time that the conversation was joined',
              examples: ['2019-09-12T16:27:07.450Z'],
            }),
          ),
          left: Type.Optional(
            Type.String({
              description: 'The time that the member left the conversation',
              examples: ['2019-09-13T02:16:55.390Z'],
            }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'member' },
)

export type Member = Static<typeof MemberSchema>

export const MemberInvitedEventSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Optional(
          Type.String({
            description: 'The event type (`member:invited`)',
            examples: ['member:invited'],
          }),
        ),
      },
      { description: 'Member Invited' },
    ),
    EventSchema,
    Type.Object({ body: Type.Optional(MemberSchema) }),
  ],
  { ref: 'member_invited_event' },
)

export type MemberInvitedEvent = Static<typeof MemberInvitedEventSchema>

export const MemberLeftEventSchema = Type.Intersect(
  [
    Type.Object(
      {
        type: Type.Optional(
          Type.String({ description: 'The event type (`member:left`)', examples: ['member:left'] }),
        ),
      },
      { description: 'Member Left' },
    ),
    EventSchema,
    Type.Object({ body: Type.Optional(MemberSchema) }),
  ],
  { ref: 'member_left_event' },
)

export type MemberLeftEvent = Static<typeof MemberLeftEventSchema>

export const AllEventsSchema = Type.Union(
  [TextEventSchema, CustomEventSchema, MemberInvitedEventSchema, MemberLeftEventSchema],
  { ref: 'all_events' },
)

export type AllEvents = Static<typeof AllEventsSchema>

export const ConversationDisplayNameSchema = Type.String({
  ref: 'conversation_display_name',
  description: 'The public facing name of the conversation',
  examples: ['Conversation with Ashley'],
})

export type ConversationDisplayName = Static<typeof ConversationDisplayNameSchema>

export const ConversationIdSchema = Type.String({
  ref: 'conversation_id',
  description: 'Automatically generated conversation ID',
  examples: ['CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c'],
})

export type ConversationId = Static<typeof ConversationIdSchema>

export const ConversationImageUrlSchema = Type.String({
  ref: 'conversation_image_url',
  description: 'An image URL that you associate with the conversation',
  examples: ['https://example.com/my-image.png'],
})

export type ConversationImageUrl = Static<typeof ConversationImageUrlSchema>

export const ConversationNameSchema = Type.String({
  ref: 'conversation_name',
  description: 'Your internal conversation name. Must be unique',
  examples: ['my-conversation'],
})

export type ConversationName = Static<typeof ConversationNameSchema>

export const ConversationListSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        self: Type.Optional(
          Type.Object({
            href: Type.Optional(
              Type.String({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    display_name: Type.Optional(ConversationDisplayNameSchema),
    id: Type.Optional(
      Type.String({
        description: 'The ID of the conversation',
        examples: ['CON-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
      }),
    ),
    image_url: Type.Optional(ConversationImageUrlSchema),
    name: Type.Optional(ConversationNameSchema),
    timestamp: Type.Optional(
      Type.Object({
        created: Type.Optional(
          Type.String({
            description: 'The time that the conversation was created',
            examples: ['2019-09-03T18:40:24.324Z'],
          }),
        ),
      }),
    ),
  },
  { ref: 'conversation_list' },
)

export type ConversationList = Static<typeof ConversationListSchema>

export const UserIdSchema = Type.String({
  ref: 'user_id',
  description: 'The ID of the user',
  examples: ['USR-e46d9542-752a-4786-8f12-25a2e623a793'],
})

export type UserId = Static<typeof UserIdSchema>

export const UserLinksSchema = Type.Object(
  {
    self: Type.Optional(
      Type.Object({
        href: Type.Optional(
          Type.String({
            examples: ['https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793'],
          }),
        ),
      }),
    ),
  },
  { ref: 'user_links' },
)

export type UserLinks = Static<typeof UserLinksSchema>

export const UserNameSchema = Type.String({
  ref: 'user_name',
  description: 'The name of the user',
  examples: ['ashley'],
})

export type UserName = Static<typeof UserNameSchema>

export const UserListSchema = Type.Object(
  {
    _links: Type.Optional(UserLinksSchema),
    id: Type.Optional(UserIdSchema),
    name: Type.Optional(UserNameSchema),
  },
  { ref: 'user_list' },
)

export type UserList = Static<typeof UserListSchema>

export const ConversationIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DateEndParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DateStartParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventIdParameterParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const EventTypeParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MemberIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' })),
  ),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const StartIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
