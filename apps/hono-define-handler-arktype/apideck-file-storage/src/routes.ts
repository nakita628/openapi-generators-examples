import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
})

export type BadRequestResponse = typeof BadRequestResponseSchema.infer

export const IdSchema = type('string').describe('A unique identifier for an object.')

export type Id = typeof IdSchema.infer

export const ParentFolderIdSchema = type('string').describe(
  'The parent folder to create the new file within.',
)

export type ParentFolderId = typeof ParentFolderIdSchema.infer

export const CopyFolderRequestSchema = type({
  'id?': IdSchema,
  'name?': type('string').describe('The name of the folder.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
})

export type CopyFolderRequest = typeof CopyFolderRequestSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedId = typeof UnifiedIdSchema.infer

export const CreateDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateDriveGroupResponse = typeof CreateDriveGroupResponseSchema.infer

export const CreateDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateDriveResponse = typeof CreateDriveResponseSchema.infer

export const CreateFileRequestSchema = type({
  'description?': type('string').describe('Optional description of the file.'),
  'drive_id?': type('string').describe('ID of the drive to upload to.'),
  name: type('string').describe('The name of the file.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
})

export type CreateFileRequest = typeof CreateFileRequestSchema.infer

export const CreateFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateFileResponse = typeof CreateFileResponseSchema.infer

export const CreateFolderRequestSchema = type({
  'description?': type('string').describe('Optional description of the folder.'),
  'drive_id?': type('string').describe('ID of the drive to create the folder in.'),
  'id?': IdSchema,
  name: type('string').describe('The name of the folder.'),
  parent_folder_id: ParentFolderIdSchema,
  '+': 'reject',
})

export type CreateFolderRequest = typeof CreateFolderRequestSchema.infer

export const CreateFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateFolderResponse = typeof CreateFolderResponseSchema.infer

export const CreateSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateSharedLinkResponse = typeof CreateSharedLinkResponseSchema.infer

export const FileSizeSchema = type('number.integer').describe('The size of the file in bytes')

export type FileSize = typeof FileSizeSchema.infer

export const CreateUploadSessionRequestSchema = type({
  'drive_id?': type('string').describe('ID of the drive to upload to.'),
  name: type('string').describe('The name of the file.'),
  parent_folder_id: ParentFolderIdSchema,
  size: FileSizeSchema,
  '+': 'reject',
})

export type CreateUploadSessionRequest = typeof CreateUploadSessionRequestSchema.infer

export const CreateUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateUploadSessionResponse = typeof CreateUploadSessionResponseSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The date and time when the object was created.')

export type CreatedAt = typeof CreatedAtSchema.infer

export const CreatedBySchema = type('string | null').describe('The user who created the object.')

export type CreatedBy = typeof CreatedBySchema.infer

export const DeleteDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteDriveGroupResponse = typeof DeleteDriveGroupResponseSchema.infer

export const DeleteDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteDriveResponse = typeof DeleteDriveResponseSchema.infer

export const DeleteFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteFileResponse = typeof DeleteFileResponseSchema.infer

export const DeleteFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteFolderResponse = typeof DeleteFolderResponseSchema.infer

export const DeleteSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteSharedLinkResponse = typeof DeleteSharedLinkResponseSchema.infer

export const DeleteUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteUploadSessionResponse = typeof DeleteUploadSessionResponseSchema.infer

export const DescriptionSchema = type('string | null').describe('A description of the object.')

export type Description = typeof DescriptionSchema.infer

export const DownstreamIdSchema = type('string | null').describe(
  'The third-party API ID of original entity',
)

export type DownstreamId = typeof DownstreamIdSchema.infer

export const UpdatedAtSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .or('null')
  .describe('The date and time when the object was last updated.')

export type UpdatedAt = typeof UpdatedAtSchema.infer

export const UpdatedBySchema = type('string | null').describe(
  'The user who last updated the object.',
)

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
})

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
})

export type DriveGroup = typeof DriveGroupSchema.infer

