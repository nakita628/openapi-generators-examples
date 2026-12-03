import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  getFilesQuery: t.Object({
    query: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    pageNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postFilesQuery: t.Object({ isPrivate: t.Optional(t.Boolean()), hash: t.Optional(t.String()) }),
  postFilesBody: t.Form({ file: t.File({ description: 'The file to be uploaded' }) }),
  getFilesByIdOrUrlQuery: t.Object({ fileIdOrUrl: t.String() }),
  getFilesDownloadQuery: t.Object({
    fileId: t.String(),
    validSeconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  postFilesUrlQuery: t.Object({ url: t.String(), isPrivate: t.Optional(t.Boolean()) }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
