import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorInvalidJsonSchema,
  ErrorPrematureRedactionSchema,
  ErrorUnprovisionedSchema,
  ErrorUnsupportedProductSchema,
} from '../../components/schemas'

export const TransactionModel = {
  redactMessageResponse403: t.Union([ErrorPrematureRedactionSchema, ErrorUnprovisionedSchema]),
  redactMessageResponse422: t.Union([ErrorInvalidJsonSchema, ErrorUnsupportedProductSchema]),
} as const

export type TransactionModel = {
  [k in keyof typeof TransactionModel]: UnwrapSchema<(typeof TransactionModel)[k]>
}
