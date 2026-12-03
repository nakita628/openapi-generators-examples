import { t, type UnwrapSchema } from 'elysia'
import { StartingLineupsSchema } from '../../components/schemas'

export const StartinglineupsbydateModel = {
  StartingLineupsByDateParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    date: t.String(),
  }),
  StartingLineupsByDateResponse200: t.Array(StartingLineupsSchema),
} as const

export type StartinglineupsbydateModel = {
  [k in keyof typeof StartinglineupsbydateModel]: UnwrapSchema<
    (typeof StartinglineupsbydateModel)[k]
  >
}
