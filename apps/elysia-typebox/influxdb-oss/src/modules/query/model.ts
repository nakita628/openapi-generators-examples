import { t, type UnwrapSchema } from 'elysia'

export const QueryModel = {
  PostQueryAstHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-type': t.Optional(t.Literal('application/json')),
  }),
  GetQuerySuggestionsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetQuerySuggestionsNameParams: t.Object({ name: t.String() }),
  GetQuerySuggestionsNameHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostQueryAnalyzeHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'content-type': t.Optional(t.Literal('application/json')),
  }),
  PostQueryQuery: t.Object({ org: t.Optional(t.String()), orgID: t.Optional(t.String()) }),
  PostQueryHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
    'accept-encoding': t.Optional(
      t.UnionEnum(['gzip', 'identity'], {
        description:
          'The content coding.  Use `gzip` for compressed data or `identity` for unmodified, uncompressed data.',
        default: 'identity',
      }),
    ),
    'content-type': t.Optional(
      t.UnionEnum(['application/json', 'application/vnd.flux'], { default: undefined }),
    ),
  }),
  PostQueryResponse401: t.Object({
    code: t.ReadonlyOptional(
      t.Literal('unauthorized', {
        description: 'The HTTP status code description. Default is `unauthorized`.\n',
        readOnly: true,
      }),
    ),
    message: t.ReadonlyOptional(
      t.String({
        description: 'A human-readable message that may contain detail about the error.',
        readOnly: true,
      }),
    ),
  }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
