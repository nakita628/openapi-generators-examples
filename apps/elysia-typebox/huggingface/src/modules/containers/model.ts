import { t, type UnwrapSchema } from 'elysia'

export const ContainersModel = {
  getContainersByNamespaceByRepoResolveByPathParams: t.Object({
    namespace: t.String(),
    repo: t.String(),
    path: t.String({ description: 'Wildcard path parameter' }),
  }),
  getContainersByNamespaceByRepoResolveByPathQuery: t.Object({
    noContentDisposition: t.Optional(t.String()),
    download: t.Optional(t.String()),
  }),
  getContainersByNamespaceByRepoResolveByPathHeaders: t.Object({
    accept: t.Optional(
      t.Literal('application/vnd.xet-fileinfo+json', {
        description: 'Returns json information about the XET file info',
      }),
    ),
  }),
  getContainersByNamespaceByRepoResolveByPathResponse200: t.Object(
    {
      hash: t.String({ description: 'The XET hash of the file' }),
      refreshUrl: t.String({ description: 'The XET auth URL for the file' }),
      reconstructionUrl: t.String({ description: 'The XET reconstruction URL for the file' }),
      etag: t.String({ description: 'The ETag of the file' }),
      size: t.Number({ description: 'The size of the file' }),
      contentType: t.Optional(t.String({ description: 'The content type of the file' })),
      uploadedAt: t.String({
        description: 'ISO 8601 timestamp of when the file was added to the bucket',
      }),
      mtime: t.Optional(
        t.String({
          description: 'ISO 8601 original file modification time, when set by the uploader',
        }),
      ),
      mtimeNanos: t.Optional(
        t.Number({ description: 'Sub-millisecond remainder of mtime, in nanoseconds (0–999_999)' }),
      ),
      mode: t.Optional(
        t.Number({ description: 'POSIX st_mode of the file, when set by the uploader' }),
      ),
    },
    { additionalProperties: false },
  ),
  getContainersByNamespaceByRepoResolveByPathResponse302: t.Unknown(),
  getContainersByNamespaceByRepoResolveByPathResponse400: t.Object(
    { error: t.String() },
    { additionalProperties: false },
  ),
  getContainersByNamespaceByRepoResolveByPathResponse404: t.Object(
    { error: t.String() },
    { additionalProperties: false },
  ),
} as const

export type ContainersModel = {
  [k in keyof typeof ContainersModel]: UnwrapSchema<(typeof ContainersModel)[k]>
}
