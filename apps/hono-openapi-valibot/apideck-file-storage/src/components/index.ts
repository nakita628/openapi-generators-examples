import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BadRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
          v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'BadRequestResponse' }),
)

export type BadRequestResponse = v.InferOutput<typeof BadRequestResponseSchema>

export const IdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('A unique identifier for an object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const ParentFolderIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The parent folder to create the new file within.'),
    v.metadata({ examples: ['1234'] }),
  ),
  v.metadata({ ref: 'ParentFolderId' }),
)

export type ParentFolderId = v.InferOutput<typeof ParentFolderIdSchema>

export const CopyFolderRequestSchema = v.pipe(
  v.strictObject({
    id: v.optional(IdSchema),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the folder.'),
        v.metadata({ examples: ['Documents'] }),
      ),
    ),
    parent_folder_id: ParentFolderIdSchema,
  }),
  v.metadata({ ref: 'CopyFolderRequest' }),
)

export type CopyFolderRequest = v.InferOutput<typeof CopyFolderRequestSchema>

export const UnifiedIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the resource'),
      v.metadata({ examples: ['12345'], readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'UnifiedId' }),
)

export type UnifiedId = v.InferOutput<typeof UnifiedIdSchema>

export const CreateDriveGroupResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['DriveGroups'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateDriveGroupResponse' }),
)

export type CreateDriveGroupResponse = v.InferOutput<typeof CreateDriveGroupResponseSchema>

export const CreateDriveResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Drives'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateDriveResponse' }),
)

export type CreateDriveResponse = v.InferOutput<typeof CreateDriveResponseSchema>

export const CreateFileRequestSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the file.'),
        v.metadata({ examples: ['My Personal Documents'] }),
      ),
    ),
    drive_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the drive to upload to.'),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the file.'),
      v.metadata({ examples: ['Documents'] }),
    ),
    parent_folder_id: ParentFolderIdSchema,
  }),
  v.metadata({ ref: 'CreateFileRequest' }),
)

export type CreateFileRequest = v.InferOutput<typeof CreateFileRequestSchema>

export const CreateFileResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['files'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateFileResponse' }),
)

export type CreateFileResponse = v.InferOutput<typeof CreateFileResponseSchema>

export const CreateFolderRequestSchema = v.pipe(
  v.strictObject({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the folder.'),
        v.metadata({ examples: ['My Personal Documents'] }),
      ),
    ),
    drive_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the drive to create the folder in.'),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
    id: v.optional(IdSchema),
    name: v.pipe(
      v.string(),
      v.description('The name of the folder.'),
      v.metadata({ examples: ['Documents'] }),
    ),
    parent_folder_id: ParentFolderIdSchema,
  }),
  v.metadata({ ref: 'CreateFolderRequest' }),
)

export type CreateFolderRequest = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Folders'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['undefined'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateFolderResponse' }),
)

export type CreateFolderResponse = v.InferOutput<typeof CreateFolderResponseSchema>

export const CreateSharedLinkResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['add'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Shared Links'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateSharedLinkResponse' }),
)

export type CreateSharedLinkResponse = v.InferOutput<typeof CreateSharedLinkResponseSchema>

export const FileSizeSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The size of the file in bytes'),
    v.metadata({ examples: [1810673] }),
  ),
  v.metadata({ ref: 'FileSize' }),
)

export type FileSize = v.InferOutput<typeof FileSizeSchema>

export const CreateUploadSessionRequestSchema = v.pipe(
  v.strictObject({
    drive_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the drive to upload to.'),
        v.metadata({ examples: ['1234'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the file.'),
      v.metadata({ examples: ['Documents'] }),
    ),
    parent_folder_id: ParentFolderIdSchema,
    size: FileSizeSchema,
  }),
  v.metadata({ ref: 'CreateUploadSessionRequest' }),
)

export type CreateUploadSessionRequest = v.InferOutput<typeof CreateUploadSessionRequestSchema>

export const CreateUploadSessionResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['UploadSessions'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'CreateUploadSessionResponse' }),
)

export type CreateUploadSessionResponse = v.InferOutput<typeof CreateUploadSessionResponseSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the object was created.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who created the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedBy' }),
)

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const DeleteDriveGroupResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['DriveGroups'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteDriveGroupResponse' }),
)

export type DeleteDriveGroupResponse = v.InferOutput<typeof DeleteDriveGroupResponseSchema>

export const DeleteDriveResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Drives'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteDriveResponse' }),
)

