import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponse = z.infer<typeof BadRequestResponseSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })

export type Id = z.infer<typeof IdSchema>

export const ParentFolderIdSchema = z
  .string()
  .meta({ description: 'The parent folder to create the new file within.', examples: ['1234'] })

export type ParentFolderId = z.infer<typeof ParentFolderIdSchema>

export const CopyFolderRequestSchema = z.strictObject({
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the folder.', examples: ['Documents'] })
    .exactOptional(),
  parent_folder_id: ParentFolderIdSchema,
})

export type CopyFolderRequest = z.infer<typeof CopyFolderRequestSchema>

export const UnifiedIdSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
})

export type UnifiedId = z.infer<typeof UnifiedIdSchema>

export const CreateDriveGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateDriveGroupResponse = z.infer<typeof CreateDriveGroupResponseSchema>

export const CreateDriveResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateDriveResponse = z.infer<typeof CreateDriveResponseSchema>

export const CreateFileRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Optional description of the file.', examples: ['My Personal Documents'] })
    .exactOptional(),
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to upload to.', examples: ['1234'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the file.', examples: ['Documents'] }),
  parent_folder_id: ParentFolderIdSchema,
})

export type CreateFileRequest = z.infer<typeof CreateFileRequestSchema>

export const CreateFileResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateFileResponse = z.infer<typeof CreateFileResponseSchema>

export const CreateFolderRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description: 'Optional description of the folder.',
      examples: ['My Personal Documents'],
    })
    .exactOptional(),
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to create the folder in.', examples: ['1234'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z.string().meta({ description: 'The name of the folder.', examples: ['Documents'] }),
  parent_folder_id: ParentFolderIdSchema,
})

export type CreateFolderRequest = z.infer<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateFolderResponse = z.infer<typeof CreateFolderResponseSchema>

export const CreateSharedLinkResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateSharedLinkResponse = z.infer<typeof CreateSharedLinkResponseSchema>

export const FileSizeSchema = z
  .int()
  .meta({ description: 'The size of the file in bytes', examples: [1810673] })

export type FileSize = z.infer<typeof FileSizeSchema>

export const CreateUploadSessionRequestSchema = z.strictObject({
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to upload to.', examples: ['1234'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the file.', examples: ['Documents'] }),
  parent_folder_id: ParentFolderIdSchema,
  size: FileSizeSchema,
})

export type CreateUploadSessionRequest = z.infer<typeof CreateUploadSessionRequestSchema>

export const CreateUploadSessionResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateUploadSessionResponse = z.infer<typeof CreateUploadSessionResponseSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const DeleteDriveGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteDriveGroupResponse = z.infer<typeof DeleteDriveGroupResponseSchema>

export const DeleteDriveResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteDriveResponse = z.infer<typeof DeleteDriveResponseSchema>

export const DeleteFileResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteFileResponse = z.infer<typeof DeleteFileResponseSchema>

export const DeleteFolderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteFolderResponse = z.infer<typeof DeleteFolderResponseSchema>

export const DeleteSharedLinkResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteSharedLinkResponse = z.infer<typeof DeleteSharedLinkResponseSchema>

export const DeleteUploadSessionResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteUploadSessionResponse = z.infer<typeof DeleteUploadSessionResponseSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })

export type Description = z.infer<typeof DescriptionSchema>

export const DownstreamIdSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The third-party API ID of original entity',
    examples: ['12345'],
    readOnly: true,
  })

export type DownstreamId = z.infer<typeof DownstreamIdSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })

export type UpdatedBy = z.infer<typeof UpdatedBySchema>

export const DriveSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: DescriptionSchema.exactOptional(),
  id: IdSchema,
  name: z.string().meta({ description: 'The name of the drive', examples: ['Project Resources'] }),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Drive = z.infer<typeof DriveSchema>

export const DriveGroupSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: DescriptionSchema.exactOptional(),
  display_name: z
    .string()
    .meta({ description: 'The display name of the drive group', examples: ['accounting'] })
    .exactOptional(),
  id: IdSchema,
  name: z.string().meta({ description: 'The name of the drive group', examples: ['accounting'] }),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type DriveGroup = z.infer<typeof DriveGroupSchema>

