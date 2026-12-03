import { t, type UnwrapSchema } from 'elysia'
import { ErrorResponseSchema, X402PaymentChallengeSchema } from '../../components/schemas'

export const ContentsModel = {
  getContentsResponse402: t.Union([ErrorResponseSchema, X402PaymentChallengeSchema]),
} as const

export type ContentsModel = {
  [k in keyof typeof ContentsModel]: UnwrapSchema<(typeof ContentsModel)[k]>
}
