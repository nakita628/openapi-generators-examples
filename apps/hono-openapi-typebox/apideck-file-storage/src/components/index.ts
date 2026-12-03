import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BadRequestResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing property foobar'] }),
          Type.Object({}, { examples: [{ missing: [{ foobar: 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestValidationError'],
      }),
    ),
  },
  { ref: 'BadRequestResponse' },
)

export type BadRequestResponse = Static<typeof BadRequestResponseSchema>

export const IdSchema = Type.String({
  ref: 'Id',
  description: 'A unique identifier for an object.',
  examples: ['12345'],
  readOnly: true,
})

export type Id = Static<typeof IdSchema>

export const ParentFolderIdSchema = Type.String({
  ref: 'ParentFolderId',
  description: 'The parent folder to create the new file within.',
  examples: ['1234'],
})

export type ParentFolderId = Static<typeof ParentFolderIdSchema>

export const CopyFolderRequestSchema = Type.Object(
  {
    id: Type.Optional(IdSchema),
    name: Type.Optional(
      Type.String({ description: 'The name of the folder.', examples: ['Documents'] }),
    ),
    parent_folder_id: ParentFolderIdSchema,
  },
  { ref: 'CopyFolderRequest', additionalProperties: false },
)

export type CopyFolderRequest = Static<typeof CopyFolderRequestSchema>

export const UnifiedIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
  },
  { ref: 'UnifiedId' },
)

export type UnifiedId = Static<typeof UnifiedIdSchema>

export const CreateDriveGroupResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateDriveGroupResponse' },
)

export type CreateDriveGroupResponse = Static<typeof CreateDriveGroupResponseSchema>

export const CreateDriveResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Drives'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateDriveResponse' },
)

export type CreateDriveResponse = Static<typeof CreateDriveResponseSchema>

export const CreateFileRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the file.',
        examples: ['My Personal Documents'],
      }),
    ),
    drive_id: Type.Optional(
      Type.String({ description: 'ID of the drive to upload to.', examples: ['1234'] }),
    ),
    name: Type.String({ description: 'The name of the file.', examples: ['Documents'] }),
    parent_folder_id: ParentFolderIdSchema,
  },
  { ref: 'CreateFileRequest', additionalProperties: false },
)

export type CreateFileRequest = Static<typeof CreateFileRequestSchema>

export const CreateFileResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['files'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateFileResponse' },
)

export type CreateFileResponse = Static<typeof CreateFileResponseSchema>

export const CreateFolderRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the folder.',
        examples: ['My Personal Documents'],
      }),
    ),
    drive_id: Type.Optional(
      Type.String({ description: 'ID of the drive to create the folder in.', examples: ['1234'] }),
    ),
    id: Type.Optional(IdSchema),
    name: Type.String({ description: 'The name of the folder.', examples: ['Documents'] }),
    parent_folder_id: ParentFolderIdSchema,
  },
  { ref: 'CreateFolderRequest', additionalProperties: false },
)

export type CreateFolderRequest = Static<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Folders'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateFolderResponse' },
)

export type CreateFolderResponse = Static<typeof CreateFolderResponseSchema>

export const CreateSharedLinkResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['add'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Shared Links'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateSharedLinkResponse' },
)

export type CreateSharedLinkResponse = Static<typeof CreateSharedLinkResponseSchema>

export const FileSizeSchema = Type.Integer({
  ref: 'FileSize',
  description: 'The size of the file in bytes',
  examples: [1810673],
})

export type FileSize = Static<typeof FileSizeSchema>

export const CreateUploadSessionRequestSchema = Type.Object(
  {
    drive_id: Type.Optional(
      Type.String({ description: 'ID of the drive to upload to.', examples: ['1234'] }),
    ),
    name: Type.String({ description: 'The name of the file.', examples: ['Documents'] }),
    parent_folder_id: ParentFolderIdSchema,
    size: FileSizeSchema,
  },
  { ref: 'CreateUploadSessionRequest', additionalProperties: false },
)

export type CreateUploadSessionRequest = Static<typeof CreateUploadSessionRequestSchema>

export const CreateUploadSessionResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['UploadSessions'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'CreateUploadSessionResponse' },
)

