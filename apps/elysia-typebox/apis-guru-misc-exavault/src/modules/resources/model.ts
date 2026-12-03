import { t, type UnwrapSchema } from 'elysia'

export const ResourcesModel = {
  getResourceInfoQuery: t.Object({ resource: t.String(), include: t.Optional(t.String()) }),
  getResourceInfoHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addFolderHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addFolderBody: t.Object(
    {
      name: t.Optional(
        t.String({ description: 'Name of the folder to create. Required if **path** is not used' }),
      ),
      parentResource: t.Optional(
        t.String({
          description:
            'Resource identifier where to create a folder. Required if **path** is not used',
        }),
      ),
      path: t.Optional(
        t.String({ description: "Fully-qualified path to the new folder including folder's name" }),
      ),
    },
    { title: 'AddFolderRequestBody' },
  ),
  deleteResourcesHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  deleteResourcesBody: t.Object(
    { resources: t.Array(t.String(), { description: 'Resource identifiers of items to delete.' }) },
    { title: 'DeleteResourcesRequestBody' },
  ),
  compressFilesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  compressFilesBody: t.Object(
    {
      archiveName: t.Optional(
        t.String({
          description:
            'Name of the zip archive to create. If left blank, current date will be used.',
        }),
      ),
      parentResource: t.Optional(
        t.String({
          description: 'Resource identifier of the folder where zip archive should be created.',
        }),
      ),
      resources: t.Array(t.String(), {
        description: 'Resource identifiers for file(s)/folder(s) to include in new zip file',
      }),
    },
    { title: 'CompressFilesRequestBody' },
  ),
  copyResourcesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  copyResourcesBody: t.Object(
    {
      parentResource: t.String({
        description: 'Resource identifier for folder where items will be copied to.',
      }),
      resources: t.Array(t.String(), {
        description: 'Resource identifier(s) of items to be copied to a new location',
      }),
    },
    { title: 'CopyResourcesRequestBody' },
  ),
  downloadQuery: t.Object({
    'resources[]': t.Array(t.String()),
    downloadArchiveName: t.Optional(t.String()),
  }),
  downloadHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  extractFilesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  extractFilesBody: t.Object(
    {
      parentResource: t.String({
        description: 'Resource identifier for folder files should be extracted to.',
      }),
      resource: t.String({ description: 'Resource identifier of zip archive to be extracted.' }),
    },
    { title: 'ExtractFilesRequestBody' },
  ),
  listResourcesQuery: t.Object({
    resource: t.String(),
    sort: t.Optional(t.String({ example: 'name' })),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.String()),
    name: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  listResourcesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  listResourceContentsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  listResourceContentsQuery: t.Object({
    sort: t.Optional(t.String({ example: 'name' })),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.String()),
    include: t.Optional(t.String()),
  }),
  listResourceContentsHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  moveResourcesHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  moveResourcesBody: t.Object(
    {
      parentResource: t.String({
        example: '/copyhere',
        description: 'Resource identifier of folder to move files/folders to.',
      }),
      resources: t.Array(t.String(), {
        example: ['/testone.jpg', '/folder'],
        description: 'Array containing file/folder paths to move.',
      }),
    },
    { title: 'MoveResourcesRequestBody' },
  ),
  getPreviewImageQuery: t.Object({
    resource: t.String(),
    size: t.UnionEnum(['small', 'medium', 'large'], { default: undefined }),
    width: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    height: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  getPreviewImageHeaders: t.Object({
    'ev-api-key': t.String({ example: 'exampleaccount-zwSuWUZ8S38h33qPS8v0s' }),
    'ev-access-token': t.String({
      example: '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
    }),
  }),
  uploadFileQuery: t.Object({
    path: t.String(),
    fileSize: t.Integer({ maximum: 9007199254740991 }),
    resume: t.Optional(t.Boolean({ default: 'true' })),
    allowOverwrite: t.Optional(t.Boolean({ default: 'false' })),
  }),
  uploadFileHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
    offsetbytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  uploadFileBody: t.Form({ file: t.Optional(t.File()) }),
  getResourceInfoByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourceInfoByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  getResourceInfoByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  deleteResourceByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteResourceByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  updateResourceByIdParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateResourceByIdHeaders: t.Object({ 'ev-access-token': t.String(), 'ev-api-key': t.String() }),
  updateResourceByIdBody: t.Object(
    {
      name: t.Optional(
        t.String({
          example: 'my-renamed-file.txt',
          description: 'The new name for the resource (file or folder).',
        }),
      ),
    },
    { title: 'UpdateResourceByIdRequestBody' },
  ),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
