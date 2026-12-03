import { t, type UnwrapSchema } from 'elysia'

export const RoutingNumbersModel = {
  list_routing_numbersQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    routing_number: t.String({
      minLength: 9,
      maxLength: 9,
      description: 'Filter financial institutions by routing number.',
    }),
  }),
} as const

export type RoutingNumbersModel = {
  [k in keyof typeof RoutingNumbersModel]: UnwrapSchema<(typeof RoutingNumbersModel)[k]>
}
