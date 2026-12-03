import { t, type UnwrapSchema } from 'elysia'

export const MatchModel = {
  getMatchParams: t.Object({ match_key: t.String() }),
  getMatchHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getMatchSimpleParams: t.Object({ match_key: t.String() }),
  getMatchSimpleHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getMatchTimeseriesParams: t.Object({ match_key: t.String() }),
  getMatchTimeseriesHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
  getMatchTimeseriesResponse200: t.Array(t.Object({})),
  getMatchZebraParams: t.Object({ match_key: t.String() }),
  getMatchZebraHeaders: t.Object({ 'if-none-match': t.Optional(t.String()) }),
} as const

export type MatchModel = { [k in keyof typeof MatchModel]: UnwrapSchema<(typeof MatchModel)[k]> }
