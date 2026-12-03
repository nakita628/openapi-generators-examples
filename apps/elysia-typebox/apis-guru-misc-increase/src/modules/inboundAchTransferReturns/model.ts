import { t, type UnwrapSchema } from 'elysia'

export const InboundAchTransferReturnsModel = {
  list_inbound_ach_transfer_returnsQuery: t.Object({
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
  retrieve_an_inbound_ach_transfer_returnParams: t.Object({
    inbound_ach_transfer_return_id: t.String({
      description: 'The identifier of the Inbound ACH Transfer Return to retrieve.',
    }),
  }),
} as const

export type InboundAchTransferReturnsModel = {
  [k in keyof typeof InboundAchTransferReturnsModel]: UnwrapSchema<
    (typeof InboundAchTransferReturnsModel)[k]
  >
}
