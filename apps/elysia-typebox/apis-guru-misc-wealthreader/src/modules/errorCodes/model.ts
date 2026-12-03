import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, ErrorCodesSchema } from '../../components/schemas'

export const ErrorCodesModel = {
  getErrorCodesQuery: t.Object({ lang: t.Optional(t.UnionEnum(['es', 'en'], { default: 'es' })) }),
  getErrorCodesResponse200: t.Array(ErrorCodesSchema),
  getErrorCodesResponse400: t.Array(ErrorSchema),
} as const

export type ErrorCodesModel = {
  [k in keyof typeof ErrorCodesModel]: UnwrapSchema<(typeof ErrorCodesModel)[k]>
}