export type DeleteDriveResponse = v.InferOutput<typeof DeleteDriveResponseSchema>

export const DeleteFileResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['files'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteFileResponse' }),
)

export type DeleteFileResponse = v.InferOutput<typeof DeleteFileResponseSchema>

export const DeleteFolderResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Folders'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['undefined'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteFolderResponse' }),
)

export type DeleteFolderResponse = v.InferOutput<typeof DeleteFolderResponseSchema>

export const DeleteSharedLinkResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['delete'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Shared Links'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteSharedLinkResponse' }),
)

export type DeleteSharedLinkResponse = v.InferOutput<typeof DeleteSharedLinkResponseSchema>

export const DeleteUploadSessionResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['UploadSessions'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'DeleteUploadSessionResponse' }),
)

export type DeleteUploadSessionResponse = v.InferOutput<typeof DeleteUploadSessionResponseSchema>

export const DescriptionSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('A description of the object.'),
    v.metadata({ examples: ['A description'] }),
  ),
  v.metadata({ ref: 'Description' }),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const DownstreamIdSchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The third-party API ID of original entity'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'DownstreamId' }),
)

export type DownstreamId = v.InferOutput<typeof DownstreamIdSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The date and time when the object was last updated.'),
    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.pipe(
    v.nullable(v.string()),
    v.description('The user who last updated the object.'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedBy' }),
)

export type UpdatedBy = v.InferOutput<typeof UpdatedBySchema>

export const DriveSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(CreatedAtSchema),
    created_by: v.optional(CreatedBySchema),
    description: v.optional(DescriptionSchema),
    id: IdSchema,
    name: v.pipe(
      v.string(),
      v.description('The name of the drive'),
      v.metadata({ examples: ['Project Resources'] }),
    ),
    updated_at: v.optional(UpdatedAtSchema),
    updated_by: v.optional(UpdatedBySchema),
  }),
  v.metadata({ ref: 'Drive' }),
)

export type Drive = v.InferOutput<typeof DriveSchema>

export const DriveGroupSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(CreatedAtSchema),
    created_by: v.optional(CreatedBySchema),
    description: v.optional(DescriptionSchema),
    display_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The display name of the drive group'),
        v.metadata({ examples: ['accounting'] }),
      ),
    ),
    id: IdSchema,
    name: v.pipe(
      v.string(),
      v.description('The name of the drive group'),
      v.metadata({ examples: ['accounting'] }),
    ),
    updated_at: v.optional(UpdatedAtSchema),
    updated_by: v.optional(UpdatedBySchema),
  }),
  v.metadata({ ref: 'DriveGroup' }),
)

export type DriveGroup = v.InferOutput<typeof DriveGroupSchema>

export const DriveGroupsFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      parent_group_id: v.pipe(
        v.string(),
        v.description('ID of the drive group to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DriveGroupsFilter' }),
)

export type DriveGroupsFilter = v.InferOutput<typeof DriveGroupsFilterSchema>

export const DrivesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      group_id: v.pipe(
        v.string(),
        v.description('ID of the drive group to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'DrivesFilter' }),
)

export type DrivesFilter = v.InferOutput<typeof DrivesFilterSchema>

export const ExpiresAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2022-09-30T07:43:32.000Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'ExpiresAt' }),
)

export type ExpiresAt = v.InferOutput<typeof ExpiresAtSchema>

export const FileStorageEventTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      '*',
      'file-storage.file.created',
      'file-storage.file.updated',
      'file-storage.file.deleted',
    ]),
    v.metadata({ examples: ['file-storage.file.created'] }),
  ),
  v.metadata({ ref: 'FileStorageEventType' }),
)

export type FileStorageEventType = v.InferOutput<typeof FileStorageEventTypeSchema>

export const FileTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['file', 'folder', 'url']),
    v.description('The type of resource. Could be file, folder or url'),
    v.metadata({ examples: ['file'], readOnly: true }),
  ),
  v.metadata({ ref: 'FileType' }),
)

export type FileType = v.InferOutput<typeof FileTypeSchema>

export const FilesFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      drive_id: v.pipe(
        v.string(),
        v.description('ID of the drive to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
      folder_id: v.pipe(
        v.string(),
        v.description('ID of the folder to filter on. The root folder has an alias "root"'),
        v.metadata({ examples: ['root'] }),
      ),
      shared: v.pipe(v.boolean(), v.description('Only return files and folders that are shared')),
    }),
  ),
  v.metadata({ ref: 'FilesFilter' }),
)

