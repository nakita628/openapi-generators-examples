import { t, type UnwrapSchema } from 'elysia'
import { SeldonMessageListSchema } from '../../components/schemas'

export const AggregateModel = {
  AggregateQuery: t.Object({ body: SeldonMessageListSchema }),
  Aggregate2Body: t.Object({ json: t.Optional(SeldonMessageListSchema) }),
} as const

export type AggregateModel = {
  [k in keyof typeof AggregateModel]: UnwrapSchema<(typeof AggregateModel)[k]>
}
