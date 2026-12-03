import { t, type UnwrapSchema } from 'elysia'
import { FormatsSchema } from '../../components/schemas'

export const FormatsModel = { getFormatsResponse200: t.Object({}) } as const

export type FormatsModel = {
  [k in keyof typeof FormatsModel]: UnwrapSchema<(typeof FormatsModel)[k]>
}