export type FilesFilter = v.InferOutput<typeof FilesFilterSchema>

export const FilesSearchSchema = v.pipe(
  v.pipe(
    v.strictObject({
      drive_id: v.optional(
        v.pipe(
          v.string(),
          v.description('ID of the drive to filter on'),
          v.metadata({ examples: ['1234'] }),
        ),
      ),
      query: v.pipe(
        v.string(),
        v.description('The query to search for. May match across multiple fields.'),
        v.metadata({ examples: ['logo jpg'] }),
      ),
    }),
    v.metadata({ examples: [{ query: 'logo jpg' }] }),
  ),
  v.metadata({ ref: 'FilesSearch' }),
)

export type FilesSearch = v.InferOutput<typeof FilesSearchSchema>

export const SortDirectionSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['asc', 'desc']), 'asc'),
    v.description('The direction in which to sort the results'),
  ),
  v.metadata({ ref: 'SortDirection' }),
)

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const FilesSortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        by: v.pipe(
          v.picklist(['updated_at', 'name']),
          v.description('The field on which to sort the Files'),
          v.metadata({ examples: ['updated_at'] }),
        ),
        direction: SortDirectionSchema,
      }),
    ),
    v.metadata({ examples: [{ by: 'updated_at', direction: 'desc' }] }),
  ),
  v.metadata({ ref: 'FilesSort' }),
)

export type FilesSort = v.InferOutput<typeof FilesSortSchema>

export const OwnerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('Email of the owner'),
          v.metadata({ examples: ['hello@apideck.com'], readOnly: true }),
        ),
        id: v.pipe(
          v.string(),
          v.description('ID of the owner'),
          v.metadata({ examples: ['12345'], readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the owner'),
          v.metadata({ examples: ['Elon Musk'], readOnly: true }),
        ),
      }),
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Owner' }),
)

export type Owner = v.InferOutput<typeof OwnerSchema>

export const LinkedFolderSchema = v.pipe(
  v.object({
    id: IdSchema,
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the folder'),
        v.metadata({ examples: ['Personal'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'LinkedFolder' }),
)

export type LinkedFolder = v.InferOutput<typeof LinkedFolderSchema>

export const FolderSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(CreatedAtSchema),
    created_by: v.optional(CreatedBySchema),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the folder'),
        v.metadata({ examples: ['My Personal Documents'] }),
      ),
    ),
    id: v.optional(IdSchema),
    name: v.pipe(
      v.string(),
      v.description('The name of the folder'),
      v.metadata({ examples: ['Documents'] }),
    ),
    owner: v.optional(OwnerSchema),
    parent_folders: v.pipe(
      v.array(LinkedFolderSchema),
      v.description('The parent folders of the file, starting from the root'),
    ),
    parent_folders_complete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('The full path of the folder (includes the folder name)'),
        v.metadata({ examples: ['/Personal/Documents'], readOnly: true }),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The size of the folder in bytes'),
        v.metadata({ examples: [1810673], readOnly: true }),
      ),
    ),
    updated_at: v.optional(UpdatedAtSchema),
    updated_by: v.optional(UpdatedBySchema),
  }),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const GetDriveGroupResponseSchema = v.pipe(
  v.object({
    data: DriveGroupSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['DriveGroups'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetDriveGroupResponse' }),
)

export type GetDriveGroupResponse = v.InferOutput<typeof GetDriveGroupResponseSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        current: v.pipe(
          v.string(),
          v.description('Link to navigate to the current page through the API'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
        ),
        next: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
          }),
        ),
        previous: v.pipe(
          v.nullable(v.string()),
          v.description('Link to navigate to the previous page through the API'),
          v.metadata({
            examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
          }),
        ),
      }),
    ),
    v.description('Links to navigate to previous or next pages through the API'),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cursors: v.pipe(
          v.partial(
            v.object({
              current: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the current page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
              ),
              next: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the next page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
              ),
              previous: v.pipe(
                v.nullable(v.string()),
                v.description('Cursor to navigate to the previous page of results through the API'),
                v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
              ),
            }),
          ),
          v.description('Cursors to navigate to previous or next pages through the API'),
        ),
        items_on_page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of items returned in the data property of the response'),
          v.metadata({ examples: [50] }),
        ),
      }),
    ),
    v.description('Response metadata'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetDriveGroupsResponseSchema = v.pipe(
  v.object({
    data: v.array(DriveGroupSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['DriveGroups'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetDriveGroupsResponse' }),
)

export type GetDriveGroupsResponse = v.InferOutput<typeof GetDriveGroupsResponseSchema>

export const GetDriveResponseSchema = v.pipe(
  v.object({
    data: DriveSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Drives'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetDriveResponse' }),
)

export type GetDriveResponse = v.InferOutput<typeof GetDriveResponseSchema>

export const GetDrivesResponseSchema = v.pipe(
  v.object({
    data: v.array(DriveSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Drives'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetDrivesResponse' }),
)

export type GetDrivesResponse = v.InferOutput<typeof GetDrivesResponseSchema>

export const UnifiedFileSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(CreatedAtSchema),
    created_by: v.optional(CreatedBySchema),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the file'),
        v.metadata({ examples: ['A sample image'] }),
      ),
    ),
    downloadable: v.optional(
      v.pipe(v.boolean(), v.description('Whether the current user can download this file')),
    ),
    downstream_id: v.optional(DownstreamIdSchema),
    id: IdSchema,
    mime_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The MIME type of the file.'),
        v.metadata({ examples: ['image/jpeg'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the file'),
      v.metadata({ examples: ['sample.jpg'] }),
    ),
    owner: v.optional(OwnerSchema),
    parent_folders: v.optional(
      v.pipe(
        v.array(LinkedFolderSchema),
        v.description('The parent folders of the file, starting from the root'),
      ),
    ),
    parent_folders_complete: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
        ),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('The full path of the file or folder (includes the file name)'),
        v.metadata({ examples: ['/Documents/sample.jpg'] }),
      ),
    ),
    size: v.optional(FileSizeSchema),
    type: FileTypeSchema,
    updated_at: v.optional(UpdatedAtSchema),
    updated_by: v.optional(UpdatedBySchema),
  }),
  v.metadata({ ref: 'UnifiedFile' }),
)

