import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'BadRequestResponse' })

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const IdSchema = type('string')
  .describe('A unique identifier for an object.')
  .configure({ ref: 'Id' })

export type Id = typeof IdSchema.infer

export const ParentFolderIdSchema = type('string')
  .describe('The parent folder to create the new file within.')
  .configure({ ref: 'ParentFolderId' })

export type ParentFolderId = typeof ParentFolderIdSchema.infer

export const CopyFolderRequestSchema = type({
  'id?': IdSchema,
  'name?': type('string').describe('The name of the folder.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
}).configure({ ref: 'CopyFolderRequest' })

export type CopyFolderRequest = typeof CopyFolderRequestSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
}).configure({ ref: 'UnifiedId' })

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateDriveGroupResponse' })

export type CreateDriveGroupResponse = typeof CreateDriveGroupResponseSchema.infer

export const CreateDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateDriveResponse' })

export type CreateDriveResponse = typeof CreateDriveResponseSchema.infer

export const CreateFileRequestSchema = type({
  'description?': type('string').describe('Optional description of the file.'),
  'drive_id?': type('string').describe('ID of the drive to upload to.'),
  name: type('string').describe('The name of the file.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
}).configure({ ref: 'CreateFileRequest' })

export type CreateFileRequest = typeof CreateFileRequestSchema.infer

export const CreateFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateFileResponse' })

export type CreateFileResponse = typeof CreateFileResponseSchema.infer

export const CreateFolderRequestSchema = type({
  'description?': type('string').describe('Optional description of the folder.'),
  'drive_id?': type('string').describe('ID of the drive to create the folder in.'),
  'id?': IdSchema,
  name: type('string').describe('The name of the folder.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
}).configure({ ref: 'CreateFolderRequest' })

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateFolderResponse' })

export type CreateFolderResponse = typeof CreateFolderResponseSchema.infer

export const CreateSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateSharedLinkResponse' })

export type CreateSharedLinkResponse = typeof CreateSharedLinkResponseSchema.infer

export const FileSizeSchema = type('number.integer')
  .describe('The size of the file in bytes')
  .configure({ ref: 'FileSize' })

export type FileSize = typeof FileSizeSchema.infer

export const CreateUploadSessionRequestSchema = type({
  'drive_id?': type('string').describe('ID of the drive to upload to.'),
  name: type('string').describe('The name of the file.'),
  parent_folder_id: ParentFolderIdSchema,
  size: FileSizeSchema,
  '+': 'reject',
}).configure({ ref: 'CreateUploadSessionRequest' })

export type CreateUploadSessionRequest = typeof CreateUploadSessionRequestSchema.infer

export const CreateUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'CreateUploadSessionResponse' })

export type CreateUploadSessionResponse = typeof CreateUploadSessionResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe('The date and time when the object was created.')
  .configure({ ref: 'CreatedAt' })

export type CreatedAt = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null')
  .describe('The user who created the object.')
  .configure({ ref: 'CreatedBy' })

export type CreatedBy = typeof CreatedBySchema.infer

export const DeleteDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteDriveGroupResponse' })

export type DeleteDriveGroupResponse = typeof DeleteDriveGroupResponseSchema.infer

export const DeleteDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteDriveResponse' })

export type DeleteDriveResponse = typeof DeleteDriveResponseSchema.infer

export const DeleteFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteFileResponse' })

export type DeleteFileResponse = typeof DeleteFileResponseSchema.infer

export const DeleteFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteFolderResponse' })

export type DeleteFolderResponse = typeof DeleteFolderResponseSchema.infer

export const DeleteSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteSharedLinkResponse' })

export type DeleteSharedLinkResponse = typeof DeleteSharedLinkResponseSchema.infer

export const DeleteUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'DeleteUploadSessionResponse' })

export type DeleteUploadSessionResponse = typeof DeleteUploadSessionResponseSchema.infer

export const DescriptionSchema = type('string | null')
  .describe('A description of the object.')
  .configure({ ref: 'Description' })

export type Description = typeof DescriptionSchema.infer

export const DownstreamIdSchema = type('string | null')
  .describe('The third-party API ID of original entity')
  .configure({ ref: 'DownstreamId' })