export const DriveGroupsFilterSchema = z.strictObject({
  parent_group_id: z
    .string()
    .meta({ description: 'ID of the drive group to filter on', examples: ['1234'] })
    .exactOptional(),
})

export type DriveGroupsFilter = z.infer<typeof DriveGroupsFilterSchema>

export const DrivesFilterSchema = z.strictObject({
  group_id: z
    .string()
    .meta({ description: 'ID of the drive group to filter on', examples: ['1234'] })
    .exactOptional(),
})

export type DrivesFilter = z.infer<typeof DrivesFilterSchema>

export const ExpiresAtSchema = z.iso
  .datetime({ offset: true })
  .meta({ examples: ['2022-09-30T07:43:32.000Z'], readOnly: true })

export type ExpiresAt = z.infer<typeof ExpiresAtSchema>

export const FileStorageEventTypeSchema = z
  .enum([
    '*',
    'file-storage.file.created',
    'file-storage.file.updated',
    'file-storage.file.deleted',
  ])
  .meta({ examples: ['file-storage.file.created'] })

export type FileStorageEventType = z.infer<typeof FileStorageEventTypeSchema>

export const FileTypeSchema = z
  .enum(['file', 'folder', 'url'])
  .meta({
    description: 'The type of resource. Could be file, folder or url',
    examples: ['file'],
    readOnly: true,
  })

export type FileType = z.infer<typeof FileTypeSchema>

export const FilesFilterSchema = z.strictObject({
  drive_id: z
    .string()
    .meta({ description: 'ID of the drive to filter on', examples: ['1234'] })
    .exactOptional(),
  folder_id: z
    .string()
    .meta({
      description: 'ID of the folder to filter on. The root folder has an alias "root"',
      examples: ['root'],
    })
    .exactOptional(),
  shared: z
    .boolean()
    .meta({ description: 'Only return files and folders that are shared' })
    .exactOptional(),
})

export type FilesFilter = z.infer<typeof FilesFilterSchema>

export const FilesSearchSchema = z
  .strictObject({
    drive_id: z
      .string()
      .meta({ description: 'ID of the drive to filter on', examples: ['1234'] })
      .exactOptional(),
    query: z
      .string()
      .meta({
        description: 'The query to search for. May match across multiple fields.',
        examples: ['logo jpg'],
      }),
  })
  .meta({ examples: [{ query: 'logo jpg' }] })

export type FilesSearch = z.infer<typeof FilesSearchSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })

export type SortDirection = z.infer<typeof SortDirectionSchema>

export const FilesSortSchema = z
  .strictObject({
    by: z
      .enum(['updated_at', 'name'])
      .meta({ description: 'The field on which to sort the Files', examples: ['updated_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'updated_at', direction: 'desc' }] })

export type FilesSort = z.infer<typeof FilesSortSchema>

export const OwnerSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'Email of the owner', examples: ['hello@apideck.com'], readOnly: true })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID of the owner', examples: ['12345'], readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the owner', examples: ['Elon Musk'], readOnly: true })
      .exactOptional(),
  })
  .meta({ readOnly: true })

export type Owner = z.infer<typeof OwnerSchema>

export const LinkedFolderSchema = z.object({
  id: IdSchema,
  name: z
    .string()
    .meta({ description: 'The name of the folder', examples: ['Personal'] })
    .exactOptional(),
})

export type LinkedFolder = z.infer<typeof LinkedFolderSchema>

export const FolderSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Optional description of the folder',
      examples: ['My Personal Documents'],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z.string().meta({ description: 'The name of the folder', examples: ['Documents'] }),
  owner: OwnerSchema.exactOptional(),
  parent_folders: z
    .array(LinkedFolderSchema)
    .meta({ description: 'The parent folders of the file, starting from the root' }),
  parent_folders_complete: z
    .boolean()
    .meta({
      description:
        'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
      readOnly: true,
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description: 'The full path of the folder (includes the folder name)',
      examples: ['/Personal/Documents'],
      readOnly: true,
    })
    .exactOptional(),
  size: z
    .int()
    .meta({ description: 'The size of the folder in bytes', examples: [1810673], readOnly: true })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type Folder = z.infer<typeof FolderSchema>