export const DriveGroupsFilterSchema = type({
  'parent_group_id?': type('string').describe('ID of the drive group to filter on'),
  '+': 'reject',
})

export type DriveGroupsFilter = typeof DriveGroupsFilterSchema.infer

export const DrivesFilterSchema = type({
  'group_id?': type('string').describe('ID of the drive group to filter on'),
  '+': 'reject',
})

export type DrivesFilter = typeof DrivesFilterSchema.infer

export const ExpiresAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ExpiresAt = typeof ExpiresAtSchema.infer

export const FileStorageEventTypeSchema = type(
  "'*' | 'file-storage.file.created' | 'file-storage.file.updated' | 'file-storage.file.deleted'",
)

export type FileStorageEventType = typeof FileStorageEventTypeSchema.infer

export const FileTypeSchema = type("'file' | 'folder' | 'url'").describe(
  'The type of resource. Could be file, folder or url',
)

export type FileType = typeof FileTypeSchema.infer

export const FilesFilterSchema = type({
  'drive_id?': type('string').describe('ID of the drive to filter on'),
  'folder_id?': type('string').describe(
    'ID of the folder to filter on. The root folder has an alias "root"',
  ),
  'shared?': type('boolean').describe('Only return files and folders that are shared'),
  '+': 'reject',
})

export type FilesFilter = typeof FilesFilterSchema.infer

export const FilesSearchSchema = type({
  'drive_id?': type('string').describe('ID of the drive to filter on'),
  query: type('string').describe('The query to search for. May match across multiple fields.'),
  '+': 'reject',
})

export type FilesSearch = typeof FilesSearchSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'").describe(
  'The direction in which to sort the results',
)

export type SortDirection = typeof SortDirectionSchema.infer

export const FilesSortSchema = type({
  'by?': type("'updated_at' | 'name'").describe('The field on which to sort the Files'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type FilesSort = typeof FilesSortSchema.infer

export const OwnerSchema = type({
  'email?': type('string').describe('Email of the owner'),
  'id?': type('string').describe('ID of the owner'),
  'name?': type('string').describe('Name of the owner'),
})

export type Owner = typeof OwnerSchema.infer

export const LinkedFolderSchema = type({
  id: IdSchema,
  'name?': type('string').describe('The name of the folder'),
})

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
})

export type Folder = typeof FolderSchema.infer

export const GetDriveGroupResponseSchema = type({
  data: DriveGroupSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetDriveGroupResponse = typeof GetDriveGroupResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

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
}).describe('Response metadata')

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
})

export type GetDriveGroupsResponse = typeof GetDriveGroupsResponseSchema.infer

export const GetDriveResponseSchema = type({
  data: DriveSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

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
})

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
})

export type UnifiedFile = typeof UnifiedFileSchema.infer

export const GetFileResponseSchema = type({
  data: UnifiedFileSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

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
})

export type GetFilesResponse = typeof GetFilesResponseSchema.infer

export const GetFolderResponseSchema = type({
  data: FolderSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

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
})

export type GetFoldersResponse = typeof GetFoldersResponseSchema.infer

export const SharedLinkTargetSchema = type({
  id: IdSchema,
  'name?': type('string').describe('The name of the file'),
  'type?': FileTypeSchema,
  '+': 'reject',
})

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
})

export type SharedLink = typeof SharedLinkSchema.infer

export const GetSharedLinkResponseSchema = type({
  data: SharedLinkSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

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
})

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
})

export type UploadSession = typeof UploadSessionSchema.infer

export const GetUploadSessionResponseSchema = type({
  data: UploadSessionSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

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
})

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
})

export type NotImplementedResponse = typeof NotImplementedResponseSchema.infer

export const PassThroughQuerySchema = type({
  'example_downstream_property?': type('string').describe(
    'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
  ),
  '+': 'delete',
})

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
})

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
})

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
})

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
})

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
})

export type UnprocessableResponse = typeof UnprocessableResponseSchema.infer

export const UpdateDriveGroupResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateDriveGroupResponse = typeof UpdateDriveGroupResponseSchema.infer

