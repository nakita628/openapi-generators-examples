import { t, type UnwrapSchema } from 'elysia'

export const InboundWireDrawdownRequestsModel = {
  list_inbound_wire_drawdown_requestsQuery: t.Object({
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
  retrieve_an_inbound_wire_drawdown_requestParams: t.Object({
    inbound_wire_drawdown_request_id: t.String({
      description: 'The identifier of the Inbound Wire Drawdown Request to retrieve.',
    }),
  }),
} as const

export type InboundWireDrawdownRequestsModel = {
  [k in keyof typeof InboundWireDrawdownRequestsModel]: UnwrapSchema<
    (typeof InboundWireDrawdownRequestsModel)[k]
  >
}
