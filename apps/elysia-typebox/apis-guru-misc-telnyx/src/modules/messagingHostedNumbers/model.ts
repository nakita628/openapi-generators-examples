import { t, type UnwrapSchema } from 'elysia'
import { HostedNumberSchema } from '../../components/schemas'

export const MessagingHostedNumbersModel = {
  deleteMessagingHostedNumberParams: t.Object({ id: t.String() }),
  deleteMessagingHostedNumberResponse200: t.Object(
    { data: t.Optional(HostedNumberSchema) },
    { title: 'Retrieve Messaging Hosted Number Response' },
  ),
} as const

export type MessagingHostedNumbersModel = {
  [k in keyof typeof MessagingHostedNumbersModel]: UnwrapSchema<
    (typeof MessagingHostedNumbersModel)[k]
  >
}