export const UpdateDriveResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateDriveResponse = typeof UpdateDriveResponseSchema.infer

export const UpdateFileRequestSchema = type({
  'description?': type('string').describe('Optional description of the file.'),
  'name?': type('string').describe('The name of the file.'),
  'parent_folder_id?': ParentFolderIdSchema,
  '+': 'reject',
})

export type UpdateFileRequest = typeof UpdateFileRequestSchema.infer

export const UpdateFileResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateFileResponse = typeof UpdateFileResponseSchema.infer

export const UpdateFolderRequestSchema = type({
  'description?': type('string').describe('Optional description of the folder.'),
  'id?': IdSchema,
  'name?': type('string').describe('The name of the folder.'),
  'parent_folder_id?': ParentFolderIdSchema,
  '+': 'reject',
})

export type UpdateFolderRequest = typeof UpdateFolderRequestSchema.infer

export const UpdateFolderResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateFolderResponse = typeof UpdateFolderResponseSchema.infer

export const UpdateSharedLinkResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateSharedLinkResponse = typeof UpdateSharedLinkResponseSchema.infer

export const UpdateUploadSessionResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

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
).and(type({ 'event_type?': FileStorageEventTypeSchema }))

export type WebhookEvent = typeof WebhookEventSchema.infer