export type CreateUploadSessionResponse = Static<typeof CreateUploadSessionResponseSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'The date and time when the object was created.',
  examples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const CreatedBySchema = Type.Union([
  Type.String({
    ref: 'CreatedBy',
    description: 'The user who created the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type CreatedBy = Static<typeof CreatedBySchema>

export const DeleteDriveGroupResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteDriveGroupResponse' },
)

export type DeleteDriveGroupResponse = Static<typeof DeleteDriveGroupResponseSchema>

export const DeleteDriveResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Drives'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteDriveResponse' },
)

export type DeleteDriveResponse = Static<typeof DeleteDriveResponseSchema>

export const DeleteFileResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['files'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteFileResponse' },
)

export type DeleteFileResponse = Static<typeof DeleteFileResponseSchema>

export const DeleteFolderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Folders'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteFolderResponse' },
)

export type DeleteFolderResponse = Static<typeof DeleteFolderResponseSchema>

export const DeleteSharedLinkResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['delete'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Shared Links'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteSharedLinkResponse' },
)

export type DeleteSharedLinkResponse = Static<typeof DeleteSharedLinkResponseSchema>

export const DeleteUploadSessionResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['UploadSessions'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'DeleteUploadSessionResponse' },
)

export type DeleteUploadSessionResponse = Static<typeof DeleteUploadSessionResponseSchema>

export const DescriptionSchema = Type.Union([
  Type.String({
    ref: 'Description',
    description: 'A description of the object.',
    examples: ['A description'],
  }),
  Type.Null(),
])

export type Description = Static<typeof DescriptionSchema>

