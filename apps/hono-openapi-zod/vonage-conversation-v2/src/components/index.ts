import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const EventSchema = z
  .object({
    _links: z
      .object({
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description: 'The member ID of the sender',
        examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The ID of the event', examples: [9] })
      .exactOptional(),
    timestamp: z
      .string()
      .meta({
        description: 'The time that the event happened',
        examples: ['2019-09-12T19:49:21.823Z'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'event' })

export type Event = z.infer<typeof EventSchema>

export const TextEventSchema = z
  .intersection(
    z
      .object({
        body: z
          .object({
            text: z
              .string()
              .meta({ description: 'The text sent in this event', examples: ['Hello World'] })
              .exactOptional(),
          })
          .meta({ description: 'The body of the `text` event' })
          .exactOptional(),
        conversation_id: z
          .string()
          .meta({
            description: 'The ID of the Conversation that the member belongs to',
            examples: ['CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The event type (`text`)', examples: ['text'] })
          .exactOptional(),
      })
      .meta({ description: 'Text' }),
    EventSchema,
  )
  .meta({ ref: 'text_event' })

export type TextEvent = z.infer<typeof TextEventSchema>

export const CustomEventSchema = z
  .intersection(
    z
      .object({
        body: z
          .object({})
          .meta({
            description: 'The body of your `custom` event',
            examples: [{ my: 'Custom Data' }],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'The event type (`custom:<YOUR_IDENTIFIER>`)',
            examples: ['custom:my_event'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Custom' }),
    EventSchema,
  )
  .meta({ ref: 'custom_event' })

export type CustomEvent = z.infer<typeof CustomEventSchema>

export const MemberListSchema = z
  .object({
    _links: z
      .object({
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'The display name of the User', examples: ['Ashley Arthur'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Member ID', examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the User', examples: ['ashley'] })
      .exactOptional(),
    state: z
      .enum(['INVITED', 'JOINED'])
      .meta({
        description: 'The state that the member is in for this conversation',
        examples: ['JOINED'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'The ID of the User',
        examples: ['USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'member_list' })

export type MemberList = z.infer<typeof MemberListSchema>

export const MemberSchema = z
  .intersection(
    MemberListSchema,
    z.object({
      channel: z
        .object({
          type: z
            .literal('app')
            .meta({ description: 'The channel that the member joins with', examples: ['app'] })
            .exactOptional(),
        })
        .exactOptional(),
      initiator: z
        .object({
          invited: z
            .object({
              is_system: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
            })
            .exactOptional(),
          joined: z
            .object({
              is_system: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      media: z
        .object({
          audio_settings: z
            .object({
              earmuffed: z
                .boolean()
                .meta({ description: 'Can the member hear other participants?', examples: [false] })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Is audio enabled?', examples: [false] })
                .exactOptional(),
              muted: z
                .boolean()
                .meta({
                  description: 'Can the member speak to other participants?',
                  examples: [false],
                })
                .exactOptional(),
            })
            .meta({ description: 'The current audio state for the member' })
            .exactOptional(),
        })
        .meta({ description: 'The current media state for the member' })
        .exactOptional(),
      timestamp: z
        .object({
          invited: z
            .string()
            .meta({
              description: 'The time that an invitation was sent',
              examples: ['2019-09-03T18:40:24.324Z'],
            })
            .exactOptional(),
          joined: z
            .string()
            .meta({
              description: 'The time that the conversation was joined',
              examples: ['2019-09-12T16:27:07.450Z'],
            })
            .exactOptional(),
          left: z
            .string()
            .meta({
              description: 'The time that the member left the conversation',
              examples: ['2019-09-13T02:16:55.390Z'],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'member' })

export type Member = z.infer<typeof MemberSchema>

export const MemberInvitedEventSchema = z
  .intersection(
    z.intersection(
      z
        .object({
          type: z
            .string()
            .meta({
              description: 'The event type (`member:invited`)',
              examples: ['member:invited'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Member Invited' }),
      EventSchema,
    ),
    z.object({ body: MemberSchema.exactOptional() }),
  )
  .meta({ ref: 'member_invited_event' })

export type MemberInvitedEvent = z.infer<typeof MemberInvitedEventSchema>

export const MemberLeftEventSchema = z
  .intersection(
    z.intersection(
      z
        .object({
          type: z
            .string()
            .meta({ description: 'The event type (`member:left`)', examples: ['member:left'] })
            .exactOptional(),
        })
        .meta({ description: 'Member Left' }),
      EventSchema,
    ),
    z.object({ body: MemberSchema.exactOptional() }),
  )
  .meta({ ref: 'member_left_event' })

export type MemberLeftEvent = z.infer<typeof MemberLeftEventSchema>

export const AllEventsSchema = z
  .union([TextEventSchema, CustomEventSchema, MemberInvitedEventSchema, MemberLeftEventSchema])
  .meta({ ref: 'all_events' })

export type AllEvents = z.infer<typeof AllEventsSchema>

export const ConversationDisplayNameSchema = z
  .string()
  .meta({
    description: 'The public facing name of the conversation',
    examples: ['Conversation with Ashley'],
  })
  .meta({ ref: 'conversation_display_name' })

export type ConversationDisplayName = z.infer<typeof ConversationDisplayNameSchema>

export const ConversationIdSchema = z
  .string()
  .meta({
    description: 'Automatically generated conversation ID',
    examples: ['CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c'],
  })
  .meta({ ref: 'conversation_id' })

export type ConversationId = z.infer<typeof ConversationIdSchema>

export const ConversationImageUrlSchema = z
  .string()
  .meta({
    description: 'An image URL that you associate with the conversation',
    examples: ['https://example.com/my-image.png'],
  })
  .meta({ ref: 'conversation_image_url' })

export type ConversationImageUrl = z.infer<typeof ConversationImageUrlSchema>

export const ConversationNameSchema = z
  .string()
  .meta({
    description: 'Your internal conversation name. Must be unique',
    examples: ['my-conversation'],
  })
  .meta({ ref: 'conversation_name' })

export type ConversationName = z.infer<typeof ConversationNameSchema>

export const ConversationListSchema = z
  .object({
    _links: z
      .object({
        self: z
          .object({
            href: z
              .string()
              .meta({
                examples: [
                  'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    display_name: ConversationDisplayNameSchema.exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The ID of the conversation',
        examples: ['CON-afe887d8-d587-4280-9aae-dfa4c9227d5e'],
      })
      .exactOptional(),
    image_url: ConversationImageUrlSchema.exactOptional(),
    name: ConversationNameSchema.exactOptional(),
    timestamp: z
      .object({
        created: z
          .string()
          .meta({
            description: 'The time that the conversation was created',
            examples: ['2019-09-03T18:40:24.324Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'conversation_list' })

export type ConversationList = z.infer<typeof ConversationListSchema>

export const UserIdSchema = z
  .string()
  .meta({
    description: 'The ID of the user',
    examples: ['USR-e46d9542-752a-4786-8f12-25a2e623a793'],
  })
  .meta({ ref: 'user_id' })

export type UserId = z.infer<typeof UserIdSchema>

export const UserLinksSchema = z
  .object({
    self: z
      .object({
        href: z
          .string()
          .meta({
            examples: ['https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'user_links' })

export type UserLinks = z.infer<typeof UserLinksSchema>

export const UserNameSchema = z
  .string()
  .meta({ description: 'The name of the user', examples: ['ashley'] })
  .meta({ ref: 'user_name' })

export type UserName = z.infer<typeof UserNameSchema>

export const UserListSchema = z
  .object({
    _links: UserLinksSchema.exactOptional(),
    id: UserIdSchema.exactOptional(),
    name: UserNameSchema.exactOptional(),
  })
  .meta({ ref: 'user_list' })

export type UserList = z.infer<typeof UserListSchema>

export const ConversationIdParameterParamsSchema = resolver(z.string())
export const CursorParamsSchema = resolver(z.string())
export const DateEndParamsSchema = resolver(z.string())
export const DateStartParamsSchema = resolver(z.string())
export const EndIdParameterParamsSchema = resolver(z.string())
export const EventIdParameterParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const EventTypeParameterParamsSchema = resolver(z.string())
export const MemberIdParameterParamsSchema = resolver(z.string())
export const OrderParamsSchema = resolver(z.enum(['asc', 'desc']).default('asc'))
export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(100),
    )
    .default(10),
)
export const StartIdParameterParamsSchema = resolver(z.string())
export const UserIdParameterParamsSchema = resolver(z.string())
