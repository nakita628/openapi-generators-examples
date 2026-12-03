import { t } from 'elysia'

export const BadRequestResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing property foobar' }),
        t.Object({}, { example: { missing: [{ foobar: 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestvalidationerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestValidationError', description: 'The type of error returned' }),
  ),
})

export const IdSchema = t.String({
  example: '12345',
  title: 'ID',
  description: 'A unique identifier for an object.',
  readOnly: true,
})

export const ParentFolderIdSchema = t.String({
  example: '1234',
  description: 'The parent folder to create the new file within.',
})

export const CopyFolderRequestSchema = t.Object(
  {
    id: t.Optional(IdSchema),
    name: t.Optional(t.String({ example: 'Documents', description: 'The name of the folder.' })),
    parent_folder_id: ParentFolderIdSchema,
  },
  { additionalProperties: false },
)

export const UnifiedIdSchema = t.Object(
  {
    id: t.Readonly(
      t.String({
        example: '12345',
        title: 'Id',
        description: 'The unique identifier of the resource',
        readOnly: true,
      }),
    ),
  },
  { title: 'UnifiedId' },
)

export const CreateDriveGroupResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'DriveGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateDriveResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Drives', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateFileRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'My Personal Documents',
        description: 'Optional description of the file.',
      }),
    ),
    drive_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive to upload to.' }),
    ),
    name: t.String({ example: 'Documents', description: 'The name of the file.' }),
    parent_folder_id: ParentFolderIdSchema,
  },
  { additionalProperties: false },
)

export const CreateFileResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'files', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateFolderRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'My Personal Documents',
        description: 'Optional description of the folder.',
      }),
    ),
    drive_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive to create the folder in.' }),
    ),
    id: t.Optional(IdSchema),
    name: t.String({ example: 'Documents', description: 'The name of the folder.' }),
    parent_folder_id: ParentFolderIdSchema,
  },
  { additionalProperties: false },
)

export const CreateFolderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Folders', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreateSharedLinkResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'add', description: 'Operation performed' }),
  resource: t.String({ example: 'Shared Links', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const FileSizeSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1810673,
  description: 'The size of the file in bytes',
})

export const CreateUploadSessionRequestSchema = t.Object(
  {
    drive_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive to upload to.' }),
    ),
    name: t.String({ example: 'Documents', description: 'The name of the file.' }),
    parent_folder_id: ParentFolderIdSchema,
    size: FileSizeSchema,
  },
  { additionalProperties: false },
)

export const CreateUploadSessionResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'UploadSessions', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const CreatedAtSchema = t.Date({
  example: '2020-09-30T07:43:32.000Z',
  title: 'Created at (timestamp)',
  description: 'The date and time when the object was created.',
  readOnly: true,
})

export const CreatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Created by',
    description: 'The user who created the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const DeleteDriveGroupResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'DriveGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteDriveResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Drives', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteFileResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'files', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteFolderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Folders', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteSharedLinkResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'delete', description: 'Operation performed' }),
  resource: t.String({ example: 'Shared Links', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DeleteUploadSessionResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'UploadSessions', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const DescriptionSchema = t.Union([
  t.String({
    example: 'A description',
    title: 'Description',
    description: 'A description of the object.',
  }),
  t.Null(),
])

export const DownstreamIdSchema = t.Union([
  t.String({
    example: '12345',
    description: 'The third-party API ID of original entity',
    readOnly: true,
  }),
  t.Null(),
])

export const UpdatedAtSchema = t.Union([
  t.Date({
    example: '2020-09-30T07:43:32.000Z',
    title: 'Updated at (timestamp)',
    description: 'The date and time when the object was last updated.',
    readOnly: true,
  }),
  t.Null(),
])

export const UpdatedBySchema = t.Union([
  t.String({
    example: '12345',
    title: 'Updated by',
    description: 'The user who last updated the object.',
    readOnly: true,
  }),
  t.Null(),
])

export const DriveSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(DescriptionSchema),
    id: IdSchema,
    name: t.String({ example: 'Project Resources', description: 'The name of the drive' }),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const DriveGroupSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(DescriptionSchema),
    display_name: t.Optional(
      t.String({ example: 'accounting', description: 'The display name of the drive group' }),
    ),
    id: IdSchema,
    name: t.String({ example: 'accounting', description: 'The name of the drive group' }),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const DriveGroupsFilterSchema = t.Object(
  {
    parent_group_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive group to filter on' }),
    ),
  },
  { additionalProperties: false },
)

export const DrivesFilterSchema = t.Object(
  {
    group_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive group to filter on' }),
    ),
  },
  { additionalProperties: false },
)

