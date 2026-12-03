import { t, type UnwrapSchema } from 'elysia'
import { SeldonMessageSchema } from '../../components/schemas'

export const PredictModel = {
  TransformInput4Query: t.Object({ json: SeldonMessageSchema }),
  TransformInput3Body: t.Object({ json: t.Optional(SeldonMessageSchema) }),
} as const

export type PredictModel = {
  [k in keyof typeof PredictModel]: UnwrapSchema<(typeof PredictModel)[k]>
}
