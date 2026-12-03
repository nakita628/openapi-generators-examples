import { t, type UnwrapSchema } from 'elysia'

export const DatasetsModel = {
  getDatasetsByNamespaceByRepoResolveByRevByPathParams: t.Object({
    namespace: t.String(),
    repo: t.String(),
    rev: t.String(),
    path: t.String({ description: 'Wildcard path parameter' }),
  }),
  getDatasetsByNamespaceByRepoResolveByRevByPathHeaders: t.Object({
    range: t.Optional(t.String({ description: 'The range in bytes of the file to download' })),
    accept: t.Optional(
      t.Literal('application/vnd.xet-fileinfo+json', {
        description: 'Returns json information about the XET file info - if the file is a xet file',
      }),
    ),
  }),
  getDatasetsByNamespaceByRepoResolveByRevByPathResponse200: t.Object(
    {
      hash: t.String({ description: 'The XET hash of the file' }),
      refreshUrl: t.String({ description: 'The XET auth URL for the file' }),
      reconstructionUrl: t.String({ description: 'The XET reconstruction URL for the file' }),
      etag: t.String({ description: 'The ETag of the file' }),
      size: t.Number({ description: 'The size of the file' }),
    },
    { additionalProperties: false },
  ),
  getDatasetsByNamespaceByRepoResolveByRevByPathResponse302: t.Unknown(),
  getDatasetsByNamespaceByRepoResolveByRevByPathResponse304: t.Unknown(),
  getDatasetsByNamespaceByRepoResolveByRevByPathResponse307: t.Unknown(),
  postDatasetsByNamespaceByRepoAskAccessParams: t.Object({
    namespace: t.String(),
    repo: t.String(),
  }),
  postDatasetsByNamespaceByRepoAskAccessBody: t.Record(t.String(), t.Unknown()),
  postDatasetsByNamespaceByRepoAskAccessResponse303: t.Unknown(),
  getDatasetsByNamespaceByRepoUserAccessReportParams: t.Object({
    namespace: t.String(),
    repo: t.String(),
  }),
  getDatasetsByNamespaceByRepoUserAccessReportResponse200: t.String(),
} as const

export type DatasetsModel = {
  [k in keyof typeof DatasetsModel]: UnwrapSchema<(typeof DatasetsModel)[k]>
}
