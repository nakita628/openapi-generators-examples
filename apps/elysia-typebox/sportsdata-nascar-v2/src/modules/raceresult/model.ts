import { t, type UnwrapSchema } from 'elysia'

export const RaceresultModel = {
  RaceResultsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: 'xml' }),
    raceid: t.String(),
  }),
} as const

export type RaceresultModel = {
  [k in keyof typeof RaceresultModel]: UnwrapSchema<(typeof RaceresultModel)[k]>
}
