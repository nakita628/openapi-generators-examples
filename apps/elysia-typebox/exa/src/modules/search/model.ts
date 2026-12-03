import { t, type UnwrapSchema } from 'elysia'
import { ErrorResponseSchema, X402PaymentChallengeSchema } from '../../components/schemas'

export const SearchModel = {
  searchResponse402: t.Union([ErrorResponseSchema, X402PaymentChallengeSchema]),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
