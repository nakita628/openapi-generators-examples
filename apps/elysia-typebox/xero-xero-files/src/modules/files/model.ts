import { t, type UnwrapSchema } from 'elysia'
import { AssociationSchema } from '../../components/schemas'

export const FilesModel = {
  getFilesQuery: t.Object({
    pagesize: t.Optional(t.Integer({ maximum: 100, example: 50 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 2 })),
    sort: t.Optional(
      t.UnionEnum(['Name', 'Size', 'CreatedDateUTC'], {
        example: 'CreatedDateUTC',
        default: undefined,
      }),
    ),
    direction: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  getFilesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  uploadFileHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  uploadFileBody: t.Form({
    body: t.String({ format: 'byte' }),
    name: t.String({ description: 'exact name of the file you are uploading' }),
    filename: t.String(),
    mimeType: t.Optional(t.String()),
  }),
  getFileParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getFileHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateFileParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updateFileHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteFileParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  deleteFileHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  uploadFileToFolderParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  uploadFileToFolderHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  uploadFileToFolderBody: t.Form({
    body: t.String({ format: 'byte' }),
    name: t.String({ description: 'exact name of the file you are uploading' }),
    filename: t.String(),
    mimeType: t.Optional(t.String()),
  }),
  getFileContentParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getFileContentHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFileAssociationsParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getFileAssociationsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFileAssociationsResponse200: t.Array(AssociationSchema),
  createFileAssociationParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createFileAssociationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteFileAssociationParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    ObjectId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  deleteFileAssociationHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
