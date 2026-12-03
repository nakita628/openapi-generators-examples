import { t, type UnwrapSchema } from 'elysia'
import { AllEventsSchema, ConversationListSchema, MemberListSchema } from '../../components/schemas'

export const ConversationsModel = {
  getConversationsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    cursor: t.Optional(t.String()),
    date_start: t.Optional(t.String()),
    date_end: t.Optional(t.String()),
  }),
  getConversationsResponse200: t.Object({
    _embedded: t.Optional(
      t.Object({
        data: t.Optional(
          t.Object({
            conversations: t.Optional(
              t.Array(ConversationListSchema, {
                description: 'List of conversations matching the provided filter',
              }),
            ),
          }),
        ),
      }),
    ),
    _links: t.Optional(
      t.Object({
        first: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10',
              }),
            ),
          }),
        ),
        next: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
              }),
            ),
          }),
        ),
        prev: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
              }),
            ),
          }),
        ),
      }),
    ),
    cursor: t.Optional(
      t.String({
        example:
          '88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
        description: 'Current cursor',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of results returned on this page.',
      }),
    ),
  }),
  getEventsParams: t.Object({ conversation_id: t.String() }),
  getEventsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    cursor: t.Optional(t.String()),
    start_id: t.Optional(t.String()),
    end_id: t.Optional(t.String()),
    event_type: t.Optional(t.String()),
  }),
  getEventsResponse200: t.Object({
    _embedded: t.Optional(
      t.Object({
        data: t.Optional(
          t.Object({
            events: t.Optional(
              t.Array(AllEventsSchema, {
                description: 'List of events matching the provided filter',
              }),
            ),
          }),
        ),
      }),
    ),
    _links: t.Optional(
      t.Object({
        first: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10',
              }),
            ),
          }),
        ),
        next: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=4db03d9254d1cdaecc7b1fc15b6bf1a81f3d3151191d784f1327893f8dc96416',
              }),
            ),
          }),
        ),
        prev: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=84963f79fd25785be9706bd38bfd30c264f71964fa4edc8d8b4dd5f30bbd9f7c',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/conversations/CON-92a44c64-7e4e-485f-a0c4-1f2adfc44625/events?page_size=10&cursor=a30e3b7a3dcda1434f64bbb1a5fa489b',
              }),
            ),
          }),
        ),
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of results returned on this page.',
      }),
    ),
  }),
  getMembersParams: t.Object({ conversation_id: t.String() }),
  getMembersQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'asc' })),
    cursor: t.Optional(t.String()),
  }),
  getMembersResponse200: t.Object({
    _embedded: t.Optional(
      t.Object({
        data: t.Optional(
          t.Object({
            members: t.Optional(
              t.Array(MemberListSchema, {
                description: 'List of members matching the provided filter',
              }),
            ),
          }),
        ),
      }),
    ),
    _links: t.Optional(
      t.Object({
        first: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({ example: 'https://api.nexmo.com/v0.2/members?order=desc&page_size=10' }),
            ),
          }),
        ),
        next: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b829a650e69a39197bfd4c949f4243f60dc4babb696afa404d2f44e7775e32b967f2a1a0bb8fb259c0999ba5a4e501eaab55',
              }),
            ),
          }),
        ),
        prev: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=069626a3de11d2ec900dff5042197bd75f1ce41dafc3f2b2481eb9151086e59aae9dba3e3a8858dc355232d499c310fbfbec43923ff657c0de8d49ffed9f7edb',
              }),
            ),
          }),
        ),
        self: t.Optional(
          t.Object({
            href: t.Optional(
              t.String({
                example:
                  'https://api.nexmo.com/v0.2/members?order=desc&page_size=10&cursor=88b395c167da4d94e929705cbd63b82973771e7d390d274a58e301386d5762600a3ffd799bfb3fc5190c5a0d124cdd0fc72fe6e450506b18e4e2edf9fe84c7a0',
              }),
            ),
          }),
        ),
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'The number of results returned on this page',
      }),
    ),
  }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
