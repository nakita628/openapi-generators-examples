import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.partial(
        v.object({
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      from: v.pipe(
        v.string(),
        v.description('The member ID of the sender'),
        v.metadata({ examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the event'),
        v.metadata({ examples: [9] }),
      ),
      timestamp: v.pipe(
        v.string(),
        v.description('The time that the event happened'),
        v.metadata({ examples: ['2019-09-12T19:49:21.823Z'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const TextEventSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          body: v.pipe(
            v.partial(
              v.object({
                text: v.pipe(
                  v.string(),
                  v.description('The text sent in this event'),
                  v.metadata({ examples: ['Hello World'] }),
                ),
              }),
            ),
            v.description('The body of the `text` event'),
          ),
          conversation_id: v.pipe(
            v.string(),
            v.description('The ID of the Conversation that the member belongs to'),
            v.metadata({ examples: ['CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The event type (`text`)'),
            v.metadata({ examples: ['text'] }),
          ),
        }),
      ),
      v.description('Text'),
    ),
    EventSchema,
  ]),
  v.metadata({ ref: 'text_event' }),
)

export type TextEvent = v.InferOutput<typeof TextEventSchema>

export const CustomEventSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          body: v.pipe(
            v.object({}),
            v.description('The body of your `custom` event'),
            v.metadata({ examples: [{ my: 'Custom Data' }] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The event type (`custom:<YOUR_IDENTIFIER>`)'),
            v.metadata({ examples: ['custom:my_event'] }),
          ),
        }),
      ),
      v.description('Custom'),
    ),
    EventSchema,
  ]),
  v.metadata({ ref: 'custom_event' }),
)

export type CustomEvent = v.InferOutput<typeof CustomEventSchema>

export const MemberListSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.partial(
        v.object({
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name of the User'),
        v.metadata({ examples: ['Ashley Arthur'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Member ID'),
        v.metadata({ examples: ['MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the User'),
        v.metadata({ examples: ['ashley'] }),
      ),
      state: v.pipe(
        v.picklist(['INVITED', 'JOINED']),
        v.description('The state that the member is in for this conversation'),
        v.metadata({ examples: ['JOINED'] }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The ID of the User'),
        v.metadata({ examples: ['USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'member_list' }),
)

export type MemberList = v.InferOutput<typeof MemberListSchema>

export const MemberSchema = v.pipe(
  v.intersect([
    MemberListSchema,
    v.partial(
      v.object({
        channel: v.partial(
          v.object({
            type: v.pipe(
              v.literal('app'),
              v.description('The channel that the member joins with'),
              v.metadata({ examples: ['app'] }),
            ),
          }),
        ),
        initiator: v.partial(
          v.object({
            invited: v.partial(
              v.object({ is_system: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
            ),
            joined: v.partial(
              v.object({ is_system: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
            ),
          }),
        ),
        media: v.pipe(
          v.partial(
            v.object({
              audio_settings: v.pipe(
                v.partial(
                  v.object({
                    earmuffed: v.pipe(
                      v.boolean(),
                      v.description('Can the member hear other participants?'),
                      v.metadata({ examples: [false] }),
                    ),
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Is audio enabled?'),
                      v.metadata({ examples: [false] }),
                    ),
                    muted: v.pipe(
                      v.boolean(),
                      v.description('Can the member speak to other participants?'),
                      v.metadata({ examples: [false] }),
                    ),
                  }),
                ),
                v.description('The current audio state for the member'),
              ),
            }),
          ),
          v.description('The current media state for the member'),
        ),
        timestamp: v.partial(
          v.object({
            invited: v.pipe(
              v.string(),
              v.description('The time that an invitation was sent'),
              v.metadata({ examples: ['2019-09-03T18:40:24.324Z'] }),
            ),
            joined: v.pipe(
              v.string(),
              v.description('The time that the conversation was joined'),
              v.metadata({ examples: ['2019-09-12T16:27:07.450Z'] }),
            ),
            left: v.pipe(
              v.string(),
              v.description('The time that the member left the conversation'),
              v.metadata({ examples: ['2019-09-13T02:16:55.390Z'] }),
            ),
          }),
        ),
      }),
    ),
  ]),
  v.metadata({ ref: 'member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MemberInvitedEventSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          type: v.pipe(
            v.string(),
            v.description('The event type (`member:invited`)'),
            v.metadata({ examples: ['member:invited'] }),
          ),
        }),
      ),
      v.description('Member Invited'),
    ),
    EventSchema,
    v.partial(v.object({ body: MemberSchema })),
  ]),
  v.metadata({ ref: 'member_invited_event' }),
)

export type MemberInvitedEvent = v.InferOutput<typeof MemberInvitedEventSchema>

export const MemberLeftEventSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          type: v.pipe(
            v.string(),
            v.description('The event type (`member:left`)'),
            v.metadata({ examples: ['member:left'] }),
          ),
        }),
      ),
      v.description('Member Left'),
    ),
    EventSchema,
    v.partial(v.object({ body: MemberSchema })),
  ]),
  v.metadata({ ref: 'member_left_event' }),
)

export type MemberLeftEvent = v.InferOutput<typeof MemberLeftEventSchema>

export const AllEventsSchema = v.pipe(
  v.union([TextEventSchema, CustomEventSchema, MemberInvitedEventSchema, MemberLeftEventSchema]),
  v.metadata({ ref: 'all_events' }),
)

export type AllEvents = v.InferOutput<typeof AllEventsSchema>

export const ConversationDisplayNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The public facing name of the conversation'),
    v.metadata({ examples: ['Conversation with Ashley'] }),
  ),
  v.metadata({ ref: 'conversation_display_name' }),
)

