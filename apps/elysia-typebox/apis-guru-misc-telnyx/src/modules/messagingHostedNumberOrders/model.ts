import { t, type UnwrapSchema } from 'elysia'
import { MessagingHostedNumberOrderSchema, PaginationMetaSchema } from '../../components/schemas'

export const MessagingHostedNumberOrdersModel = {
  listMessagingHostedNumberOrderQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listMessagingHostedNumberOrderResponse200: t.Object(
    {
      data: t.Optional(t.Array(MessagingHostedNumberOrderSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Messaging Hosted Number Order Response' },
  ),
  createMessagingHostedNumberOrderResponse200: t.Object(
    { data: t.Optional(MessagingHostedNumberOrderSchema) },
    { title: 'Retrieve Messaging Hosted Number Order Response' },
  ),
  retrieveMessagingHostedNumberOrderParams: t.Object({ id: t.String() }),
  retrieveMessagingHostedNumberOrderResponse200: t.Object(
    { data: t.Optional(MessagingHostedNumberOrderSchema) },
    { title: 'Retrieve Messaging Hosted Number Order Response' },
  ),
  uploadFileMessagingHostedNumberOrderParams: t.Object({ id: t.String() }),
  uploadFileMessagingHostedNumberOrderBody: t.Form(
    {
      bill: t.Optional(
        t.File({
          description:
            "Must be the last month's bill with proof of ownership of all of the numbers in the order in PDF format.",
        }),
      ),
      loa: t.Optional(
        t.File({ description: 'Must be a signed LOA for the numbers in the order in PDF format.' }),
      ),
    },
    { example: { bill: 'bill example', loa: 'example loa' } },
  ),
  uploadFileMessagingHostedNumberOrderResponse200: t.Object(
    { data: t.Optional(MessagingHostedNumberOrderSchema) },
    { title: 'Retrieve Messaging Hosted Number Order Response' },
  ),
} as const

export type MessagingHostedNumberOrdersModel = {
  [k in keyof typeof MessagingHostedNumberOrdersModel]: UnwrapSchema<
    (typeof MessagingHostedNumberOrdersModel)[k]
  >
}