export const ExpiresAtSchema = t.Date({ example: '2022-09-30T07:43:32.000Z', readOnly: true })

export const FileStorageEventTypeSchema = t.UnionEnum(
  ['*', 'file-storage.file.created', 'file-storage.file.updated', 'file-storage.file.deleted'],
  { example: 'file-storage.file.created', default: undefined },
)

export const FileTypeSchema = t.UnionEnum(['file', 'folder', 'url'], {
  example: 'file',
  description: 'The type of resource. Could be file, folder or url',
  readOnly: true,
  default: undefined,
})

export const FilesFilterSchema = t.Object(
  {
    drive_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive to filter on' }),
    ),
    folder_id: t.Optional(
      t.String({
        example: 'root',
        description: 'ID of the folder to filter on. The root folder has an alias "root"',
      }),
    ),
    shared: t.Optional(t.Boolean({ description: 'Only return files and folders that are shared' })),
  },
  { additionalProperties: false },
)

export const FilesSearchSchema = t.Object(
  {
    drive_id: t.Optional(
      t.String({ example: '1234', description: 'ID of the drive to filter on' }),
    ),
    query: t.String({
      example: 'logo jpg',
      description: 'The query to search for. May match across multiple fields.',
    }),
  },
  { additionalProperties: false, example: { query: 'logo jpg' } },
)

export const SortDirectionSchema = t.UnionEnum(['asc', 'desc'], {
  description: 'The direction in which to sort the results',
  default: 'asc',
})

export const FilesSortSchema = t.Object(
  {
    by: t.Optional(
      t.UnionEnum(['updated_at', 'name'], {
        example: 'updated_at',
        description: 'The field on which to sort the Files',
        default: undefined,
      }),
    ),
    direction: t.Optional(SortDirectionSchema),
  },
  { additionalProperties: false, example: { by: 'updated_at', direction: 'desc' } },
)

export const OwnerSchema = t.Object(
  {
    email: t.ReadonlyOptional(
      t.String({ example: 'hello@apideck.com', description: 'Email of the owner', readOnly: true }),
    ),
    id: t.ReadonlyOptional(
      t.String({ example: '12345', description: 'ID of the owner', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({ example: 'Elon Musk', description: 'Name of the owner', readOnly: true }),
    ),
  },
  { readOnly: true },
)

export const LinkedFolderSchema = t.Object({
  id: IdSchema,
  name: t.Optional(t.String({ example: 'Personal', description: 'The name of the folder' })),
})

export const FolderSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.String({
        example: 'My Personal Documents',
        description: 'Optional description of the folder',
      }),
    ),
    id: t.Optional(IdSchema),
    name: t.String({ example: 'Documents', description: 'The name of the folder' }),
    owner: t.Optional(OwnerSchema),
    parent_folders: t.Array(LinkedFolderSchema, {
      description: 'The parent folders of the file, starting from the root',
    }),
    parent_folders_complete: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
        readOnly: true,
      }),
    ),
    path: t.ReadonlyOptional(
      t.String({
        example: '/Personal/Documents',
        description: 'The full path of the folder (includes the folder name)',
        readOnly: true,
      }),
    ),
    size: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1810673,
        description: 'The size of the folder in bytes',
        readOnly: true,
      }),
    ),
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetDriveGroupResponseSchema = t.Object({
  data: DriveGroupSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'DriveGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const LinksSchema = t.Object(
  {
    current: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/companies',
        description: 'Link to navigate to the current page through the API',
      }),
    ),
    next: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
    previous: t.Optional(
      t.Union([
        t.String({
          example: 'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
          description: 'Link to navigate to the previous page through the API',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export const MetaSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          current: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjI=',
                description: 'Cursor to navigate to the current page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          next: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjM=',
                description: 'Cursor to navigate to the next page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          previous: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjE=',
                description: 'Cursor to navigate to the previous page of results through the API',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Number of items returned in the data property of the response',
      }),
    ),
  },
  { description: 'Response metadata' },
)

