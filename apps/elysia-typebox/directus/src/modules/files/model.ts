import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, FilesSchema, FoldersSchema, MetadataSchema } from '../../components/schemas'

export const FilesModel = {
  getFilesQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getFilesResponse200: t.Object({
    data: t.Optional(t.Array(FilesSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getFilesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createFileBody: t.Object({ data: t.Optional(t.String()) }),
  createFileResponse200: t.Object({ data: t.Optional(FilesSchema) }),
  createFileResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFilesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFilesQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateFilesBody: t.Object({
    data: t.Optional(t.Object({ data: t.Optional(t.String()) })),
    keys: t.Optional(t.Array(t.String())),
  }),
  updateFilesResponse200: t.Object({ data: t.Optional(t.Array(FilesSchema)) }),
  updateFilesResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getFileParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  getFileQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getFileResponse200: t.Object({ data: t.Optional(FilesSchema) }),
  getFileResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteFileParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  deleteFileResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateFileParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  updateFileQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateFileBody: t.Object({
    title: t.Optional(
      t.String({
        example: 'User Avatar',
        description:
          'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
      }),
    ),
    filename_download: t.Optional(
      t.String({ description: 'Preferred filename when file is downloaded.' }),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'Description for the file.' }), t.Null()]),
    ),
    folder: t.Optional(
      t.Union([
        t.Union([t.String(), FoldersSchema], {
          example: null,
          description: 'Virtual folder where this file resides in.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'Tags for the file. Is automatically populated based on Exif data for images.',
        }),
        t.Null(),
      ]),
    ),
  }),
  updateFileResponse200: t.Object({ data: t.Optional(FilesSchema) }),
  updateFileResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