export const GetDriveGroupResponseSchema = z.object({
  data: DriveGroupSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDriveGroupResponse = z.infer<typeof GetDriveGroupResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type Meta = z.infer<typeof MetaSchema>

export const GetDriveGroupsResponseSchema = z.object({
  data: z.array(DriveGroupSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDriveGroupsResponse = z.infer<typeof GetDriveGroupsResponseSchema>

export const GetDriveResponseSchema = z.object({
  data: DriveSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDriveResponse = z.infer<typeof GetDriveResponseSchema>

export const GetDrivesResponseSchema = z.object({
  data: z.array(DriveSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetDrivesResponse = z.infer<typeof GetDrivesResponseSchema>

export const UnifiedFileSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .meta({ description: 'Optional description of the file', examples: ['A sample image'] })
    .exactOptional(),
  downloadable: z
    .boolean()
    .meta({ description: 'Whether the current user can download this file' })
    .exactOptional(),
  downstream_id: DownstreamIdSchema.exactOptional(),
  id: IdSchema,
  mime_type: z
    .string()
    .meta({ description: 'The MIME type of the file.', examples: ['image/jpeg'] })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the file', examples: ['sample.jpg'] }),
  owner: OwnerSchema.exactOptional(),
  parent_folders: z
    .array(LinkedFolderSchema)
    .meta({ description: 'The parent folders of the file, starting from the root' })
    .exactOptional(),
  parent_folders_complete: z
    .boolean()
    .meta({
      description:
        'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description: 'The full path of the file or folder (includes the file name)',
      examples: ['/Documents/sample.jpg'],
    })
    .exactOptional(),
  size: FileSizeSchema.exactOptional(),
  type: FileTypeSchema,
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type UnifiedFile = z.infer<typeof UnifiedFileSchema>

export const GetFileResponseSchema = z.object({
  data: UnifiedFileSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFileResponse = z.infer<typeof GetFileResponseSchema>

export const GetFilesResponseSchema = z.object({
  data: z.array(UnifiedFileSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFilesResponse = z.infer<typeof GetFilesResponseSchema>

export const GetFolderResponseSchema = z.object({
  data: FolderSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFolderResponse = z.infer<typeof GetFolderResponseSchema>

export const GetFoldersResponseSchema = z.object({
  data: z.array(FolderSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetFoldersResponse = z.infer<typeof GetFoldersResponseSchema>

export const SharedLinkTargetSchema = z
  .strictObject({
    id: IdSchema,
    name: z
      .string()
      .meta({ description: 'The name of the file', examples: ['sample.jpg'] })
      .exactOptional(),
    type: FileTypeSchema.exactOptional(),
  })
  .meta({ readOnly: true })

export type SharedLinkTarget = z.infer<typeof SharedLinkTargetSchema>

export const SharedLinkSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  download_url: z
    .string()
    .meta({
      description: 'The URL that can be used to download the file.',
      examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
    })
    .exactOptional(),
  expires_at: ExpiresAtSchema.exactOptional(),
  password: z
    .string()
    .nullable()
    .meta({ description: 'Optional password for the shared link.', writeOnly: true })
    .exactOptional(),
  password_protected: z
    .boolean()
    .meta({ description: 'Indicated if the shared link is password protected.', readOnly: true })
    .exactOptional(),
  scope: z
    .enum(['public', 'company'])
    .meta({ description: 'The scope of the shared link.', examples: ['company'] })
    .exactOptional(),
  target: SharedLinkTargetSchema.exactOptional(),
  target_id: z
    .string()
    .meta({ description: 'The ID of the file or folder to link.', writeOnly: true }),
  updated_at: UpdatedAtSchema.exactOptional(),
  url: z
    .string()
    .meta({
      description: 'The URL that can be used to view the file.',
      examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
      readOnly: true,
    })
    .exactOptional(),
})

export type SharedLink = z.infer<typeof SharedLinkSchema>

export const GetSharedLinkResponseSchema = z.object({
  data: SharedLinkSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSharedLinkResponse = z.infer<typeof GetSharedLinkResponseSchema>

export const GetSharedLinksResponseSchema = z.object({
  data: z.array(SharedLinkSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetSharedLinksResponse = z.infer<typeof GetSharedLinksResponseSchema>

export const UploadSessionSchema = z.strictObject({
  expires_at: ExpiresAtSchema.exactOptional(),
  id: IdSchema.exactOptional(),
  parallel_upload_supported: z
    .boolean()
    .meta({
      description: 'Indicates if parts of the file can uploaded in parallel.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  part_size: z
    .number()
    .meta({
      description:
        'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
      examples: [1000000],
      readOnly: true,
    })
    .exactOptional(),
  success: z
    .boolean()
    .meta({
      description: 'Indicates if the upload session was completed successfully.',
      examples: [true],
      readOnly: true,
    })
    .exactOptional(),
  uploaded_byte_range: z
    .string()
    .meta({
      description: 'The range of bytes that was successfully uploaded.',
      examples: ['0-42'],
      readOnly: true,
    })
    .exactOptional(),
})

export type UploadSession = z.infer<typeof UploadSessionSchema>

export const GetUploadSessionResponseSchema = z.object({
  data: UploadSessionSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetUploadSessionResponse = z.infer<typeof GetUploadSessionResponseSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponse = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponse = z.infer<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = z.looseObject({
  example_downstream_property: z
    .string()
    .meta({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    })
    .exactOptional(),
})

export type PassThroughQuery = z.infer<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponse = z.infer<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = z.object({
  detail: z
    .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [429] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
    .exactOptional(),
})

export type TooManyRequestsResponse = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponse = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponse = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponse = z.infer<typeof UnprocessableResponseSchema>

export const UpdateDriveGroupResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateDriveGroupResponse = z.infer<typeof UpdateDriveGroupResponseSchema>

export const UpdateDriveResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Drives'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateDriveResponse = z.infer<typeof UpdateDriveResponseSchema>

export const UpdateFileRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'Optional description of the file.', examples: ['Renamed PDF Document'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the file.', examples: ['New Name.pdf'] })
    .exactOptional(),
  parent_folder_id: ParentFolderIdSchema.exactOptional(),
})

export type UpdateFileRequest = z.infer<typeof UpdateFileRequestSchema>

export const UpdateFileResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['files'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['google-drive'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateFileResponse = z.infer<typeof UpdateFileResponseSchema>

export const UpdateFolderRequestSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description: 'Optional description of the folder.',
      examples: ['My Personal Documents'],
    })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the folder.', examples: ['Documents'] })
    .exactOptional(),
  parent_folder_id: ParentFolderIdSchema.exactOptional(),
})

export type UpdateFolderRequest = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Folders'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['undefined'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateFolderResponse = z.infer<typeof UpdateFolderResponseSchema>

export const UpdateSharedLinkResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['Shared Links'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateSharedLinkResponse = z.infer<typeof UpdateSharedLinkResponseSchema>

export const UpdateUploadSessionResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z
    .string()
    .meta({ description: 'Unified API resource name', examples: ['UploadSessions'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateUploadSessionResponse = z.infer<typeof UpdateUploadSessionResponseSchema>

export const WebhookEventSchema = z.intersection(
  z.object({
    entity_id: z
      .string()
      .meta({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
      .exactOptional(),
    entity_url: z
      .string()
      .meta({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      })
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      })
      .exactOptional(),
    execution_attempt: z
      .number()
      .meta({
        description: 'The current count this request event has been attempted',
        examples: [2],
      })
      .exactOptional(),
    occurred_at: z
      .string()
      .meta({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'Service provider identifier', examples: ['close'] })
      .exactOptional(),
  }),
  z.object({ event_type: FileStorageEventTypeSchema.exactOptional() }),
)

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = z.string()
export const ConsumerIdParamsSchema = z.string()
export const CursorParamsSchema = z.string().nullable()
export const DigestParamsSchema = z
  .string()
  .meta({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })
export const DigestPartParamsSchema = z
  .string()
  .meta({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })
export const DriveGroupsFilterParamsSchema = DriveGroupsFilterSchema
export const DrivesFilterParamsSchema = DrivesFilterSchema
export const FieldsParamsSchema = z.string().nullable()
export const FilesFilterParamsSchema = FilesFilterSchema
export const FilesSortParamsSchema = FilesSortSchema
export const IdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(20)
export const PartNumberParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(0).max(10000),
  )
  .meta({ examples: [0] })
export const PassThroughParamsSchema = PassThroughQuerySchema
export const RawParamsSchema = z.stringbool().default(false)
export const ServiceIdParamsSchema = z.string()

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
  content: { '*/*': { schema: z.file() } },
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
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: DriveGroupsFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetDriveGroupsResponseSchema,
})

export const postFileStorageDriveGroupsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: DriveGroupSchema,
  response: CreateDriveGroupResponseSchema,
})

export const getFileStorageDriveGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetDriveGroupResponseSchema,
})

export const deleteFileStorageDriveGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteDriveGroupResponseSchema,
})

export const patchFileStorageDriveGroupsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: DriveGroupSchema,
  response: UpdateDriveGroupResponseSchema,
})

export const getFileStorageDrivesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: DrivesFilterSchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetDrivesResponseSchema,
})

export const postFileStorageDrivesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: DriveSchema,
  response: CreateDriveResponseSchema,
})

export const getFileStorageDrivesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetDriveResponseSchema,
})

export const deleteFileStorageDrivesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteDriveResponseSchema,
})

export const patchFileStorageDrivesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: DriveSchema,
  response: UpdateDriveResponseSchema,
})

export const getFileStorageFilesHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    filter: z
      .strictObject({
        drive_id: z
          .string()
          .meta({ description: 'ID of the drive to filter on', examples: ['1234'] })
          .exactOptional(),
        folder_id: z
          .string()
          .meta({
            description: 'ID of the folder to filter on. The root folder has an alias "root"',
            examples: ['root'],
          })
          .exactOptional(),
        shared: z
          .stringbool()
          .meta({ description: 'Only return files and folders that are shared' })
          .exactOptional(),
      })
      .exactOptional(),
    sort: FilesSortSchema.exactOptional(),
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetFilesResponseSchema,
})

export const postFileStorageFilesHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: CreateFileResponseSchema,
})

export const postFileStorageFilesSearchHandler = defineHandler({
  query: z.object({
    pass_through: PassThroughQuerySchema.exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: FilesSearchSchema,
  response: GetFilesResponseSchema,
})

export const getFileStorageFilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetFileResponseSchema,
})

export const deleteFileStorageFilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteFileResponseSchema,
})

export const patchFileStorageFilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: UpdateFileRequestSchema,
  response: UpdateFileResponseSchema,
})

export const getFileStorageFilesIdDownloadHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ fields: z.string().nullable().exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
})

export const postFileStorageFoldersHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CreateFolderRequestSchema,
  response: CreateFolderResponseSchema,
})

export const getFileStorageFoldersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetFolderResponseSchema,
})

export const deleteFileStorageFoldersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteFolderResponseSchema,
})

export const patchFileStorageFoldersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: UpdateFolderRequestSchema,
  response: UpdateFolderResponseSchema,
})

export const postFileStorageFoldersIdCopyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CopyFolderRequestSchema,
  response: UpdateFolderResponseSchema,
})

export const getFileStorageSharedLinksHandler = defineHandler({
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(20)
      .exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetSharedLinksResponseSchema,
})

export const postFileStorageSharedLinksHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: SharedLinkSchema,
  response: CreateSharedLinkResponseSchema,
})

export const getFileStorageSharedLinksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetSharedLinkResponseSchema,
})

export const deleteFileStorageSharedLinksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteSharedLinkResponseSchema,
})

export const patchFileStorageSharedLinksIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: SharedLinkSchema,
  response: UpdateSharedLinkResponseSchema,
})

export const postFileStorageUploadSessionsHandler = defineHandler({
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  json: CreateUploadSessionRequestSchema,
  response: CreateUploadSessionResponseSchema,
})

export const getFileStorageUploadSessionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    raw: z.stringbool().default(false).exactOptional(),
    fields: z.string().nullable().exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: GetUploadSessionResponseSchema,
})

export const putFileStorageUploadSessionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    part_number: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(10000),
      )
      .meta({ examples: [0] }),
    raw: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
    digest: z
      .string()
      .meta({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })
      .exactOptional(),
  }),
  response: UpdateUploadSessionResponseSchema,
})

export const deleteFileStorageUploadSessionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
  }),
  response: DeleteUploadSessionResponseSchema,
})

export const postFileStorageUploadSessionsIdFinishHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ raw: z.stringbool().default(false).exactOptional() }),
  header: z.object({
    'x-apideck-consumer-id': z.string(),
    'x-apideck-app-id': z.string(),
    'x-apideck-service-id': z.string().exactOptional(),
    digest: z
      .string()
      .meta({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })
      .exactOptional(),
  }),
  json: z.strictObject({}),
  response: GetFileResponseSchema,
})