export type UnifiedFile = v.InferOutput<typeof UnifiedFileSchema>

export const GetFileResponseSchema = v.pipe(
  v.object({
    data: UnifiedFileSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['files'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetFileResponse' }),
)

export type GetFileResponse = v.InferOutput<typeof GetFileResponseSchema>

export const GetFilesResponseSchema = v.pipe(
  v.object({
    data: v.array(UnifiedFileSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['files'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetFilesResponse' }),
)

export type GetFilesResponse = v.InferOutput<typeof GetFilesResponseSchema>

export const GetFolderResponseSchema = v.pipe(
  v.object({
    data: FolderSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Folders'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['undefined'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetFolderResponse' }),
)

export type GetFolderResponse = v.InferOutput<typeof GetFolderResponseSchema>

export const GetFoldersResponseSchema = v.pipe(
  v.object({
    data: v.array(FolderSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Folders'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['undefined'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetFoldersResponse' }),
)

export type GetFoldersResponse = v.InferOutput<typeof GetFoldersResponseSchema>

export const SharedLinkTargetSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: IdSchema,
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the file'),
          v.metadata({ examples: ['sample.jpg'] }),
        ),
      ),
      type: v.optional(FileTypeSchema),
    }),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'SharedLinkTarget' }),
)

export type SharedLinkTarget = v.InferOutput<typeof SharedLinkTargetSchema>

export const SharedLinkSchema = v.pipe(
  v.strictObject({
    created_at: v.optional(CreatedAtSchema),
    download_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL that can be used to download the file.'),
        v.metadata({ examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'] }),
      ),
    ),
    expires_at: v.optional(ExpiresAtSchema),
    password: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Optional password for the shared link.'),
        v.metadata({ writeOnly: true }),
      ),
    ),
    password_protected: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicated if the shared link is password protected.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.picklist(['public', 'company']),
        v.description('The scope of the shared link.'),
        v.metadata({ examples: ['company'] }),
      ),
    ),
    target: v.optional(SharedLinkTargetSchema),
    target_id: v.pipe(
      v.string(),
      v.description('The ID of the file or folder to link.'),
      v.metadata({ writeOnly: true }),
    ),
    updated_at: v.optional(UpdatedAtSchema),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL that can be used to view the file.'),
        v.metadata({ examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'], readOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'SharedLink' }),
)

export type SharedLink = v.InferOutput<typeof SharedLinkSchema>

export const GetSharedLinkResponseSchema = v.pipe(
  v.object({
    data: SharedLinkSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Shared Links'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetSharedLinkResponse' }),
)

export type GetSharedLinkResponse = v.InferOutput<typeof GetSharedLinkResponseSchema>

export const GetSharedLinksResponseSchema = v.pipe(
  v.object({
    data: v.array(SharedLinkSchema),
    links: v.optional(LinksSchema),
    meta: v.optional(MetaSchema),
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['all'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Shared Links'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetSharedLinksResponse' }),
)

export type GetSharedLinksResponse = v.InferOutput<typeof GetSharedLinksResponseSchema>

export const UploadSessionSchema = v.pipe(
  v.partial(
    v.strictObject({
      expires_at: ExpiresAtSchema,
      id: IdSchema,
      parallel_upload_supported: v.pipe(
        v.boolean(),
        v.description('Indicates if parts of the file can uploaded in parallel.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      part_size: v.pipe(
        v.number(),
        v.description(
          'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
        ),
        v.metadata({ examples: [1000000], readOnly: true }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Indicates if the upload session was completed successfully.'),
        v.metadata({ examples: [true], readOnly: true }),
      ),
      uploaded_byte_range: v.pipe(
        v.string(),
        v.description('The range of bytes that was successfully uploaded.'),
        v.metadata({ examples: ['0-42'], readOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'UploadSession' }),
)

export type UploadSession = v.InferOutput<typeof UploadSessionSchema>

export const GetUploadSessionResponseSchema = v.pipe(
  v.object({
    data: UploadSessionSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['UploadSessions'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'GetUploadSessionResponse' }),
)

export type GetUploadSessionResponse = v.InferOutput<typeof GetUploadSessionResponseSchema>

export const NotFoundResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Found'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unknown Widget'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [404] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['EntityNotFoundError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotFoundResponse' }),
)

export type NotFoundResponse = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
              ],
            }),
          ),
          v.object({}),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Not Implemented'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unmapped Attribute'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [501] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['MappingError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotImplementedResponse' }),
)

export type NotImplementedResponse = v.InferOutput<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = v.pipe(
  v.partial(
    v.looseObject({
      example_downstream_property: v.pipe(
        v.string(),
        v.description(
          'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'PassThroughQuery' }),
)

export type PassThroughQuery = v.InferOutput<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({ examples: ['You have reached your limit of 2000'] }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Payment Required'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Request Limit Reached'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [402] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentRequiredResponse' }),
)

export type PaymentRequiredResponse = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.partial(v.object({ context: v.string(), error: v.any() })),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        ),
        v.metadata({ examples: ['Too Many Requests'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Connector Rate Limit Error'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [429] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['ConnectorRateLimitError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TooManyRequestsResponse' }),
)

export type TooManyRequestsResponse = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unauthorized'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Unauthorized Request'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [401] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['UnauthorizedError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnauthorizedResponse' }),
)

export type UnauthorizedResponse = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.union([
          v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
          v.pipe(
            v.object({}),
            v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
          ),
        ]),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Bad Request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid Params'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [400] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['RequestHeadersValidationError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnexpectedErrorResponse' }),
)

export type UnexpectedErrorResponse = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.pipe(
  v.partial(
    v.object({
      detail: v.pipe(
        v.string(),
        v.description(
          'Contains parameter or domain specific information related to the error and why it occurred.',
        ),
        v.metadata({
          examples: ['Unprocessable request, please verify your request headers and body.'],
        }),
      ),
      error: v.pipe(
        v.string(),
        v.description(
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        ),
        v.metadata({ examples: ['Unprocessable Entity'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A human-readable message providing more details about the error.'),
        v.metadata({ examples: ['Invalid State'] }),
      ),
      ref: v.pipe(
        v.string(),
        v.description('Link to documentation of error type'),
        v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code'),
        v.metadata({ examples: [422] }),
      ),
      type_name: v.pipe(
        v.string(),
        v.description('The type of error returned'),
        v.metadata({ examples: ['InvalidStateError'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'UnprocessableResponse' }),
)

export type UnprocessableResponse = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateDriveGroupResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['DriveGroups'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateDriveGroupResponse' }),
)

export type UpdateDriveGroupResponse = v.InferOutput<typeof UpdateDriveGroupResponseSchema>

export const UpdateDriveResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Drives'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateDriveResponse' }),
)

export type UpdateDriveResponse = v.InferOutput<typeof UpdateDriveResponseSchema>

export const UpdateFileRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('Optional description of the file.'),
        v.metadata({ examples: ['Renamed PDF Document'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the file.'),
        v.metadata({ examples: ['New Name.pdf'] }),
      ),
      parent_folder_id: ParentFolderIdSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateFileRequest' }),
)

export type UpdateFileRequest = v.InferOutput<typeof UpdateFileRequestSchema>

export const UpdateFileResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['files'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['google-drive'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateFileResponse' }),
)

export type UpdateFileResponse = v.InferOutput<typeof UpdateFileResponseSchema>

export const UpdateFolderRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      description: v.pipe(
        v.string(),
        v.description('Optional description of the folder.'),
        v.metadata({ examples: ['My Personal Documents'] }),
      ),
      id: IdSchema,
      name: v.pipe(
        v.string(),
        v.description('The name of the folder.'),
        v.metadata({ examples: ['Documents'] }),
      ),
      parent_folder_id: ParentFolderIdSchema,
    }),
  ),
  v.metadata({ ref: 'UpdateFolderRequest' }),
)

export type UpdateFolderRequest = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Folders'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['undefined'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateFolderResponse' }),
)

export type UpdateFolderResponse = v.InferOutput<typeof UpdateFolderResponseSchema>

export const UpdateSharedLinkResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['update'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['Shared Links'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateSharedLinkResponse' }),
)

export type UpdateSharedLinkResponse = v.InferOutput<typeof UpdateSharedLinkResponseSchema>

export const UpdateUploadSessionResponseSchema = v.pipe(
  v.object({
    data: UnifiedIdSchema,
    operation: v.pipe(
      v.string(),
      v.description('Operation performed'),
      v.metadata({ examples: ['one'] }),
    ),
    resource: v.pipe(
      v.string(),
      v.description('Unified API resource name'),
      v.metadata({ examples: ['UploadSessions'] }),
    ),
    service: v.pipe(
      v.string(),
      v.description('Apideck ID of service provider'),
      v.metadata({ examples: ['dropbox'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('HTTP Response Status'),
      v.metadata({ examples: ['OK'] }),
    ),
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP Response Status Code'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'UpdateUploadSessionResponse' }),
)

export type UpdateUploadSessionResponse = v.InferOutput<typeof UpdateUploadSessionResponseSchema>

export const WebhookEventSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entity_id: v.pipe(
          v.string(),
          v.description("The service provider's ID of the entity that triggered this event"),
          v.metadata({ examples: ['123456ASDF'] }),
        ),
        entity_type: v.pipe(
          v.string(),
          v.description('The type entity that triggered this event'),
          v.metadata({ examples: ['Company'] }),
        ),
        entity_url: v.pipe(
          v.string(),
          v.description('The url to retrieve entity detail.'),
          v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
        ),
        event_id: v.pipe(
          v.string(),
          v.description('Unique reference to this request event'),
          v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
        ),
        execution_attempt: v.pipe(
          v.number(),
          v.description('The current count this request event has been attempted'),
          v.metadata({ examples: [2] }),
        ),
        occurred_at: v.pipe(
          v.string(),
          v.description('ISO Datetime for when the original event occurred'),
          v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
        ),
        service_id: v.pipe(
          v.string(),
          v.description('Service provider identifier'),
          v.metadata({ examples: ['close'] }),
        ),
      }),
    ),
    v.partial(v.object({ event_type: FileStorageEventTypeSchema })),
  ]),
  v.metadata({ ref: 'WebhookEvent' }),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = resolver(v.string())
export const ConsumerIdParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.nullable(v.string()))
export const DigestParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })),
)
export const DigestPartParamsSchema = resolver(
  v.pipe(v.string(), v.metadata({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })),
)
export const DriveGroupsFilterParamsSchema = resolver(DriveGroupsFilterSchema)
export const DrivesFilterParamsSchema = resolver(DrivesFilterSchema)
export const FieldsParamsSchema = resolver(v.nullable(v.string()))
export const FilesFilterParamsSchema = resolver(FilesFilterSchema)
export const FilesSortParamsSchema = resolver(FilesSortSchema)
export const IdParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(200),
      ),
      '20',
    ),
    v.metadata({ default: 20 }),
  ),
)
export const PartNumberParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: 0, maximum: 10000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(0),
      v.maxValue(10000),
    ),
    v.metadata({ examples: [0] }),
  ),
)
export const PassThroughParamsSchema = resolver(PassThroughQuerySchema)
export const RawParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const ServiceIdParamsSchema = resolver(v.string())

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
  content: { '*/*': { schema: resolver(v.file()) } },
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
