import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateDriveGroupResponseSchema,
  CreateDriveResponseSchema,
  CreateFileResponseSchema,
  CreateFolderResponseSchema,
  CreateSharedLinkResponseSchema,
  CreateUploadSessionResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  DeleteDriveGroupResponseSchema,
  DeleteDriveResponseSchema,
  DeleteFileResponseSchema,
  DeleteFolderResponseSchema,
  DeleteSharedLinkResponseSchema,
  DeleteUploadSessionResponseSchema,
  DescriptionSchema,
  DriveGroupsFilterSchema,
  DrivesFilterSchema,
  ExpiresAtSchema,
  FileSizeSchema,
  FilesFilterSchema,
  FilesSortSchema,
  GetDriveGroupResponseSchema,
  GetDriveGroupsResponseSchema,
  GetDriveResponseSchema,
  GetDrivesResponseSchema,
  GetFileResponseSchema,
  GetFilesResponseSchema,
  GetFolderResponseSchema,
  GetSharedLinkResponseSchema,
  GetSharedLinksResponseSchema,
  GetUploadSessionResponseSchema,
  IdSchema,
  ParentFolderIdSchema,
  PassThroughQuerySchema,
  SharedLinkTargetSchema,
  UpdateDriveGroupResponseSchema,
  UpdateDriveResponseSchema,
  UpdateFileResponseSchema,
  UpdateFolderResponseSchema,
  UpdateSharedLinkResponseSchema,
  UpdateUploadSessionResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
} from '../components'

const t = initTRPC.create()

export const fileStorageRouter = t.router({
  getFileStorageDriveGroups: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': DriveGroupsFilterSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetDriveGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDriveGroups: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': DescriptionSchema,
        'display_name?': type('string').describe('The display name of the drive group'),
        id: IdSchema,
        name: type('string').describe('The name of the drive group'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDriveGroupsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetDriveGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDriveGroupsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDriveGroupsId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': DescriptionSchema,
        'display_name?': type('string').describe('The display name of the drive group'),
        name: type('string').describe('The name of the drive group'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateDriveGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrives: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': DrivesFilterSchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetDrivesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageDrives: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': DescriptionSchema,
        id: IdSchema,
        name: type('string').describe('The name of the drive'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(CreateDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageDrivesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetDriveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageDrivesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageDrivesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': DescriptionSchema,
        name: type('string').describe('The name of the drive'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateDriveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFiles: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'filter?': FilesFilterSchema,
        'sort?': FilesSortSchema,
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
      }),
    )
    .output(GetFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFiles: t.procedure
    .input(type({ 'raw?': 'boolean' }))
    .output(CreateFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFilesSearch: t.procedure
    .input(
      type({
        'pass_through?': PassThroughQuerySchema,
        'fields?': 'string | null',
        'drive_id?': type('string').describe('ID of the drive to filter on'),
        query: type('string').describe(
          'The query to search for. May match across multiple fields.',
        ),
      }),
    )
    .output(GetFilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFilesId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFilesId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'description?': type('string').describe('Optional description of the file.'),
        'name?': type('string').describe('The name of the file.'),
        'parent_folder_id?': ParentFolderIdSchema,
      }),
    )
    .output(UpdateFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFilesIdDownload: t.procedure
    .input(type({ id: 'string', 'fields?': 'string | null' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFolders: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'fields?': 'string | null',
        'description?': type('string').describe('Optional description of the folder.'),
        'drive_id?': type('string').describe('ID of the drive to create the folder in.'),
        'id?': IdSchema,
        name: type('string').describe('The name of the folder.'),
        parent_folder_id: ParentFolderIdSchema,
      }),
    )
    .output(CreateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageFoldersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageFoldersId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageFoldersId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'description?': type('string').describe('Optional description of the folder.'),
        'name?': type('string').describe('The name of the folder.'),
        'parent_folder_id?': ParentFolderIdSchema,
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageFoldersIdCopy: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'fields?': 'string | null',
        'name?': type('string').describe('The name of the folder.'),
        parent_folder_id: ParentFolderIdSchema,
      }),
    )
    .output(UpdateFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinks: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'cursor?': 'string | null',
        'limit?': 'number.integer >= 1 & number.integer <= 200',
        'fields?': 'string | null',
      }),
    )
    .output(GetSharedLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageSharedLinks: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'download_url?': type('string').describe('The URL that can be used to download the file.'),
        'expires_at?': ExpiresAtSchema,
        'password?': type('string | null').describe('Optional password for the shared link.'),
        'password_protected?': type('boolean').describe(
          'Indicated if the shared link is password protected.',
        ),
        'scope?': type("'public' | 'company'").describe('The scope of the shared link.'),
        'target?': SharedLinkTargetSchema,
        target_id: type('string').describe('The ID of the file or folder to link.'),
        'updated_at?': UpdatedAtSchema,
        'url?': type('string').describe('The URL that can be used to view the file.'),
      }),
    )
    .output(CreateSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageSharedLinksId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetSharedLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageSharedLinksId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFileStorageSharedLinksId: t.procedure
    .input(
      type({
        id: 'string',
        'raw?': 'boolean',
        'created_at?': CreatedAtSchema,
        'download_url?': type('string').describe('The URL that can be used to download the file.'),
        'expires_at?': ExpiresAtSchema,
        'password?': type('string | null').describe('Optional password for the shared link.'),
        'password_protected?': type('boolean').describe(
          'Indicated if the shared link is password protected.',
        ),
        'scope?': type("'public' | 'company'").describe('The scope of the shared link.'),
        'target?': SharedLinkTargetSchema,
        target_id: type('string').describe('The ID of the file or folder to link.'),
        'updated_at?': UpdatedAtSchema,
        'url?': type('string').describe('The URL that can be used to view the file.'),
      }),
    )
    .output(UpdateSharedLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessions: t.procedure
    .input(
      type({
        'raw?': 'boolean',
        'drive_id?': type('string').describe('ID of the drive to upload to.'),
        name: type('string').describe('The name of the file.'),
        parent_folder_id: ParentFolderIdSchema,
        size: FileSizeSchema,
      }),
    )
    .output(CreateUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileStorageUploadSessionsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean', 'fields?': 'string | null' }))
    .output(GetUploadSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFileStorageUploadSessionsId: t.procedure
    .input(type({ id: 'string', part_number: 'number >= 0 & number <= 10000', 'raw?': 'boolean' }))
    .output(UpdateUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFileStorageUploadSessionsId: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(DeleteUploadSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFileStorageUploadSessionsIdFinish: t.procedure
    .input(type({ id: 'string', 'raw?': 'boolean' }))
    .output(GetFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
