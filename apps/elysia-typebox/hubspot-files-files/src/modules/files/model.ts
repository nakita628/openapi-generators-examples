import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  postFiles202609FilesBody: t.Form(
    {
      charsetHunch: t.Optional(t.String({ example: null })),
      file: t.Optional(t.File({ example: null })),
      fileName: t.Optional(t.String({ example: null })),
      folderId: t.Optional(t.String({ example: null })),
      folderPath: t.Optional(t.String({ example: null })),
      options: t.Optional(t.String({ example: null })),
    },
    { example: null },
  ),
  getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusParams: t.Object({
    taskId: t.String({ example: null }),
  }),
  getFiles202609FilesSearchQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    allowsAnonymousAccess: t.Optional(t.Boolean({ example: null })),
    before: t.Optional(t.String({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdAtGte: t.Optional(t.Date({ example: null })),
    createdAtLte: t.Optional(t.Date({ example: null })),
    encoding: t.Optional(t.String({ example: null })),
    expiresAt: t.Optional(t.Date({ example: null })),
    expiresAtGte: t.Optional(t.Date({ example: null })),
    expiresAtLte: t.Optional(t.Date({ example: null })),
    extension: t.Optional(t.String({ example: null })),
    fileMd5: t.Optional(t.String({ example: null })),
    height: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    heightGte: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    heightLte: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    idGte: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    idLte: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
      }),
    ),
    isUsableInContent: t.Optional(t.Boolean({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    name: t.Optional(t.String({ example: null })),
    parentFolderIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
      }),
    ),
    path: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    sizeGte: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    sizeLte: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    type: t.Optional(t.String({ example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedAtGte: t.Optional(t.Date({ example: null })),
    updatedAtLte: t.Optional(t.Date({ example: null })),
    url: t.Optional(t.String({ example: null })),
    width: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    widthGte: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    widthLte: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
  }),
  getFiles202609FilesStatPathParams: t.Object({ path: t.String({ pattern: '.+', example: null }) }),
  getFiles202609FilesStatPathQuery: t.Object({
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  getFiles202609FilesFileIdParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  getFiles202609FilesFileIdQuery: t.Object({
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  putFiles202609FilesFileIdParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  putFiles202609FilesFileIdBody: t.Form(
    {
      charsetHunch: t.Optional(t.String({ example: null })),
      file: t.Optional(t.File({ example: null })),
      options: t.Optional(t.String({ example: null })),
    },
    { example: null },
  ),
  deleteFiles202609FilesFileIdParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  patchFiles202609FilesFileIdParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  getFiles202609FilesFileIdDownloadParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  deleteFiles202609FilesFileIdGdprDeleteParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  getFiles202609FilesFileIdSignedUrlParams: t.Object({
    fileId: t.String({ pattern: '\\d+', example: null }),
  }),
  getFiles202609FilesFileIdSignedUrlQuery: t.Object({
    expirationSeconds: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    size: t.Optional(
      t.UnionEnum(['icon', 'medium', 'preview', 'thumb'], { example: null, default: undefined }),
    ),
    upscale: t.Optional(t.Boolean({ example: null })),
  }),
  getFiles202609FoldersSearchQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    before: t.Optional(t.String({ example: null })),
    createdAt: t.Optional(t.Date({ example: null })),
    createdAtGte: t.Optional(t.Date({ example: null })),
    createdAtLte: t.Optional(t.Date({ example: null })),
    idGte: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    idLte: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
      }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    name: t.Optional(t.String({ example: null })),
    parentFolderIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
        example: null,
      }),
    ),
    path: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    updatedAt: t.Optional(t.Date({ example: null })),
    updatedAtGte: t.Optional(t.Date({ example: null })),
    updatedAtLte: t.Optional(t.Date({ example: null })),
  }),
  getFiles202609FoldersFolderIdParams: t.Object({
    folderPath: t.String({ pattern: '\\d+', example: null }),
  }),
  getFiles202609FoldersFolderIdQuery: t.Object({
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  deleteFiles202609FoldersFolderIdParams: t.Object({
    folderPath: t.String({ pattern: '\\d+', example: null }),
  }),
  patchFiles202609FoldersFolderIdParams: t.Object({
    folderPath: t.String({ pattern: '\\d+', example: null }),
  }),
  getFiles202609FoldersFolderPathParams: t.Object({
    folderPath: t.String({ pattern: '.+', example: null }),
  }),
  getFiles202609FoldersFolderPathQuery: t.Object({
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  deleteFiles202609FoldersFolderPathParams: t.Object({
    folderPath: t.String({ pattern: '.+', example: null }),
  }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
