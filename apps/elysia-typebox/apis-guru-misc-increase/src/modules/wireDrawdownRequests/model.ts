import { t, type UnwrapSchema } from 'elysia'

export const WireDrawdownRequestsModel = {
  list_wire_drawdown_requestsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
  }),
  retrieve_a_wire_drawdown_requestParams: t.Object({
    wire_drawdown_request_id: t.String({
      description: 'The identifier of the Wire Drawdown Request to retrieve.',
    }),
  }),
} as const

export type WireDrawdownRequestsModel = {
  [k in keyof typeof WireDrawdownRequestsModel]: UnwrapSchema<(typeof WireDrawdownRequestsModel)[k]>
}