export type DownstreamId = typeof DownstreamIdSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')
  .configure({ ref: 'UpdatedAt' })

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null')
  .describe('The user who last updated the object.')
  .configure({ ref: 'UpdatedBy' })

export type UpdatedBy = typeof UpdatedBySchema.infer

export const DriveSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': DescriptionSchema,
  id: IdSchema,
  name: type('string').describe('The name of the drive'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Drive' })

export type Drive = typeof DriveSchema.infer

export const DriveGroupSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': DescriptionSchema,
  'display_name?': type('string').describe('The display name of the drive group'),
  id: IdSchema,
  name: type('string').describe('The name of the drive group'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'DriveGroup' })

export type DriveGroup = typeof DriveGroupSchema.infer

export const DriveGroupsFilterSchema = type({
  'parent_group_id?': type('string').describe('ID of the drive group to filter on'),
  '+': 'reject',
}).configure({ ref: 'DriveGroupsFilter' })

export type DriveGroupsFilter = typeof DriveGroupsFilterSchema.infer

export const DrivesFilterSchema = type({
  'group_id?': type('string').describe('ID of the drive group to filter on'),
  '+': 'reject',
}).configure({ ref: 'DrivesFilter' })

export type DrivesFilter = typeof DrivesFilterSchema.infer

export const ExpiresAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'ExpiresAt' })

export type ExpiresAt = typeof ExpiresAtSchema.infer

export const FileStorageEventTypeSchema = type(
  "'*' | 'file-storage.file.created' | 'file-storage.file.updated' | 'file-storage.file.deleted'",
).configure({ ref: 'FileStorageEventType' })

export type FileStorageEventType = typeof FileStorageEventTypeSchema.infer

export const FileTypeSchema = type("'file' | 'folder' | 'url'")
  .describe('The type of resource. Could be file, folder or url')
  .configure({ ref: 'FileType' })

export type FileType = typeof FileTypeSchema.infer

export const FilesFilterSchema = type({
  'drive_id?': type('string').describe('ID of the drive to filter on'),
  'folder_id?': type('string').describe(
    'ID of the folder to filter on. The root folder has an alias "root"',
  ),
  'shared?': type('boolean').describe('Only return files and folders that are shared'),
  '+': 'reject',
}).configure({ ref: 'FilesFilter' })

export type FilesFilter = typeof FilesFilterSchema.infer

export const FilesSearchSchema = type({
  'drive_id?': type('string').describe('ID of the drive to filter on'),
  query: type('string').describe('The query to search for. May match across multiple fields.'),
  '+': 'reject',
}).configure({ ref: 'FilesSearch' })

export type FilesSearch = typeof FilesSearchSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'")
  .describe('The direction in which to sort the results')
  .configure({ ref: 'SortDirection' })

export type SortDirection = typeof SortDirectionSchema.infer

