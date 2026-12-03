import { t, type UnwrapSchema } from 'elysia'
import { SeldonMessageSchema } from '../../components/schemas'

export const TransformOutputModel = {
  TransformOutput2Query: t.Object({ json: SeldonMessageSchema }),
  TransformOutputBody: t.Object({ json: t.Optional(SeldonMessageSchema) }),
} as const

export type TransformOutputModel = {
  [k in keyof typeof TransformOutputModel]: UnwrapSchema<(typeof TransformOutputModel)[k]>
}
