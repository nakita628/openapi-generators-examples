import { t, type UnwrapSchema } from 'elysia'

export const ResolveModel = {
  getByNamespaceByRepoResolveByRevByPathParams: t.Object({
    namespace: t.String(),
    repo: t.String(),
    rev: t.String(),
    path: t.String({ description: 'Wildcard path parameter' }),
  }),
  getByNamespaceByRepoResolveByRevByPathHeaders: t.Object({
    range: t.Optional(t.String({ description: 'The range in bytes of the file to download' })),
    accept: t.Optional(
      t.Literal('application/vnd.xet-fileinfo+json', {
        description: 'Returns json information about the XET file info - if the file is a xet file',
      }),
    ),
  }),
  getByNamespaceByRepoResolveByRevByPathResponse200: t.Object(
    {
      hash: t.String({ description: 'The XET hash of the file' }),
      refreshUrl: t.String({ description: 'The XET auth URL for the file' }),
      reconstructionUrl: t.String({ description: 'The XET reconstruction URL for the file' }),
      etag: t.String({ description: 'The ETag of the file' }),
      size: t.Number({ description: 'The size of the file' }),
    },
    { additionalProperties: false },
  ),
  getByNamespaceByRepoResolveByRevByPathResponse302: t.Unknown(),
  getByNamespaceByRepoResolveByRevByPathResponse304: t.Unknown(),
  getByNamespaceByRepoResolveByRevByPathResponse307: t.Unknown(),
} as const

export type ResolveModel = {
  [k in keyof typeof ResolveModel]: UnwrapSchema<(typeof ResolveModel)[k]>
}