export const DownstreamIdSchema = Type.Union([
  Type.String({
    ref: 'DownstreamId',
    description: 'The third-party API ID of original entity',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type DownstreamId = Static<typeof DownstreamIdSchema>

export const UpdatedAtSchema = Type.Union([
  Type.String({
    ref: 'UpdatedAt',
    format: 'date-time',
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const UpdatedBySchema = Type.Union([
  Type.String({
    ref: 'UpdatedBy',
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  }),
  Type.Null(),
])

export type UpdatedBy = Static<typeof UpdatedBySchema>

export const DriveSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(DescriptionSchema),
    id: IdSchema,
    name: Type.String({ description: 'The name of the drive', examples: ['Project Resources'] }),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Drive', additionalProperties: false },
)

export type Drive = Static<typeof DriveSchema>

export const DriveGroupSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(DescriptionSchema),
    display_name: Type.Optional(
      Type.String({ description: 'The display name of the drive group', examples: ['accounting'] }),
    ),
    id: IdSchema,
    name: Type.String({ description: 'The name of the drive group', examples: ['accounting'] }),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'DriveGroup', additionalProperties: false },
)

export type DriveGroup = Static<typeof DriveGroupSchema>

export const DriveGroupsFilterSchema = Type.Object(
  {
    parent_group_id: Type.Optional(
      Type.String({ description: 'ID of the drive group to filter on', examples: ['1234'] }),
    ),
  },
  { ref: 'DriveGroupsFilter', additionalProperties: false },
)

export type DriveGroupsFilter = Static<typeof DriveGroupsFilterSchema>

export const DrivesFilterSchema = Type.Object(
  {
    group_id: Type.Optional(
      Type.String({ description: 'ID of the drive group to filter on', examples: ['1234'] }),
    ),
  },
  { ref: 'DrivesFilter', additionalProperties: false },
)

export type DrivesFilter = Static<typeof DrivesFilterSchema>

export const ExpiresAtSchema = Type.String({
  ref: 'ExpiresAt',
  format: 'date-time',
  examples: ['2022-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type ExpiresAt = Static<typeof ExpiresAtSchema>

export const FileStorageEventTypeSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('file-storage.file.created'),
    Type.Literal('file-storage.file.updated'),
    Type.Literal('file-storage.file.deleted'),
  ],
  { ref: 'FileStorageEventType', examples: ['file-storage.file.created'] },
)

export type FileStorageEventType = Static<typeof FileStorageEventTypeSchema>

export const FileTypeSchema = Type.Union(
  [Type.Literal('file'), Type.Literal('folder'), Type.Literal('url')],
  {
    ref: 'FileType',
    description: 'The type of resource. Could be file, folder or url',
    examples: ['file'],
    readOnly: true,
  },
)

export type FileType = Static<typeof FileTypeSchema>

export const FilesFilterSchema = Type.Object(
  {
    drive_id: Type.Optional(
      Type.String({ description: 'ID of the drive to filter on', examples: ['1234'] }),
    ),
    folder_id: Type.Optional(
      Type.String({
        description: 'ID of the folder to filter on. The root folder has an alias "root"',
        examples: ['root'],
      }),
    ),
    shared: Type.Optional(
      Type.Boolean({ description: 'Only return files and folders that are shared' }),
    ),
  },
  { ref: 'FilesFilter', additionalProperties: false },
)

export type FilesFilter = Static<typeof FilesFilterSchema>

export const FilesSearchSchema = Type.Object(
  {
    drive_id: Type.Optional(
      Type.String({ description: 'ID of the drive to filter on', examples: ['1234'] }),
    ),
    query: Type.String({
      description: 'The query to search for. May match across multiple fields.',
      examples: ['logo jpg'],
    }),
  },
  { ref: 'FilesSearch', additionalProperties: false, examples: [{ query: 'logo jpg' }] },
)

export type FilesSearch = Static<typeof FilesSearchSchema>

export const SortDirectionSchema = Type.Optional(
  Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
    ref: 'SortDirection',
    description: 'The direction in which to sort the results',
    default: 'asc',
  }),
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const FilesSortSchema = Type.Object(
  {
    by: Type.Optional(
      Type.Union([Type.Literal('updated_at'), Type.Literal('name')], {
        description: 'The field on which to sort the Files',
        examples: ['updated_at'],
      }),
    ),
    direction: Type.Optional(SortDirectionSchema),
  },
  {
    ref: 'FilesSort',
    additionalProperties: false,
    examples: [{ by: 'updated_at', direction: 'desc' }],
  },
)

export type FilesSort = Static<typeof FilesSortSchema>

export const OwnerSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Email of the owner',
        examples: ['hello@apideck.com'],
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'ID of the owner', examples: ['12345'], readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the owner', examples: ['Elon Musk'], readOnly: true }),
    ),
  },
  { ref: 'Owner', readOnly: true },
)

export type Owner = Static<typeof OwnerSchema>

export const LinkedFolderSchema = Type.Object(
  {
    id: IdSchema,
    name: Type.Optional(
      Type.String({ description: 'The name of the folder', examples: ['Personal'] }),
    ),
  },
  { ref: 'LinkedFolder' },
)

export type LinkedFolder = Static<typeof LinkedFolderSchema>

export const FolderSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the folder',
        examples: ['My Personal Documents'],
      }),
    ),
    id: Type.Optional(IdSchema),
    name: Type.String({ description: 'The name of the folder', examples: ['Documents'] }),
    owner: Type.Optional(OwnerSchema),
    parent_folders: Type.Array(LinkedFolderSchema, {
      description: 'The parent folders of the file, starting from the root',
    }),
    parent_folders_complete: Type.Optional(
      Type.Boolean({
        description:
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
        readOnly: true,
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'The full path of the folder (includes the folder name)',
        examples: ['/Personal/Documents'],
        readOnly: true,
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description: 'The size of the folder in bytes',
        examples: [1810673],
        readOnly: true,
      }),
    ),
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'Folder', additionalProperties: false },
)

export type Folder = Static<typeof FolderSchema>