export type ConversationDisplayName = v.InferOutput<typeof ConversationDisplayNameSchema>

export const ConversationIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Automatically generated conversation ID'),
    v.metadata({ examples: ['CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c'] }),
  ),
  v.metadata({ ref: 'conversation_id' }),
)

export type ConversationId = v.InferOutput<typeof ConversationIdSchema>

export const ConversationImageUrlSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('An image URL that you associate with the conversation'),
    v.metadata({ examples: ['https://example.com/my-image.png'] }),
  ),
  v.metadata({ ref: 'conversation_image_url' }),
)

export type ConversationImageUrl = v.InferOutput<typeof ConversationImageUrlSchema>

export const ConversationNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Your internal conversation name. Must be unique'),
    v.metadata({ examples: ['my-conversation'] }),
  ),
  v.metadata({ ref: 'conversation_name' }),
)

export type ConversationName = v.InferOutput<typeof ConversationNameSchema>

export const ConversationListSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.partial(
        v.object({
          self: v.partial(
            v.object({
              href: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
      display_name: ConversationDisplayNameSchema,
      id: v.pipe(
        v.string(),
        v.description('The ID of the conversation'),
        v.metadata({ examples: ['CON-afe887d8-d587-4280-9aae-dfa4c9227d5e'] }),
      ),
      image_url: ConversationImageUrlSchema,
      name: ConversationNameSchema,
      timestamp: v.partial(
        v.object({
          created: v.pipe(
            v.string(),
            v.description('The time that the conversation was created'),
            v.metadata({ examples: ['2019-09-03T18:40:24.324Z'] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'conversation_list' }),
)

export type ConversationList = v.InferOutput<typeof ConversationListSchema>

export const UserIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The ID of the user'),
    v.metadata({ examples: ['USR-e46d9542-752a-4786-8f12-25a2e623a793'] }),
  ),
  v.metadata({ ref: 'user_id' }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const UserLinksSchema = v.pipe(
  v.partial(
    v.object({
      self: v.partial(
        v.object({
          href: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'user_links' }),
)

export type UserLinks = v.InferOutput<typeof UserLinksSchema>

export const UserNameSchema = v.pipe(
  v.pipe(v.string(), v.description('The name of the user'), v.metadata({ examples: ['ashley'] })),
  v.metadata({ ref: 'user_name' }),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const UserListSchema = v.pipe(
  v.partial(v.object({ _links: UserLinksSchema, id: UserIdSchema, name: UserNameSchema })),
  v.metadata({ ref: 'user_list' }),
)

export type UserList = v.InferOutput<typeof UserListSchema>

export const ConversationIdParameterParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.string())
export const DateEndParamsSchema = resolver(v.string())
export const DateStartParamsSchema = resolver(v.string())
export const EndIdParameterParamsSchema = resolver(v.string())
export const EventIdParameterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const EventTypeParameterParamsSchema = resolver(v.string())
export const MemberIdParameterParamsSchema = resolver(v.string())
export const OrderParamsSchema = resolver(v.optional(v.picklist(['asc', 'desc']), 'asc'))
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(100),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const StartIdParameterParamsSchema = resolver(v.string())
export const UserIdParameterParamsSchema = resolver(v.string())
