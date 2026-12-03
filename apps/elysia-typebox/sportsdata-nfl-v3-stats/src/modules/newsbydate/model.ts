import { t, type UnwrapSchema } from 'elysia'
import { NewsSchema } from '../../components/schemas'

export const NewsbydateModel = {
  NewsByDateParams: t.Object({ format: t.String(), date: t.String() }),
  NewsByDateResponse200: t.Array(NewsSchema),
} as const

export type NewsbydateModel = {
  [k in keyof typeof NewsbydateModel]: UnwrapSchema<(typeof NewsbydateModel)[k]>
}