export const GetDriveGroupResponseSchema = Type.Object(
  {
    data: DriveGroupSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetDriveGroupResponse' },
)

export type GetDriveGroupResponse = Static<typeof GetDriveGroupResponseSchema>

export const LinksSchema = Type.Object(
  {
    current: Type.Optional(
      Type.String({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Link to navigate to the previous page through the API',
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Links', description: 'Links to navigate to previous or next pages through the API' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the current page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjI='],
              }),
              Type.Null(),
            ]),
          ),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the next page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjM='],
              }),
              Type.Null(),
            ]),
          ),
          previous: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the previous page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjE='],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: Type.Optional(
      Type.Integer({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      }),
    ),
  },
  { ref: 'Meta', description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetDriveGroupsResponseSchema = Type.Object(
  {
    data: Type.Array(DriveGroupSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetDriveGroupsResponse' },
)

export type GetDriveGroupsResponse = Static<typeof GetDriveGroupsResponseSchema>

export const GetDriveResponseSchema = Type.Object(
  {
    data: DriveSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Drives'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetDriveResponse' },
)

export type GetDriveResponse = Static<typeof GetDriveResponseSchema>

export const GetDrivesResponseSchema = Type.Object(
  {
    data: Type.Array(DriveSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Drives'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetDrivesResponse' },
)

export type GetDrivesResponse = Static<typeof GetDrivesResponseSchema>

export const UnifiedFileSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    created_by: Type.Optional(CreatedBySchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the file',
        examples: ['A sample image'],
      }),
    ),
    downloadable: Type.Optional(
      Type.Boolean({ description: 'Whether the current user can download this file' }),
    ),
    downstream_id: Type.Optional(DownstreamIdSchema),
    id: IdSchema,
    mime_type: Type.Optional(
      Type.String({ description: 'The MIME type of the file.', examples: ['image/jpeg'] }),
    ),
    name: Type.String({ description: 'The name of the file', examples: ['sample.jpg'] }),
    owner: Type.Optional(OwnerSchema),
    parent_folders: Type.Optional(
      Type.Array(LinkedFolderSchema, {
        description: 'The parent folders of the file, starting from the root',
      }),
    ),
    parent_folders_complete: Type.Optional(
      Type.Boolean({
        description:
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'The full path of the file or folder (includes the file name)',
        examples: ['/Documents/sample.jpg'],
      }),
    ),
    size: Type.Optional(FileSizeSchema),
    type: FileTypeSchema,
    updated_at: Type.Optional(UpdatedAtSchema),
    updated_by: Type.Optional(UpdatedBySchema),
  },
  { ref: 'UnifiedFile', additionalProperties: false },
)

export type UnifiedFile = Static<typeof UnifiedFileSchema>

export const GetFileResponseSchema = Type.Object(
  {
    data: UnifiedFileSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['files'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetFileResponse' },
)

export type GetFileResponse = Static<typeof GetFileResponseSchema>

export const GetFilesResponseSchema = Type.Object(
  {
    data: Type.Array(UnifiedFileSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['files'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetFilesResponse' },
)

export type GetFilesResponse = Static<typeof GetFilesResponseSchema>

export const GetFolderResponseSchema = Type.Object(
  {
    data: FolderSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Folders'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetFolderResponse' },
)

export type GetFolderResponse = Static<typeof GetFolderResponseSchema>

export const GetFoldersResponseSchema = Type.Object(
  {
    data: Type.Array(FolderSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Folders'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetFoldersResponse' },
)

export type GetFoldersResponse = Static<typeof GetFoldersResponseSchema>

export const SharedLinkTargetSchema = Type.Object(
  {
    id: IdSchema,
    name: Type.Optional(
      Type.String({ description: 'The name of the file', examples: ['sample.jpg'] }),
    ),
    type: Type.Optional(FileTypeSchema),
  },
  { ref: 'SharedLinkTarget', additionalProperties: false, readOnly: true },
)

export type SharedLinkTarget = Static<typeof SharedLinkTargetSchema>

export const SharedLinkSchema = Type.Object(
  {
    created_at: Type.Optional(CreatedAtSchema),
    download_url: Type.Optional(
      Type.String({
        description: 'The URL that can be used to download the file.',
        examples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
      }),
    ),
    expires_at: Type.Optional(ExpiresAtSchema),
    password: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional password for the shared link.', writeOnly: true }),
        Type.Null(),
      ]),
    ),
    password_protected: Type.Optional(
      Type.Boolean({
        description: 'Indicated if the shared link is password protected.',
        readOnly: true,
      }),
    ),
    scope: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('company')], {
        description: 'The scope of the shared link.',
        examples: ['company'],
      }),
    ),
    target: Type.Optional(SharedLinkTargetSchema),
    target_id: Type.String({
      description: 'The ID of the file or folder to link.',
      writeOnly: true,
    }),
    updated_at: Type.Optional(UpdatedAtSchema),
    url: Type.Optional(
      Type.String({
        description: 'The URL that can be used to view the file.',
        examples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'SharedLink', additionalProperties: false },
)

export type SharedLink = Static<typeof SharedLinkSchema>

export const GetSharedLinkResponseSchema = Type.Object(
  {
    data: SharedLinkSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Shared Links'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetSharedLinkResponse' },
)

export type GetSharedLinkResponse = Static<typeof GetSharedLinkResponseSchema>

export const GetSharedLinksResponseSchema = Type.Object(
  {
    data: Type.Array(SharedLinkSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    operation: Type.String({ description: 'Operation performed', examples: ['all'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Shared Links'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetSharedLinksResponse' },
)

export type GetSharedLinksResponse = Static<typeof GetSharedLinksResponseSchema>

export const UploadSessionSchema = Type.Object(
  {
    expires_at: Type.Optional(ExpiresAtSchema),
    id: Type.Optional(IdSchema),
    parallel_upload_supported: Type.Optional(
      Type.Boolean({
        description: 'Indicates if parts of the file can uploaded in parallel.',
        examples: [true],
        readOnly: true,
      }),
    ),
    part_size: Type.Optional(
      Type.Number({
        description:
          'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
        examples: [1000000],
        readOnly: true,
      }),
    ),
    success: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the upload session was completed successfully.',
        examples: [true],
        readOnly: true,
      }),
    ),
    uploaded_byte_range: Type.Optional(
      Type.String({
        description: 'The range of bytes that was successfully uploaded.',
        examples: ['0-42'],
        readOnly: true,
      }),
    ),
  },
  { ref: 'UploadSession', additionalProperties: false },
)

export type UploadSession = Static<typeof UploadSessionSchema>

export const GetUploadSessionResponseSchema = Type.Object(
  {
    data: UploadSessionSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['UploadSessions'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetUploadSessionResponse' },
)

export type GetUploadSessionResponse = Static<typeof GetUploadSessionResponseSchema>

export const NotFoundResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ["Could not find widget with id: '123'"] }),
          Type.Object({}, { examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Found'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unknown Widget'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [404] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['EntityNotFoundError'] }),
    ),
  },
  { ref: 'NotFoundResponse' },
)

export type NotFoundResponse = Static<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
          Type.Object({}),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Not Implemented'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unmapped Attribute'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#mappingerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [501] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['MappingError'] }),
    ),
  },
  { ref: 'NotImplementedResponse' },
)

