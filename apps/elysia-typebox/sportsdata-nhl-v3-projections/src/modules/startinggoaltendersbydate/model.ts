import { t, type UnwrapSchema } from 'elysia'
import { StartingGoaltendersSchema } from '../../components/schemas'

export const StartinggoaltendersbydateModel = {
  StartingGoaltendersByDateParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  StartingGoaltendersByDateResponse200: t.Array(StartingGoaltendersSchema),
} as const

export type StartinggoaltendersbydateModel = {
  [k in keyof typeof StartinggoaltendersbydateModel]: UnwrapSchema<
    (typeof StartinggoaltendersbydateModel)[k]
  >
}