export const FilesSortSchema = type({
  'by?': type("'updated_at' | 'name'").describe('The field on which to sort the Files'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
}).configure({ ref: 'FilesSort' })

export type FilesSort = typeof FilesSortSchema.infer

export const OwnerSchema = type({
  'email?': type('string').describe('Email of the owner'),
  'id?': type('string').describe('ID of the owner'),
  'name?': type('string').describe('Name of the owner'),
}).configure({ ref: 'Owner' })

export type Owner = typeof OwnerSchema.infer

export const LinkedFolderSchema = type({
  id: IdSchema,
  'name?': type('string').describe('The name of the folder'),
}).configure({ ref: 'LinkedFolder' })

export type LinkedFolder = typeof LinkedFolderSchema.infer

export const FolderSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string').describe('Optional description of the folder'),
  'id?': IdSchema,
  name: type('string').describe('The name of the folder'),
  'owner?': OwnerSchema,
  parent_folders: type(LinkedFolderSchema)
    .array()
    .describe('The parent folders of the file, starting from the root'),
  'parent_folders_complete?': type('boolean').describe(
    'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
  ),
  'path?': type('string').describe('The full path of the folder (includes the folder name)'),
  'size?': type('number.integer').describe('The size of the folder in bytes'),
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const GetDriveGroupResponseSchema = type({
  data: DriveGroupSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetDriveGroupResponse' })

export type GetDriveGroupResponse = typeof GetDriveGroupResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
})
  .describe('Links to navigate to previous or next pages through the API')
  .configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
})
  .describe('Response metadata')
  .configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const GetDriveGroupsResponseSchema = type({
  data: type(DriveGroupSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetDriveGroupsResponse' })

export type GetDriveGroupsResponse = typeof GetDriveGroupsResponseSchema.infer

export const GetDriveResponseSchema = type({
  data: DriveSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetDriveResponse' })

export type GetDriveResponse = typeof GetDriveResponseSchema.infer

export const GetDrivesResponseSchema = type({
  data: type(DriveSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetDrivesResponse' })

export type GetDrivesResponse = typeof GetDrivesResponseSchema.infer

export const UnifiedFileSchema = type({
  'created_at?': CreatedAtSchema,
  'created_by?': CreatedBySchema,
  'description?': type('string').describe('Optional description of the file'),
  'downloadable?': type('boolean').describe('Whether the current user can download this file'),
  'downstream_id?': DownstreamIdSchema,
  id: IdSchema,
  'mime_type?': type('string').describe('The MIME type of the file.'),
  name: type('string').describe('The name of the file'),
  'owner?': OwnerSchema,
  'parent_folders?': type(LinkedFolderSchema)
    .array()
    .describe('The parent folders of the file, starting from the root'),
  'parent_folders_complete?': type('boolean').describe(
    'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
  ),
  'path?': type('string').describe('The full path of the file or folder (includes the file name)'),
  'size?': FileSizeSchema,
  type: FileTypeSchema,
  'updated_at?': UpdatedAtSchema,
  'updated_by?': UpdatedBySchema,
  '+': 'reject',
}).configure({ ref: 'UnifiedFile' })

export type UnifiedFile = typeof UnifiedFileSchema.infer

export const GetFileResponseSchema = type({
  data: UnifiedFileSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetFileResponse' })

export type GetFileResponse = typeof GetFileResponseSchema.infer

export const GetFilesResponseSchema = type({
  data: type(UnifiedFileSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetFilesResponse' })

export type GetFilesResponse = typeof GetFilesResponseSchema.infer

export const GetFolderResponseSchema = type({
  data: FolderSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetFolderResponse' })

export type GetFolderResponse = typeof GetFolderResponseSchema.infer

export const GetFoldersResponseSchema = type({
  data: type(FolderSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetFoldersResponse' })

export type GetFoldersResponse = typeof GetFoldersResponseSchema.infer

export const SharedLinkTargetSchema = type({
  id: IdSchema,
  'name?': type('string').describe('The name of the file'),
  'type?': FileTypeSchema,
  '+': 'reject',
}).configure({ ref: 'SharedLinkTarget' })

export type SharedLinkTarget = typeof SharedLinkTargetSchema.infer

export const SharedLinkSchema = type({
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
  '+': 'reject',
}).configure({ ref: 'SharedLink' })

export type SharedLink = typeof SharedLinkSchema.infer

export const GetSharedLinkResponseSchema = type({
  data: SharedLinkSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetSharedLinkResponse' })

export type GetSharedLinkResponse = typeof GetSharedLinkResponseSchema.infer

export const GetSharedLinksResponseSchema = type({
  data: type(SharedLinkSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetSharedLinksResponse' })

export type GetSharedLinksResponse = typeof GetSharedLinksResponseSchema.infer

export const UploadSessionSchema = type({
  'expires_at?': ExpiresAtSchema,
  'id?': IdSchema,
  'parallel_upload_supported?': type('boolean').describe(
    'Indicates if parts of the file can uploaded in parallel.',
  ),
  'part_size?': type('number').describe(
    'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
  ),
  'success?': type('boolean').describe(
    'Indicates if the upload session was completed successfully.',
  ),
  'uploaded_byte_range?': type('string').describe(
    'The range of bytes that was successfully uploaded.',
  ),
  '+': 'reject',
}).configure({ ref: 'UploadSession' })

export type UploadSession = typeof UploadSessionSchema.infer

export const GetUploadSessionResponseSchema = type({
  data: UploadSessionSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'GetUploadSessionResponse' })

export type GetUploadSessionResponse = typeof GetUploadSessionResponseSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'NotFoundResponse' })

export type NotFoundResponse = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'NotImplementedResponse' })

export type NotImplementedResponse = typeof NotImplementedResponseSchema.infer

export const PassThroughQuerySchema = type({
  'example_downstream_property?': type('string').describe(
    'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
  ),
  '+': 'delete',
}).configure({ ref: 'PassThroughQuery' })

export type PassThroughQuery = typeof PassThroughQuerySchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'PaymentRequiredResponse' })

export type PaymentRequiredResponse = typeof PaymentRequiredResponseSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'TooManyRequestsResponse' })

export type TooManyRequestsResponse = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnauthorizedResponse' })

export type UnauthorizedResponse = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnexpectedErrorResponse' })

export type UnexpectedErrorResponse = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
}).configure({ ref: 'UnprocessableResponse' })

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateDriveGroupResponse' })

export type UpdateDriveGroupResponse = typeof UpdateDriveGroupResponseSchema.infer

export const UpdateDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateDriveResponse' })

export type UpdateDriveResponse = typeof UpdateDriveResponseSchema.infer

export const UpdateFileRequestSchema = type({
  'description?': type('string').describe('Optional description of the file.'),
  'name?': type('string').describe('The name of the file.'),
  'parent_folder_id?': ParentFolderIdSchema,
  '+': 'reject',
}).configure({ ref: 'UpdateFileRequest' })

export type UpdateFileRequest = typeof UpdateFileRequestSchema.infer

export const UpdateFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateFileResponse' })

export type UpdateFileResponse = typeof UpdateFileResponseSchema.infer

export const UpdateFolderRequestSchema = type({
  'description?': type('string').describe('Optional description of the folder.'),
  'id?': IdSchema,
  'name?': type('string').describe('The name of the folder.'),
  'parent_folder_id?': ParentFolderIdSchema,
  '+': 'reject',
}).configure({ ref: 'UpdateFolderRequest' })

export type UpdateFolderRequest = typeof UpdateFolderRequestSchema.infer

export const UpdateFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateFolderResponse' })

export type UpdateFolderResponse = typeof UpdateFolderResponseSchema.infer

export const UpdateSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateSharedLinkResponse' })

export type UpdateSharedLinkResponse = typeof UpdateSharedLinkResponseSchema.infer

export const UpdateUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
}).configure({ ref: 'UpdateUploadSessionResponse' })

export type UpdateUploadSessionResponse = typeof UpdateUploadSessionResponseSchema.infer

export const WebhookEventSchema = type(
  type({
    'entity_id?': type('string').describe(
      "The service provider's ID of the entity that triggered this event",
    ),
    'entity_type?': type('string').describe('The type entity that triggered this event'),
    'entity_url?': type('string').describe('The url to retrieve entity detail.'),
    'event_id?': type('string').describe('Unique reference to this request event'),
    'execution_attempt?': type('number').describe(
      'The current count this request event has been attempted',
    ),
    'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
    'service_id?': type('string').describe('Service provider identifier'),
  }),
)
  .and(type({ 'event_type?': FileStorageEventTypeSchema }))
  .configure({ ref: 'WebhookEvent' })

export type WebhookEvent = typeof WebhookEventSchema.infer

export const ApplicationIdParamsSchema = resolver(type('string'))
export const ConsumerIdParamsSchema = resolver(type('string'))
export const CursorParamsSchema = resolver(type('string | null'))
export const DigestParamsSchema = resolver(type('string'))
export const DigestPartParamsSchema = resolver(type('string'))
export const DriveGroupsFilterParamsSchema = resolver(DriveGroupsFilterSchema)
export const DrivesFilterParamsSchema = resolver(DrivesFilterSchema)
export const FieldsParamsSchema = resolver(type('string | null'))
export const FilesFilterParamsSchema = resolver(FilesFilterSchema)
export const FilesSortParamsSchema = resolver(FilesSortSchema)
export const IdParamsSchema = resolver(type('string'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 200'),
)
export const PartNumberParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .to('number >= 0 & number <= 10000'),
)
export const PassThroughParamsSchema = resolver(PassThroughQuerySchema)
export const RawParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ServiceIdParamsSchema = resolver(type('string'))

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
  description: 'Bad Request',
}
export const CreateDriveGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateDriveGroupResponseSchema) } },
  description: 'DriveGroups',
}
export const CreateDriveResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateDriveResponseSchema) } },
  description: 'Drives',
}
export const CreateFileResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateFileResponseSchema) } },
  description: 'Files',
}
export const CreateFolderResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateFolderResponseSchema) } },
  description: 'Folders',
}
export const CreateSharedLinkResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateSharedLinkResponseSchema) } },
  description: 'Shared Links',
}
export const CreateUploadSessionResponseResponse = {
  content: { 'application/json': { schema: resolver(CreateUploadSessionResponseSchema) } },
  description: 'UploadSessions',
}
export const DeleteDriveGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteDriveGroupResponseSchema) } },
  description: 'DriveGroups',
}
export const DeleteDriveResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteDriveResponseSchema) } },
  description: 'Drives',
}
export const DeleteFileResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteFileResponseSchema) } },
  description: 'Files',
}
export const DeleteFolderResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteFolderResponseSchema) } },
  description: 'Folders',
}
export const DeleteSharedLinkResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteSharedLinkResponseSchema) } },
  description: 'Shared Links',
}
export const DeleteUploadSessionResponseResponse = {
  content: { 'application/json': { schema: resolver(DeleteUploadSessionResponseSchema) } },
  description: 'UploadSessions',
}
export const GetDriveGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(GetDriveGroupResponseSchema) } },
  description: 'DriveGroups',
}
export const GetDriveGroupsResponseResponse = {
  content: { 'application/json': { schema: resolver(GetDriveGroupsResponseSchema) } },
  description: 'DriveGroups',
}
export const GetDriveResponseResponse = {
  content: { 'application/json': { schema: resolver(GetDriveResponseSchema) } },
  description: 'Drives',
}
export const GetDrivesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetDrivesResponseSchema) } },
  description: 'Drives',
}
export const GetFileDownloadResponseResponse = {
  content: { '*/*': { schema: resolver(type('File')) } },
  description: 'File Download',
}
export const GetFileResponseResponse = {
  content: { 'application/json': { schema: resolver(GetFileResponseSchema) } },
  description: 'File',
}
export const GetFilesResponseResponse = {
  content: { 'application/json': { schema: resolver(GetFilesResponseSchema) } },
  description: 'Files',
}
export const GetFolderResponseResponse = {
  content: { 'application/json': { schema: resolver(GetFolderResponseSchema) } },
  description: 'Folders',
}
export const GetFoldersResponseResponse = {
  content: { 'application/json': { schema: resolver(GetFoldersResponseSchema) } },
  description: 'Folders',
}
export const GetSharedLinkResponseResponse = {
  content: { 'application/json': { schema: resolver(GetSharedLinkResponseSchema) } },
  description: 'Shared Link',
}
export const GetSharedLinksResponseResponse = {
  content: { 'application/json': { schema: resolver(GetSharedLinksResponseSchema) } },
  description: 'Shared Links',
}
export const GetUploadSessionResponseResponse = {
  content: { 'application/json': { schema: resolver(GetUploadSessionResponseSchema) } },
  description: 'UploadSessions',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: resolver(NotImplementedResponseSchema) } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: resolver(PaymentRequiredResponseSchema) } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: resolver(TooManyRequestsResponseSchema) } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(UnexpectedErrorResponseSchema) } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: resolver(UnprocessableResponseSchema) } },
  description: 'Unprocessable',
}
export const UpdateDriveGroupResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateDriveGroupResponseSchema) } },
  description: 'DriveGroups',
}
export const UpdateDriveResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateDriveResponseSchema) } },
  description: 'Drives',
}
export const UpdateFileResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateFileResponseSchema) } },
  description: 'Files',
}
export const UpdateFolderResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateFolderResponseSchema) } },
  description: 'Folders',
}
export const UpdateSharedLinkResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateSharedLinkResponseSchema) } },
  description: 'Shared Links',
}
export const UpdateUploadSessionResponseResponse = {
  content: { 'application/json': { schema: resolver(UpdateUploadSessionResponseSchema) } },
  description: 'UploadSessions',
}