export type NotImplementedResponse = Static<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = Type.Object(
  {
    example_downstream_property: Type.Optional(
      Type.String({
        description:
          'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
      }),
    ),
  },
  { ref: 'PassThroughQuery' },
)

export type PassThroughQuery = Static<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['You have reached your limit of 2000'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Payment Required'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Request Limit Reached'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#requestlimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [402] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['RequestLimitError'] }),
    ),
  },
  { ref: 'PaymentRequiredResponse' },
)

export type PaymentRequiredResponse = Static<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Object({ context: Type.Optional(Type.String()), error: Type.Optional(Type.Any()) }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
        examples: ['Too Many Requests'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Connector Rate Limit Error'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [429] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['ConnectorRateLimitError'],
      }),
    ),
  },
  { ref: 'TooManyRequestsResponse' },
)

export type TooManyRequestsResponse = Static<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unauthorized'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Unauthorized Request'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [401] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['UnauthorizedError'] }),
    ),
  },
  { ref: 'UnauthorizedResponse' },
)

export type UnauthorizedResponse = Static<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['Missing Header: x-apideck-consumer-id'] }),
          Type.Object({}, { examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ],
        {
          description:
            'Contains parameter or domain specific information related to the error and why it occurred.',
        },
      ),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Bad Request'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid Params'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#unauthorizederror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [400] })),
    type_name: Type.Optional(
      Type.String({
        description: 'The type of error returned',
        examples: ['RequestHeadersValidationError'],
      }),
    ),
  },
  { ref: 'UnexpectedErrorResponse' },
)

export type UnexpectedErrorResponse = Static<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: Type.Optional(
      Type.String({
        description:
          'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
        examples: ['Unprocessable Entity'],
      }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A human-readable message providing more details about the error.',
        examples: ['Invalid State'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'Link to documentation of error type',
        examples: ['https://developers.apideck.com/errors#invalidstateerror'],
      }),
    ),
    status_code: Type.Optional(Type.Number({ description: 'HTTP status code', examples: [422] })),
    type_name: Type.Optional(
      Type.String({ description: 'The type of error returned', examples: ['InvalidStateError'] }),
    ),
  },
  { ref: 'UnprocessableResponse' },
)

export type UnprocessableResponse = Static<typeof UnprocessableResponseSchema>