export const ApplicationIdParamsSchema = type('string')
export const ConsumerIdParamsSchema = type('string')
export const CursorParamsSchema = type('string | null')
export const DigestParamsSchema = type('string')
export const DigestPartParamsSchema = type('string')
export const DriveGroupsFilterParamsSchema = DriveGroupsFilterSchema
export const DrivesFilterParamsSchema = DrivesFilterSchema
export const FieldsParamsSchema = type('string | null')
export const FilesFilterParamsSchema = FilesFilterSchema
export const FilesSortParamsSchema = FilesSortSchema
export const IdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const PartNumberParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .to('number >= 0 & number <= 10000')
export const PassThroughParamsSchema = PassThroughQuerySchema
export const RawParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ServiceIdParamsSchema = type('string')

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: BadRequestResponseSchema } },
  description: 'Bad Request',
}
export const CreateDriveGroupResponseResponse = {
  content: { 'application/json': { schema: CreateDriveGroupResponseSchema } },
  description: 'DriveGroups',
}
export const CreateDriveResponseResponse = {
  content: { 'application/json': { schema: CreateDriveResponseSchema } },
  description: 'Drives',
}
export const CreateFileResponseResponse = {
  content: { 'application/json': { schema: CreateFileResponseSchema } },
  description: 'Files',
}
export const CreateFolderResponseResponse = {
  content: { 'application/json': { schema: CreateFolderResponseSchema } },
  description: 'Folders',
}
export const CreateSharedLinkResponseResponse = {
  content: { 'application/json': { schema: CreateSharedLinkResponseSchema } },
  description: 'Shared Links',
}
export const CreateUploadSessionResponseResponse = {
  content: { 'application/json': { schema: CreateUploadSessionResponseSchema } },
  description: 'UploadSessions',
}
export const DeleteDriveGroupResponseResponse = {
  content: { 'application/json': { schema: DeleteDriveGroupResponseSchema } },
  description: 'DriveGroups',
}
export const DeleteDriveResponseResponse = {
  content: { 'application/json': { schema: DeleteDriveResponseSchema } },
  description: 'Drives',
}
export const DeleteFileResponseResponse = {
  content: { 'application/json': { schema: DeleteFileResponseSchema } },
  description: 'Files',
}
export const DeleteFolderResponseResponse = {
  content: { 'application/json': { schema: DeleteFolderResponseSchema } },
  description: 'Folders',
}
export const DeleteSharedLinkResponseResponse = {
  content: { 'application/json': { schema: DeleteSharedLinkResponseSchema } },
  description: 'Shared Links',
}
export const DeleteUploadSessionResponseResponse = {
  content: { 'application/json': { schema: DeleteUploadSessionResponseSchema } },
  description: 'UploadSessions',
}
export const GetDriveGroupResponseResponse = {
  content: { 'application/json': { schema: GetDriveGroupResponseSchema } },
  description: 'DriveGroups',
}
export const GetDriveGroupsResponseResponse = {
  content: { 'application/json': { schema: GetDriveGroupsResponseSchema } },
  description: 'DriveGroups',
}
export const GetDriveResponseResponse = {
  content: { 'application/json': { schema: GetDriveResponseSchema } },
  description: 'Drives',
}
export const GetDrivesResponseResponse = {
  content: { 'application/json': { schema: GetDrivesResponseSchema } },
  description: 'Drives',
}
export const GetFileDownloadResponseResponse = {
  content: { '*/*': { schema: type('File') } },
  description: 'File Download',
}
export const GetFileResponseResponse = {
  content: { 'application/json': { schema: GetFileResponseSchema } },
  description: 'File',
}
export const GetFilesResponseResponse = {
  content: { 'application/json': { schema: GetFilesResponseSchema } },
  description: 'Files',
}
export const GetFolderResponseResponse = {
  content: { 'application/json': { schema: GetFolderResponseSchema } },
  description: 'Folders',
}
export const GetFoldersResponseResponse = {
  content: { 'application/json': { schema: GetFoldersResponseSchema } },
  description: 'Folders',
}
export const GetSharedLinkResponseResponse = {
  content: { 'application/json': { schema: GetSharedLinkResponseSchema } },
  description: 'Shared Link',
}
export const GetSharedLinksResponseResponse = {
  content: { 'application/json': { schema: GetSharedLinksResponseSchema } },
  description: 'Shared Links',
}
export const GetUploadSessionResponseResponse = {
  content: { 'application/json': { schema: GetUploadSessionResponseSchema } },
  description: 'UploadSessions',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: NotFoundResponseSchema } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: { 'application/json': { schema: NotImplementedResponseSchema } },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: { 'application/json': { schema: PaymentRequiredResponseSchema } },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: { 'application/json': { schema: TooManyRequestsResponseSchema } },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: { 'application/json': { schema: UnauthorizedResponseSchema } },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: { 'application/json': { schema: UnexpectedErrorResponseSchema } },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: { 'application/json': { schema: UnprocessableResponseSchema } },
  description: 'Unprocessable',
}
export const UpdateDriveGroupResponseResponse = {
  content: { 'application/json': { schema: UpdateDriveGroupResponseSchema } },
  description: 'DriveGroups',
}
export const UpdateDriveResponseResponse = {
  content: { 'application/json': { schema: UpdateDriveResponseSchema } },
  description: 'Drives',
}
export const UpdateFileResponseResponse = {
  content: { 'application/json': { schema: UpdateFileResponseSchema } },
  description: 'Files',
}
export const UpdateFolderResponseResponse = {
  content: { 'application/json': { schema: UpdateFolderResponseSchema } },
  description: 'Folders',
}
export const UpdateSharedLinkResponseResponse = {
  content: { 'application/json': { schema: UpdateSharedLinkResponseSchema } },
  description: 'Shared Links',
}
export const UpdateUploadSessionResponseResponse = {
  content: { 'application/json': { schema: UpdateUploadSessionResponseSchema } },
  description: 'UploadSessions',
}

export const getFileStorageDriveGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': DriveGroupsFilterSchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDriveGroupsResponseSchema['~standard'] },
})

export const postFileStorageDriveGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': DriveGroupSchema['~standard'] },
  response: { '~standard': CreateDriveGroupResponseSchema['~standard'] },
})

export const getFileStorageDriveGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDriveGroupResponseSchema['~standard'] },
})

export const deleteFileStorageDriveGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDriveGroupResponseSchema['~standard'] },
})

export const patchFileStorageDriveGroupsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': DriveGroupSchema['~standard'] },
  response: { '~standard': UpdateDriveGroupResponseSchema['~standard'] },
})

