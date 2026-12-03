import { t, type UnwrapSchema } from 'elysia'
import { SeldonMessageSchema } from '../../components/schemas'

export const TransformInputModel = {
  TransformInput2Query: t.Object({ json: SeldonMessageSchema }),
  TransformInputBody: t.Object({ json: t.Optional(SeldonMessageSchema) }),
} as const

export type TransformInputModel = {
  [k in keyof typeof TransformInputModel]: UnwrapSchema<(typeof TransformInputModel)[k]>
}
