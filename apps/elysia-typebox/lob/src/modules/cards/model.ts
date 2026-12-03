import { t, type UnwrapSchema } from 'elysia'

export const CardsModel = {
  cards_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
  }),
  card_retrieveParams: t.Object({
    card_id: t.String({
      pattern: '^card_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `card_`.',
    }),
  }),
  card_updateParams: t.Object({
    card_id: t.String({
      pattern: '^card_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `card_`.',
    }),
  }),
  card_deleteParams: t.Object({
    card_id: t.String({
      pattern: '^card_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `card_`.',
    }),
  }),
  card_orders_retrieveParams: t.Object({
    card_id: t.String({
      pattern: '^card_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `card_`.',
    }),
  }),
  card_orders_retrieveQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  card_order_createParams: t.Object({
    card_id: t.String({
      pattern: '^card_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `card_`.',
    }),
  }),
} as const

export type CardsModel = { [k in keyof typeof CardsModel]: UnwrapSchema<(typeof CardsModel)[k]> }
