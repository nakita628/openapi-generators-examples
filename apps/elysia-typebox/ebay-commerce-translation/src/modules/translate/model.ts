import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const TranslateModel = {
  translateResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  translateResponse500: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type TranslateModel = {
  [k in keyof typeof TranslateModel]: UnwrapSchema<(typeof TranslateModel)[k]>
}