export const GetDriveGroupsResponseSchema = t.Object({
  data: t.Array(DriveGroupSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'DriveGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetDriveResponseSchema = t.Object({
  data: DriveSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Drives', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetDrivesResponseSchema = t.Object({
  data: t.Array(DriveSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Drives', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UnifiedFileSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    created_by: t.Optional(CreatedBySchema),
    description: t.Optional(
      t.String({ example: 'A sample image', description: 'Optional description of the file' }),
    ),
    downloadable: t.Optional(
      t.Boolean({ description: 'Whether the current user can download this file' }),
    ),
    downstream_id: t.Optional(DownstreamIdSchema),
    id: IdSchema,
    mime_type: t.Optional(
      t.String({ example: 'image/jpeg', description: 'The MIME type of the file.' }),
    ),
    name: t.String({ example: 'sample.jpg', description: 'The name of the file' }),
    owner: t.Optional(OwnerSchema),
    parent_folders: t.Optional(
      t.Array(LinkedFolderSchema, {
        description: 'The parent folders of the file, starting from the root',
      }),
    ),
    parent_folders_complete: t.Optional(
      t.Boolean({
        description:
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
      }),
    ),
    path: t.Optional(
      t.String({
        example: '/Documents/sample.jpg',
        description: 'The full path of the file or folder (includes the file name)',
      }),
    ),
    size: t.Optional(FileSizeSchema),
    type: FileTypeSchema,
    updated_at: t.Optional(UpdatedAtSchema),
    updated_by: t.Optional(UpdatedBySchema),
  },
  { additionalProperties: false },
)

export const GetFileResponseSchema = t.Object({
  data: UnifiedFileSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'files', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetFilesResponseSchema = t.Object({
  data: t.Array(UnifiedFileSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'files', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetFolderResponseSchema = t.Object({
  data: FolderSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Folders', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetFoldersResponseSchema = t.Object({
  data: t.Array(FolderSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Folders', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const SharedLinkTargetSchema = t.Object(
  {
    id: IdSchema,
    name: t.Optional(t.String({ example: 'sample.jpg', description: 'The name of the file' })),
    type: t.Optional(FileTypeSchema),
  },
  { additionalProperties: false, readOnly: true },
)

export const SharedLinkSchema = t.Object(
  {
    created_at: t.Optional(CreatedAtSchema),
    download_url: t.Optional(
      t.String({
        example: 'https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg',
        description: 'The URL that can be used to download the file.',
      }),
    ),
    expires_at: t.Optional(ExpiresAtSchema),
    password: t.Optional(
      t.Union([
        t.String({ description: 'Optional password for the shared link.', writeOnly: true }),
        t.Null(),
      ]),
    ),
    password_protected: t.ReadonlyOptional(
      t.Boolean({
        description: 'Indicated if the shared link is password protected.',
        readOnly: true,
      }),
    ),
    scope: t.Optional(
      t.UnionEnum(['public', 'company'], {
        example: 'company',
        description: 'The scope of the shared link.',
        default: undefined,
      }),
    ),
    target: t.Optional(SharedLinkTargetSchema),
    target_id: t.String({ description: 'The ID of the file or folder to link.', writeOnly: true }),
    updated_at: t.Optional(UpdatedAtSchema),
    url: t.ReadonlyOptional(
      t.String({
        example: 'https://www.box.com/s/vspke7y05sb214wjokpk',
        description: 'The URL that can be used to view the file.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetSharedLinkResponseSchema = t.Object({
  data: SharedLinkSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'Shared Links', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetSharedLinksResponseSchema = t.Object({
  data: t.Array(SharedLinkSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  operation: t.String({ example: 'all', description: 'Operation performed' }),
  resource: t.String({ example: 'Shared Links', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UploadSessionSchema = t.Object(
  {
    expires_at: t.Optional(ExpiresAtSchema),
    id: t.Optional(IdSchema),
    parallel_upload_supported: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'Indicates if parts of the file can uploaded in parallel.',
        readOnly: true,
      }),
    ),
    part_size: t.ReadonlyOptional(
      t.Number({
        example: 1000000,
        description:
          'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
        readOnly: true,
      }),
    ),
    success: t.ReadonlyOptional(
      t.Boolean({
        example: true,
        description: 'Indicates if the upload session was completed successfully.',
        readOnly: true,
      }),
    ),
    uploaded_byte_range: t.ReadonlyOptional(
      t.String({
        example: '0-42',
        description: 'The range of bytes that was successfully uploaded.',
        readOnly: true,
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetUploadSessionResponseSchema = t.Object({
  data: UploadSessionSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'UploadSessions', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const NotFoundResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: "Could not find widget with id: '123'" }),
        t.Object({}, { example: { not_found: { entity: 'widget', id: '123' } } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Found',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unknown Widget',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#entitynotfounderror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 404, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'EntityNotFoundError', description: 'The type of error returned' }),
  ),
})

export const NotImplementedResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({
          example:
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        }),
        t.Object({}),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Not Implemented',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unmapped Attribute',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#mappingerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 501, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'MappingError', description: 'The type of error returned' }),
  ),
})

export const PassThroughQuerySchema = t.Object({
  example_downstream_property: t.Optional(
    t.String({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    }),
  ),
})

export const PaymentRequiredResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'You have reached your limit of 2000',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Payment Required',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Request Limit Reached',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#requestlimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 402, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'RequestLimitError', description: 'The type of error returned' }),
  ),
})

export const TooManyRequestsResponseSchema = t.Object({
  detail: t.Optional(
    t.Object({ context: t.Optional(t.String()), error: t.Optional(t.Object({})) }),
  ),
  error: t.Optional(
    t.String({
      example: 'Too Many Requests',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Connector Rate Limit Error',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#connectorratelimiterror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 429, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'ConnectorRateLimitError', description: 'The type of error returned' }),
  ),
})

export const UnauthorizedResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Failed to generate valid JWT Session. Verify applicationId is correct',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unauthorized',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Unauthorized Request',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 401, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'UnauthorizedError', description: 'The type of error returned' }),
  ),
})

export const UnexpectedErrorResponseSchema = t.Object({
  detail: t.Optional(
    t.Union(
      [
        t.String({ example: 'Missing Header: x-apideck-consumer-id' }),
        t.Object({}, { example: { missing: [{ 'x-apideck-consumer-id': 'required' }] } }),
      ],
      {
        description:
          'Contains parameter or domain specific information related to the error and why it occurred.',
      },
    ),
  ),
  error: t.Optional(
    t.String({
      example: 'Bad Request',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid Params',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#unauthorizederror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 400, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({
      example: 'RequestHeadersValidationError',
      description: 'The type of error returned',
    }),
  ),
})

export const UnprocessableResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example: 'Unprocessable request, please verify your request headers and body.',
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: t.Optional(
    t.String({
      example: 'Unprocessable Entity',
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
    }),
  ),
  message: t.Optional(
    t.String({
      example: 'Invalid State',
      description: 'A human-readable message providing more details about the error.',
    }),
  ),
  ref: t.Optional(
    t.String({
      example: 'https://developers.apideck.com/errors#invalidstateerror',
      description: 'Link to documentation of error type',
    }),
  ),
  status_code: t.Optional(t.Number({ example: 422, description: 'HTTP status code' })),
  type_name: t.Optional(
    t.String({ example: 'InvalidStateError', description: 'The type of error returned' }),
  ),
})

export const UpdateDriveGroupResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'DriveGroups', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateDriveResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Drives', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateFileRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Renamed PDF Document',
        description: 'Optional description of the file.',
      }),
    ),
    name: t.Optional(t.String({ example: 'New Name.pdf', description: 'The name of the file.' })),
    parent_folder_id: t.Optional(ParentFolderIdSchema),
  },
  { additionalProperties: false },
)

export const UpdateFileResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'files', description: 'Unified API resource name' }),
  service: t.String({ example: 'google-drive', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateFolderRequestSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'My Personal Documents',
        description: 'Optional description of the folder.',
      }),
    ),
    id: t.Optional(IdSchema),
    name: t.Optional(t.String({ example: 'Documents', description: 'The name of the folder.' })),
    parent_folder_id: t.Optional(ParentFolderIdSchema),
  },
  { additionalProperties: false },
)

export const UpdateFolderResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Folders', description: 'Unified API resource name' }),
  service: t.String({ example: 'undefined', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateSharedLinkResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'update', description: 'Operation performed' }),
  resource: t.String({ example: 'Shared Links', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const UpdateUploadSessionResponseSchema = t.Object({
  data: UnifiedIdSchema,
  operation: t.String({ example: 'one', description: 'Operation performed' }),
  resource: t.String({ example: 'UploadSessions', description: 'Unified API resource name' }),
  service: t.String({ example: 'dropbox', description: 'Apideck ID of service provider' }),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const WebhookEventSchema = t.Intersect([
  t.Object({
    entity_id: t.Optional(
      t.String({
        example: '123456ASDF',
        description: "The service provider's ID of the entity that triggered this event",
      }),
    ),
    entity_type: t.Optional(
      t.String({ example: 'Company', description: 'The type entity that triggered this event' }),
    ),
    entity_url: t.Optional(
      t.String({
        example: 'https://unify.apideck.com/crm/contacts/123456',
        description: 'The url to retrieve entity detail.',
      }),
    ),
    event_id: t.Optional(
      t.String({
        example: '9755c355-56c3-4a2f-a2da-86ff4411fccb',
        description: 'Unique reference to this request event',
      }),
    ),
    execution_attempt: t.Optional(
      t.Number({
        example: 2,
        description: 'The current count this request event has been attempted',
      }),
    ),
    occurred_at: t.Optional(
      t.String({
        example: '2021-10-01T03:14:55.419Z',
        description: 'ISO Datetime for when the original event occurred',
      }),
    ),
    service_id: t.Optional(
      t.String({ example: 'close', description: 'Service provider identifier' }),
    ),
  }),
  t.Object({ event_type: t.Optional(FileStorageEventTypeSchema) }),
])
