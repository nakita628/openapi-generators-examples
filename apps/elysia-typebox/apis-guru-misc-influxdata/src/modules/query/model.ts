import { t, type UnwrapSchema } from 'elysia'
import { InfluxQLQuerySchema, QuerySchema } from '../../components/schemas'

export const QueryModel = {
  PostQueryQuery: t.Object({ org: t.Optional(t.String()), orgID: t.Optional(t.String()) }),
  PostQueryHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'accept-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.UnionEnum(['application/json', 'application/vnd.flux'], { default: undefined }),
    ),
  }),
  PostQueryBody: t.Union([QuerySchema, InfluxQLQuerySchema]),
  PostQueryAnalyzeHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-type': t.Optional(t.Literal('application/json')),
  }),
  PostQueryAstHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-type': t.Optional(t.Literal('application/json')),
  }),
  GetQuerySuggestionsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetQuerySuggestionsNameParams: t.Object({ name: t.String() }),
  GetQuerySuggestionsNameHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