export const getFileStorageDrivesHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': DrivesFilterSchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDrivesResponseSchema['~standard'] },
})

export const postFileStorageDrivesHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': DriveSchema['~standard'] },
  response: { '~standard': CreateDriveResponseSchema['~standard'] },
})

export const getFileStorageDrivesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetDriveResponseSchema['~standard'] },
})

export const deleteFileStorageDrivesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteDriveResponseSchema['~standard'] },
})

export const patchFileStorageDrivesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': DriveSchema['~standard'] },
  response: { '~standard': UpdateDriveResponseSchema['~standard'] },
})

export const getFileStorageFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': type({
        'drive_id?': type('string').describe('ID of the drive to filter on'),
        'folder_id?': type('string').describe(
          'ID of the folder to filter on. The root folder has an alias "root"',
        ),
        'shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Only return files and folders that are shared'),
        '+': 'reject',
      }),
      'sort?': FilesSortSchema,
      'pass_through?': PassThroughQuerySchema,
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFilesResponseSchema['~standard'] },
})

export const postFileStorageFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': CreateFileResponseSchema['~standard'] },
})

export const postFileStorageFilesSearchHandler = defineHandler({
  query: {
    '~standard': type({ 'pass_through?': PassThroughQuerySchema, 'fields?': 'string | null' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': FilesSearchSchema['~standard'] },
  response: { '~standard': GetFilesResponseSchema['~standard'] },
})

export const getFileStorageFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFileResponseSchema['~standard'] },
})

export const deleteFileStorageFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteFileResponseSchema['~standard'] },
})

export const patchFileStorageFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateFileRequestSchema['~standard'] },
  response: { '~standard': UpdateFileResponseSchema['~standard'] },
})

export const getFileStorageFilesIdDownloadHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string | null' })['~standard'] },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
})

export const postFileStorageFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateFolderRequestSchema['~standard'] },
  response: { '~standard': CreateFolderResponseSchema['~standard'] },
})

export const getFileStorageFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetFolderResponseSchema['~standard'] },
})

export const deleteFileStorageFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteFolderResponseSchema['~standard'] },
})

export const patchFileStorageFoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateFolderRequestSchema['~standard'] },
  response: { '~standard': UpdateFolderResponseSchema['~standard'] },
})

export const postFileStorageFoldersIdCopyHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': CopyFolderRequestSchema['~standard'] },
  response: { '~standard': UpdateFolderResponseSchema['~standard'] },
})

export const getFileStorageSharedLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSharedLinksResponseSchema['~standard'] },
})

export const postFileStorageSharedLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': SharedLinkSchema['~standard'] },
  response: { '~standard': CreateSharedLinkResponseSchema['~standard'] },
})

export const getFileStorageSharedLinksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSharedLinkResponseSchema['~standard'] },
})

export const deleteFileStorageSharedLinksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteSharedLinkResponseSchema['~standard'] },
})

export const patchFileStorageSharedLinksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': SharedLinkSchema['~standard'] },
  response: { '~standard': UpdateSharedLinkResponseSchema['~standard'] },
})

export const postFileStorageUploadSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  json: { '~standard': CreateUploadSessionRequestSchema['~standard'] },
  response: { '~standard': CreateUploadSessionResponseSchema['~standard'] },
})

export const getFileStorageUploadSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string | null',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetUploadSessionResponseSchema['~standard'] },
})

export const putFileStorageUploadSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      part_number: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 10000'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
      'digest?': 'string',
    })['~standard'],
  },
  response: { '~standard': UpdateUploadSessionResponseSchema['~standard'] },
})

export const deleteFileStorageUploadSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteUploadSessionResponseSchema['~standard'] },
})

export const postFileStorageUploadSessionsIdFinishHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-apideck-consumer-id': 'string',
      'x-apideck-app-id': 'string',
      'x-apideck-service-id?': 'string',
      'digest?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ '+': 'reject' })['~standard'] },
  response: { '~standard': GetFileResponseSchema['~standard'] },
})