export const UpdateDriveGroupResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['DriveGroups'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateDriveGroupResponse' },
)

export type UpdateDriveGroupResponse = Static<typeof UpdateDriveGroupResponseSchema>

export const UpdateDriveResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Drives'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateDriveResponse' },
)

export type UpdateDriveResponse = Static<typeof UpdateDriveResponseSchema>

export const UpdateFileRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the file.',
        examples: ['Renamed PDF Document'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the file.', examples: ['New Name.pdf'] }),
    ),
    parent_folder_id: Type.Optional(ParentFolderIdSchema),
  },
  { ref: 'UpdateFileRequest', additionalProperties: false },
)

export type UpdateFileRequest = Static<typeof UpdateFileRequestSchema>

export const UpdateFileResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['files'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['google-drive'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateFileResponse' },
)

export type UpdateFileResponse = Static<typeof UpdateFileResponseSchema>

export const UpdateFolderRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the folder.',
        examples: ['My Personal Documents'],
      }),
    ),
    id: Type.Optional(IdSchema),
    name: Type.Optional(
      Type.String({ description: 'The name of the folder.', examples: ['Documents'] }),
    ),
    parent_folder_id: Type.Optional(ParentFolderIdSchema),
  },
  { ref: 'UpdateFolderRequest', additionalProperties: false },
)

export type UpdateFolderRequest = Static<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Folders'] }),
    service: Type.String({
      description: 'Apideck ID of service provider',
      examples: ['undefined'],
    }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateFolderResponse' },
)

export type UpdateFolderResponse = Static<typeof UpdateFolderResponseSchema>

export const UpdateSharedLinkResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['update'] }),
    resource: Type.String({ description: 'Unified API resource name', examples: ['Shared Links'] }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateSharedLinkResponse' },
)

export type UpdateSharedLinkResponse = Static<typeof UpdateSharedLinkResponseSchema>

export const UpdateUploadSessionResponseSchema = Type.Object(
  {
    data: UnifiedIdSchema,
    operation: Type.String({ description: 'Operation performed', examples: ['one'] }),
    resource: Type.String({
      description: 'Unified API resource name',
      examples: ['UploadSessions'],
    }),
    service: Type.String({ description: 'Apideck ID of service provider', examples: ['dropbox'] }),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'UpdateUploadSessionResponse' },
)

export type UpdateUploadSessionResponse = Static<typeof UpdateUploadSessionResponseSchema>

export const WebhookEventSchema = Type.Intersect(
  [
    Type.Object({
      entity_id: Type.Optional(
        Type.String({
          description: "The service provider's ID of the entity that triggered this event",
          examples: ['123456ASDF'],
        }),
      ),
      entity_type: Type.Optional(
        Type.String({
          description: 'The type entity that triggered this event',
          examples: ['Company'],
        }),
      ),
      entity_url: Type.Optional(
        Type.String({
          description: 'The url to retrieve entity detail.',
          examples: ['https://unify.apideck.com/crm/contacts/123456'],
        }),
      ),
      event_id: Type.Optional(
        Type.String({
          description: 'Unique reference to this request event',
          examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
        }),
      ),
      execution_attempt: Type.Optional(
        Type.Number({
          description: 'The current count this request event has been attempted',
          examples: [2],
        }),
      ),
      occurred_at: Type.Optional(
        Type.String({
          description: 'ISO Datetime for when the original event occurred',
          examples: ['2021-10-01T03:14:55.419Z'],
        }),
      ),
      service_id: Type.Optional(
        Type.String({ description: 'Service provider identifier', examples: ['close'] }),
      ),
    }),
    Type.Object({ event_type: Type.Optional(FileStorageEventTypeSchema) }),
  ],
  { ref: 'WebhookEvent' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsumerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const DigestParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })),
)
export const DigestPartParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['sha=fpRyg5eVQletdZqEKaFlqwBXJzM='] })),
)
export const DriveGroupsFilterParamsSchema = resolver(toStandardSchemaV1(DriveGroupsFilterSchema))
export const DrivesFilterParamsSchema = resolver(toStandardSchemaV1(DrivesFilterSchema))
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const FilesFilterParamsSchema = resolver(toStandardSchemaV1(FilesFilterSchema))
export const FilesSortParamsSchema = resolver(toStandardSchemaV1(FilesSortSchema))
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PartNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 10000,
        () => 'must be <= 10000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PassThroughParamsSchema = resolver(toStandardSchemaV1(PassThroughQuerySchema))
