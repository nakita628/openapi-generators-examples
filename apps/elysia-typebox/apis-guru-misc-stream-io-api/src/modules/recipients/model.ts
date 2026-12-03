import { t, type UnwrapSchema } from 'elysia'
import { QueryRecipientsRequestSchema } from '../../components/schemas'

export const RecipientsModel = {
  QueryRecipientsQuery: t.Object({ payload: t.Optional(QueryRecipientsRequestSchema) }),
} as const

export type RecipientsModel = {
  [k in keyof typeof RecipientsModel]: UnwrapSchema<(typeof RecipientsModel)[k]>
}
