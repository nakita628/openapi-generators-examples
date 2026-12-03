import { t } from 'elysia'

export const EventSchema = t.Object({
  _links: t.Optional(
    t.Object({
      self: t.Optional(
        t.Object({
          href: t.Optional(
            t.String({
              example:
                'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events/9',
            }),
          ),
        }),
      ),
    }),
  ),
  from: t.Optional(
    t.String({
      example: 'MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e',
      description: 'The member ID of the sender',
    }),
  ),
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 9, description: 'The ID of the event' }),
  ),
  timestamp: t.Optional(
    t.String({
      example: '2019-09-12T19:49:21.823Z',
      description: 'The time that the event happened',
    }),
  ),
})

export const TextEventSchema = t.Intersect([
  t.Object(
    {
      body: t.Optional(
        t.Object(
          {
            text: t.Optional(
              t.String({ example: 'Hello World', description: 'The text sent in this event' }),
            ),
          },
          { description: 'The body of the `text` event' },
        ),
      ),
      conversation_id: t.Optional(
        t.String({
          example: 'CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625',
          description: 'The ID of the Conversation that the member belongs to',
        }),
      ),
      type: t.Optional(t.String({ example: 'text', description: 'The event type (`text`)' })),
    },
    { description: 'Text' },
  ),
  EventSchema,
])

export const CustomEventSchema = t.Intersect([
  t.Object(
    {
      body: t.Optional(
        t.Object(
          {},
          { example: { my: 'Custom Data' }, description: 'The body of your `custom` event' },
        ),
      ),
      type: t.Optional(
        t.String({
          example: 'custom:my_event',
          description: 'The event type (`custom:<YOUR_IDENTIFIER>`)',
        }),
      ),
    },
    { description: 'Custom' },
  ),
  EventSchema,
])

export const MemberListSchema = t.Object({
  _links: t.Optional(
    t.Object({
      self: t.Optional(
        t.Object({
          href: t.Optional(
            t.String({
              example:
                'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/members/MEM-e784d5d1-dff2-424a-9de7-bc34f1901177',
            }),
          ),
        }),
      ),
    }),
  ),
  display_name: t.Optional(
    t.String({ example: 'Ashley Arthur', description: 'The display name of the User' }),
  ),
  id: t.Optional(
    t.String({ example: 'MEM-afe887d8-d587-4280-9aae-dfa4c9227d5e', description: 'Member ID' }),
  ),
  name: t.Optional(t.String({ example: 'ashley', description: 'The name of the User' })),
  state: t.Optional(
    t.UnionEnum(['INVITED', 'JOINED'], {
      example: 'JOINED',
      description: 'The state that the member is in for this conversation',
      default: undefined,
    }),
  ),
  user_id: t.Optional(
    t.String({
      example: 'USR-2c52f0ec-7a48-4b52-9d47-df47482b2b7e',
      description: 'The ID of the User',
    }),
  ),
})

export const MemberSchema = t.Intersect([
  MemberListSchema,
  t.Object({
    channel: t.Optional(
      t.Object({
        type: t.Optional(
          t.Literal('app', {
            example: 'app',
            description: 'The channel that the member joins with',
          }),
        ),
      }),
    ),
    initiator: t.Optional(
      t.Object({
        invited: t.Optional(t.Object({ is_system: t.Optional(t.Boolean({ example: true })) })),
        joined: t.Optional(t.Object({ is_system: t.Optional(t.Boolean({ example: true })) })),
      }),
    ),
    media: t.Optional(
      t.Object(
        {
          audio_settings: t.Optional(
            t.Object(
              {
                earmuffed: t.Optional(
                  t.Boolean({
                    example: false,
                    description: 'Can the member hear other participants?',
                  }),
                ),
                enabled: t.Optional(
                  t.Boolean({ example: false, description: 'Is audio enabled?' }),
                ),
                muted: t.Optional(
                  t.Boolean({
                    example: false,
                    description: 'Can the member speak to other participants?',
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
    timestamp: t.Optional(
      t.Object({
        invited: t.Optional(
          t.String({
            example: '2019-09-03T18:40:24.324Z',
            description: 'The time that an invitation was sent',
          }),
        ),
        joined: t.Optional(
          t.String({
            example: '2019-09-12T16:27:07.450Z',
            description: 'The time that the conversation was joined',
          }),
        ),
        left: t.Optional(
          t.String({
            example: '2019-09-13T02:16:55.390Z',
            description: 'The time that the member left the conversation',
          }),
        ),
      }),
    ),
  }),
])

export const MemberInvitedEventSchema = t.Intersect([
  t.Object(
    {
      type: t.Optional(
        t.String({ example: 'member:invited', description: 'The event type (`member:invited`)' }),
      ),
    },
    { description: 'Member Invited' },
  ),
  EventSchema,
  t.Object({ body: t.Optional(MemberSchema) }),
])

export const MemberLeftEventSchema = t.Intersect([
  t.Object(
    {
      type: t.Optional(
        t.String({ example: 'member:left', description: 'The event type (`member:left`)' }),
      ),
    },
    { description: 'Member Left' },
  ),
  EventSchema,
  t.Object({ body: t.Optional(MemberSchema) }),
])

export const AllEventsSchema = t.Union([
  TextEventSchema,
  CustomEventSchema,
  MemberInvitedEventSchema,
  MemberLeftEventSchema,
])

export const ConversationDisplayNameSchema = t.String({
  example: 'Conversation with Ashley',
  description: 'The public facing name of the conversation',
})

export const ConversationIdSchema = t.String({
  example: 'CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
  description: 'Automatically generated conversation ID',
})

export const ConversationImageUrlSchema = t.String({
  example: 'https://example.com/my-image.png',
  description: 'An image URL that you associate with the conversation',
})

export const ConversationNameSchema = t.String({
  example: 'my-conversation',
  description: 'Your internal conversation name. Must be unique',
})

export const ConversationListSchema = t.Object({
  _links: t.Optional(
    t.Object({
      self: t.Optional(
        t.Object({
          href: t.Optional(
            t.String({
              example:
                'https://api.nexmo.com/v0.2/conversations/CON-c4724477-72ac-438e-9fc0-1d3e2ff8728c',
            }),
          ),
        }),
      ),
    }),
  ),
  display_name: t.Optional(ConversationDisplayNameSchema),
  id: t.Optional(
    t.String({
      example: 'CON-afe887d8-d587-4280-9aae-dfa4c9227d5e',
      description: 'The ID of the conversation',
    }),
  ),
  image_url: t.Optional(ConversationImageUrlSchema),
  name: t.Optional(ConversationNameSchema),
  timestamp: t.Optional(
    t.Object({
      created: t.Optional(
        t.String({
          example: '2019-09-03T18:40:24.324Z',
          description: 'The time that the conversation was created',
        }),
      ),
    }),
  ),
})

export const UserIdSchema = t.String({
  example: 'USR-e46d9542-752a-4786-8f12-25a2e623a793',
  description: 'The ID of the user',
})

export const UserLinksSchema = t.Object({
  self: t.Optional(
    t.Object({
      href: t.Optional(
        t.String({
          example: 'https://api.nexmo.com/v0.2/users/USR-e46d9542-752a-4786-8f12-25a2e623a793',
        }),
      ),
    }),
  ),
})

export const UserNameSchema = t.String({ example: 'ashley', description: 'The name of the user' })

export const UserListSchema = t.Object({
  _links: t.Optional(UserLinksSchema),
  id: t.Optional(UserIdSchema),
  name: t.Optional(UserNameSchema),
})