export const RawParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ServiceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = {
  description:
    'To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const BadRequestResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(BadRequestResponseSchema)) },
  },
  description: 'Bad Request',
}
export const CreateDriveGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateDriveGroupResponseSchema)) },
  },
  description: 'DriveGroups',
}
export const CreateDriveResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateDriveResponseSchema)) },
  },
  description: 'Drives',
}
export const CreateFileResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateFileResponseSchema)) },
  },
  description: 'Files',
}
export const CreateFolderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateFolderResponseSchema)) },
  },
  description: 'Folders',
}
export const CreateSharedLinkResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateSharedLinkResponseSchema)) },
  },
  description: 'Shared Links',
}
export const CreateUploadSessionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(CreateUploadSessionResponseSchema)) },
  },
  description: 'UploadSessions',
}
export const DeleteDriveGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteDriveGroupResponseSchema)) },
  },
  description: 'DriveGroups',
}
export const DeleteDriveResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteDriveResponseSchema)) },
  },
  description: 'Drives',
}
export const DeleteFileResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteFileResponseSchema)) },
  },
  description: 'Files',
}
export const DeleteFolderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteFolderResponseSchema)) },
  },
  description: 'Folders',
}
export const DeleteSharedLinkResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteSharedLinkResponseSchema)) },
  },
  description: 'Shared Links',
}
export const DeleteUploadSessionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DeleteUploadSessionResponseSchema)) },
  },
  description: 'UploadSessions',
}
export const GetDriveGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDriveGroupResponseSchema)) },
  },
  description: 'DriveGroups',
}
export const GetDriveGroupsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDriveGroupsResponseSchema)) },
  },
  description: 'DriveGroups',
}
export const GetDriveResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetDriveResponseSchema)) } },
  description: 'Drives',
}
export const GetDrivesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetDrivesResponseSchema)) },
  },
  description: 'Drives',
}
export const GetFileDownloadResponseResponse = {
  content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: 'File Download',
}
export const GetFileResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetFileResponseSchema)) } },
  description: 'File',
}
export const GetFilesResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(GetFilesResponseSchema)) } },
  description: 'Files',
}
export const GetFolderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetFolderResponseSchema)) },
  },
  description: 'Folders',
}
export const GetFoldersResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetFoldersResponseSchema)) },
  },
  description: 'Folders',
}
export const GetSharedLinkResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetSharedLinkResponseSchema)) },
  },
  description: 'Shared Link',
}
export const GetSharedLinksResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetSharedLinksResponseSchema)) },
  },
  description: 'Shared Links',
}
export const GetUploadSessionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetUploadSessionResponseSchema)) },
  },
  description: 'UploadSessions',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(NotFoundResponseSchema)) } },
  description: 'The specified resource was not found',
}
export const NotImplementedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotImplementedResponseSchema)) },
  },
  description: 'Not Implemented',
}
export const PaymentRequiredResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentRequiredResponseSchema)) },
  },
  description: 'Payment Required',
}
export const TooManyRequestsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(TooManyRequestsResponseSchema)) },
  },
  description: 'Too Many Requests',
}
export const UnauthorizedResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnauthorizedResponseSchema)) },
  },
  description: 'Unauthorized',
}
export const UnexpectedErrorResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnexpectedErrorResponseSchema)) },
  },
  description: 'Unexpected error',
}
export const UnprocessableResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UnprocessableResponseSchema)) },
  },
  description: 'Unprocessable',
}
export const UpdateDriveGroupResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateDriveGroupResponseSchema)) },
  },
  description: 'DriveGroups',
}
export const UpdateDriveResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateDriveResponseSchema)) },
  },
  description: 'Drives',
}
export const UpdateFileResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateFileResponseSchema)) },
  },
  description: 'Files',
}
export const UpdateFolderResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateFolderResponseSchema)) },
  },
  description: 'Folders',
}
export const UpdateSharedLinkResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateSharedLinkResponseSchema)) },
  },
  description: 'Shared Links',
}
export const UpdateUploadSessionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(UpdateUploadSessionResponseSchema)) },
  },
  description: 'UploadSessions',
}
