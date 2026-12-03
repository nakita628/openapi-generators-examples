import { Effect, Schema } from 'effect'

export const BadRequestResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing property foobar'] }),
      Schema.Struct({}).annotate({ jsonSchemaExamples: [{ missing: [{ foobar: 'required' }] }] }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestValidationError'],
    }),
  ),
})

export type BadRequestResponseSchema = Schema.Schema.Type<typeof BadRequestResponseSchema>

export const IdSchema = Schema.String.annotate({
  description: 'A unique identifier for an object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type IdSchema = Schema.Schema.Type<typeof IdSchema>

export const ParentFolderIdSchema = Schema.String.annotate({
  description: 'The parent folder to create the new file within.',
  jsonSchemaExamples: ['1234'],
})

export type ParentFolderIdSchema = Schema.Schema.Type<typeof ParentFolderIdSchema>

export const CopyFolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(IdSchema),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the folder.',
        jsonSchemaExamples: ['Documents'],
      }),
    ),
    parent_folder_id: ParentFolderIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'parent_folder_id'].includes(key)),
  ),
)

export type CopyFolderRequestSchema = Schema.Schema.Type<typeof CopyFolderRequestSchema>

export const UnifiedIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier of the resource',
    jsonSchemaExamples: ['12345'],
    readOnly: true,
  }),
})

export type UnifiedIdSchema = Schema.Schema.Type<typeof UnifiedIdSchema>

export const CreateDriveGroupResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['DriveGroups'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateDriveGroupResponseSchema = Schema.Schema.Type<
  typeof CreateDriveGroupResponseSchema
>

export const CreateDriveResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Drives'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateDriveResponseSchema = Schema.Schema.Type<typeof CreateDriveResponseSchema>

export const CreateFileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the file.',
        jsonSchemaExamples: ['My Personal Documents'],
      }),
    ),
    drive_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive to upload to.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the file.',
      jsonSchemaExamples: ['Documents'],
    }),
    parent_folder_id: ParentFolderIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'drive_id', 'name', 'parent_folder_id'].includes(key),
    ),
  ),
)

export type CreateFileRequestSchema = Schema.Schema.Type<typeof CreateFileRequestSchema>

export const CreateFileResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['files'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateFileResponseSchema = Schema.Schema.Type<typeof CreateFileResponseSchema>

export const CreateFolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the folder.',
        jsonSchemaExamples: ['My Personal Documents'],
      }),
    ),
    drive_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive to create the folder in.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    name: Schema.String.annotate({
      description: 'The name of the folder.',
      jsonSchemaExamples: ['Documents'],
    }),
    parent_folder_id: ParentFolderIdSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'drive_id', 'id', 'name', 'parent_folder_id'].includes(key),
    ),
  ),
)

export type CreateFolderRequestSchema = Schema.Schema.Type<typeof CreateFolderRequestSchema>

export const CreateFolderResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Folders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateFolderResponseSchema = Schema.Schema.Type<typeof CreateFolderResponseSchema>

export const CreateSharedLinkResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['add'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Shared Links'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateSharedLinkResponseSchema = Schema.Schema.Type<
  typeof CreateSharedLinkResponseSchema
>

export const FileSizeSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The size of the file in bytes',
  jsonSchemaExamples: [1810673],
})

export type FileSizeSchema = Schema.Schema.Type<typeof FileSizeSchema>

export const CreateUploadSessionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    drive_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive to upload to.',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the file.',
      jsonSchemaExamples: ['Documents'],
    }),
    parent_folder_id: ParentFolderIdSchema,
    size: FileSizeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['drive_id', 'name', 'parent_folder_id', 'size'].includes(key),
    ),
  ),
)

export type CreateUploadSessionRequestSchema = Schema.Schema.Type<
  typeof CreateUploadSessionRequestSchema
>

export const CreateUploadSessionResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['UploadSessions'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type CreateUploadSessionResponseSchema = Schema.Schema.Type<
  typeof CreateUploadSessionResponseSchema
>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'The date and time when the object was created.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type CreatedAtSchema = Schema.Schema.Type<typeof CreatedAtSchema>

export const CreatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who created the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type CreatedBySchema = Schema.Schema.Type<typeof CreatedBySchema>

export const DeleteDriveGroupResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['DriveGroups'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteDriveGroupResponseSchema = Schema.Schema.Type<
  typeof DeleteDriveGroupResponseSchema
>

export const DeleteDriveResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Drives'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteDriveResponseSchema = Schema.Schema.Type<typeof DeleteDriveResponseSchema>

export const DeleteFileResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['files'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteFileResponseSchema = Schema.Schema.Type<typeof DeleteFileResponseSchema>

export const DeleteFolderResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Folders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteFolderResponseSchema = Schema.Schema.Type<typeof DeleteFolderResponseSchema>

export const DeleteSharedLinkResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['delete'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Shared Links'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteSharedLinkResponseSchema = Schema.Schema.Type<
  typeof DeleteSharedLinkResponseSchema
>

export const DeleteUploadSessionResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['UploadSessions'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type DeleteUploadSessionResponseSchema = Schema.Schema.Type<
  typeof DeleteUploadSessionResponseSchema
>

export const DescriptionSchema = Schema.NullOr(Schema.String).annotate({
  description: 'A description of the object.',
  jsonSchemaExamples: ['A description'],
})

export type DescriptionSchema = Schema.Schema.Type<typeof DescriptionSchema>

export const DownstreamIdSchema = Schema.NullOr(Schema.String).annotate({
  description: 'The third-party API ID of original entity',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type DownstreamIdSchema = Schema.Schema.Type<typeof DownstreamIdSchema>

export const UpdatedAtSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
).annotate({
  description: 'The date and time when the object was last updated.',
  jsonSchemaExamples: ['2020-09-30T07:43:32.000Z'],
  readOnly: true,
})

export type UpdatedAtSchema = Schema.Schema.Type<typeof UpdatedAtSchema>

export const UpdatedBySchema = Schema.NullOr(Schema.String).annotate({
  description: 'The user who last updated the object.',
  jsonSchemaExamples: ['12345'],
  readOnly: true,
})

export type UpdatedBySchema = Schema.Schema.Type<typeof UpdatedBySchema>

export const DriveSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(DescriptionSchema),
    id: IdSchema,
    name: Schema.String.annotate({
      description: 'The name of the drive',
      jsonSchemaExamples: ['Project Resources'],
    }),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'created_by',
        'description',
        'id',
        'name',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type DriveSchema = Schema.Schema.Type<typeof DriveSchema>

export const DriveGroupSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(DescriptionSchema),
    display_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The display name of the drive group',
        jsonSchemaExamples: ['accounting'],
      }),
    ),
    id: IdSchema,
    name: Schema.String.annotate({
      description: 'The name of the drive group',
      jsonSchemaExamples: ['accounting'],
    }),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'created_by',
        'description',
        'display_name',
        'id',
        'name',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type DriveGroupSchema = Schema.Schema.Type<typeof DriveGroupSchema>

export const DriveGroupsFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    parent_group_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive group to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['parent_group_id'].includes(key)),
  ),
)

export type DriveGroupsFilterSchema = Schema.Schema.Type<typeof DriveGroupsFilterSchema>

export const DrivesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    group_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive group to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['group_id'].includes(key))))

export type DrivesFilterSchema = Schema.Schema.Type<typeof DrivesFilterSchema>

export const ExpiresAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ jsonSchemaExamples: ['2022-09-30T07:43:32.000Z'], readOnly: true })

export type ExpiresAtSchema = Schema.Schema.Type<typeof ExpiresAtSchema>

export const FileStorageEventTypeSchema = Schema.Literals([
  '*',
  'file-storage.file.created',
  'file-storage.file.updated',
  'file-storage.file.deleted',
]).annotate({ jsonSchemaExamples: ['file-storage.file.created'] })

export type FileStorageEventTypeSchema = Schema.Schema.Type<typeof FileStorageEventTypeSchema>

export const FileTypeSchema = Schema.Literals(['file', 'folder', 'url']).annotate({
  description: 'The type of resource. Could be file, folder or url',
  jsonSchemaExamples: ['file'],
  readOnly: true,
})

export type FileTypeSchema = Schema.Schema.Type<typeof FileTypeSchema>

export const FilesFilterSchema = Schema.StructWithRest(
  Schema.Struct({
    drive_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    folder_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the folder to filter on. The root folder has an alias "root"',
        jsonSchemaExamples: ['root'],
      }),
    ),
    shared: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Only return files and folders that are shared' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['drive_id', 'folder_id', 'shared'].includes(key)),
  ),
)

export type FilesFilterSchema = Schema.Schema.Type<typeof FilesFilterSchema>

export const FilesSearchSchema = Schema.StructWithRest(
  Schema.Struct({
    drive_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ID of the drive to filter on',
        jsonSchemaExamples: ['1234'],
      }),
    ),
    query: Schema.String.annotate({
      description: 'The query to search for. May match across multiple fields.',
      jsonSchemaExamples: ['logo jpg'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['drive_id', 'query'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ query: 'logo jpg' }] })

export type FilesSearchSchema = Schema.Schema.Type<typeof FilesSearchSchema>

export const SortDirectionSchema = Schema.Literals(['asc', 'desc'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'The direction in which to sort the results' })

export type SortDirectionSchema = Schema.Schema.Type<typeof SortDirectionSchema>

export const FilesSortSchema = Schema.StructWithRest(
  Schema.Struct({
    by: Schema.optionalKey(
      Schema.Literals(['updated_at', 'name']).annotate({
        description: 'The field on which to sort the Files',
        jsonSchemaExamples: ['updated_at'],
      }),
    ),
    direction: Schema.optionalKey(SortDirectionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['by', 'direction'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ by: 'updated_at', direction: 'desc' }] })

export type FilesSortSchema = Schema.Schema.Type<typeof FilesSortSchema>

export const OwnerSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of the owner',
      jsonSchemaExamples: ['hello@apideck.com'],
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the owner',
      jsonSchemaExamples: ['12345'],
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the owner',
      jsonSchemaExamples: ['Elon Musk'],
      readOnly: true,
    }),
  ),
}).annotate({ readOnly: true })

export type OwnerSchema = Schema.Schema.Type<typeof OwnerSchema>

export const LinkedFolderSchema = Schema.Struct({
  id: IdSchema,
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the folder',
      jsonSchemaExamples: ['Personal'],
    }),
  ),
})

export type LinkedFolderSchema = Schema.Schema.Type<typeof LinkedFolderSchema>

export const FolderSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the folder',
        jsonSchemaExamples: ['My Personal Documents'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    name: Schema.String.annotate({
      description: 'The name of the folder',
      jsonSchemaExamples: ['Documents'],
    }),
    owner: Schema.optionalKey(OwnerSchema),
    parent_folders: Schema.Array(LinkedFolderSchema).annotate({
      description: 'The parent folders of the file, starting from the root',
    }),
    parent_folders_complete: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a folder',
        readOnly: true,
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The full path of the folder (includes the folder name)',
        jsonSchemaExamples: ['/Personal/Documents'],
        readOnly: true,
      }),
    ),
    size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The size of the folder in bytes',
        jsonSchemaExamples: [1810673],
        readOnly: true,
      }),
    ),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'created_by',
        'description',
        'id',
        'name',
        'owner',
        'parent_folders',
        'parent_folders_complete',
        'path',
        'size',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type FolderSchema = Schema.Schema.Type<typeof FolderSchema>

export const GetDriveGroupResponseSchema = Schema.Struct({
  data: DriveGroupSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['DriveGroups'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetDriveGroupResponseSchema = Schema.Schema.Type<typeof GetDriveGroupResponseSchema>

export const LinksSchema = Schema.Struct({
  current: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the current page through the API',
      jsonSchemaExamples: ['https://unify.apideck.com/crm/companies'],
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
      ],
    }),
  ),
}).annotate({ description: 'Links to navigate to previous or next pages through the API' })

export type LinksSchema = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the current page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjI='],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the next page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjM='],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the previous page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjE='],
        }),
      ),
    }).annotate({ description: 'Cursors to navigate to previous or next pages through the API' }),
  ),
  items_on_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned in the data property of the response',
      jsonSchemaExamples: [50],
    }),
  ),
}).annotate({ description: 'Response metadata' })

export type MetaSchema = Schema.Schema.Type<typeof MetaSchema>

export const GetDriveGroupsResponseSchema = Schema.Struct({
  data: Schema.Array(DriveGroupSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['DriveGroups'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetDriveGroupsResponseSchema = Schema.Schema.Type<typeof GetDriveGroupsResponseSchema>

export const GetDriveResponseSchema = Schema.Struct({
  data: DriveSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Drives'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetDriveResponseSchema = Schema.Schema.Type<typeof GetDriveResponseSchema>

export const GetDrivesResponseSchema = Schema.Struct({
  data: Schema.Array(DriveSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Drives'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetDrivesResponseSchema = Schema.Schema.Type<typeof GetDrivesResponseSchema>

export const UnifiedFileSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    created_by: Schema.optionalKey(CreatedBySchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the file',
        jsonSchemaExamples: ['A sample image'],
      }),
    ),
    downloadable: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the current user can download this file' }),
    ),
    downstream_id: Schema.optionalKey(DownstreamIdSchema),
    id: IdSchema,
    mime_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The MIME type of the file.',
        jsonSchemaExamples: ['image/jpeg'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the file',
      jsonSchemaExamples: ['sample.jpg'],
    }),
    owner: Schema.optionalKey(OwnerSchema),
    parent_folders: Schema.optionalKey(
      Schema.Array(LinkedFolderSchema).annotate({
        description: 'The parent folders of the file, starting from the root',
      }),
    ),
    parent_folders_complete: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the list of parent folder is complete. Some connectors only return the direct parent of a file',
      }),
    ),
    path: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The full path of the file or folder (includes the file name)',
        jsonSchemaExamples: ['/Documents/sample.jpg'],
      }),
    ),
    size: Schema.optionalKey(FileSizeSchema),
    type: FileTypeSchema,
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    updated_by: Schema.optionalKey(UpdatedBySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'created_by',
        'description',
        'downloadable',
        'downstream_id',
        'id',
        'mime_type',
        'name',
        'owner',
        'parent_folders',
        'parent_folders_complete',
        'path',
        'size',
        'type',
        'updated_at',
        'updated_by',
      ].includes(key),
    ),
  ),
)

export type UnifiedFileSchema = Schema.Schema.Type<typeof UnifiedFileSchema>

export const GetFileResponseSchema = Schema.Struct({
  data: UnifiedFileSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['files'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetFileResponseSchema = Schema.Schema.Type<typeof GetFileResponseSchema>

export const GetFilesResponseSchema = Schema.Struct({
  data: Schema.Array(UnifiedFileSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['files'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetFilesResponseSchema = Schema.Schema.Type<typeof GetFilesResponseSchema>

export const GetFolderResponseSchema = Schema.Struct({
  data: FolderSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Folders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetFolderResponseSchema = Schema.Schema.Type<typeof GetFolderResponseSchema>

export const GetFoldersResponseSchema = Schema.Struct({
  data: Schema.Array(FolderSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Folders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetFoldersResponseSchema = Schema.Schema.Type<typeof GetFoldersResponseSchema>

export const SharedLinkTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    id: IdSchema,
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file',
        jsonSchemaExamples: ['sample.jpg'],
      }),
    ),
    type: Schema.optionalKey(FileTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'type'].includes(key)),
    ),
  )
  .annotate({ readOnly: true })

export type SharedLinkTargetSchema = Schema.Schema.Type<typeof SharedLinkTargetSchema>

export const SharedLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(CreatedAtSchema),
    download_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL that can be used to download the file.',
        jsonSchemaExamples: ['https://www.box.com/shared/static/rh935iit6ewrmw0unyul.jpeg'],
      }),
    ),
    expires_at: Schema.optionalKey(ExpiresAtSchema),
    password: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Optional password for the shared link.',
        writeOnly: true,
      }),
    ),
    password_protected: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicated if the shared link is password protected.',
        readOnly: true,
      }),
    ),
    scope: Schema.optionalKey(
      Schema.Literals(['public', 'company']).annotate({
        description: 'The scope of the shared link.',
        jsonSchemaExamples: ['company'],
      }),
    ),
    target: Schema.optionalKey(SharedLinkTargetSchema),
    target_id: Schema.String.annotate({
      description: 'The ID of the file or folder to link.',
      writeOnly: true,
    }),
    updated_at: Schema.optionalKey(UpdatedAtSchema),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL that can be used to view the file.',
        jsonSchemaExamples: ['https://www.box.com/s/vspke7y05sb214wjokpk'],
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'created_at',
        'download_url',
        'expires_at',
        'password',
        'password_protected',
        'scope',
        'target',
        'target_id',
        'updated_at',
        'url',
      ].includes(key),
    ),
  ),
)

export type SharedLinkSchema = Schema.Schema.Type<typeof SharedLinkSchema>

export const GetSharedLinkResponseSchema = Schema.Struct({
  data: SharedLinkSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Shared Links'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetSharedLinkResponseSchema = Schema.Schema.Type<typeof GetSharedLinkResponseSchema>

export const GetSharedLinksResponseSchema = Schema.Struct({
  data: Schema.Array(SharedLinkSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['all'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Shared Links'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetSharedLinksResponseSchema = Schema.Schema.Type<typeof GetSharedLinksResponseSchema>

export const UploadSessionSchema = Schema.StructWithRest(
  Schema.Struct({
    expires_at: Schema.optionalKey(ExpiresAtSchema),
    id: Schema.optionalKey(IdSchema),
    parallel_upload_supported: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if parts of the file can uploaded in parallel.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    part_size: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Size in bytes of each part of the file that you will upload. Uploaded parts need to be this size for the upload to be successful.',
        jsonSchemaExamples: [1000000],
        readOnly: true,
      }),
    ),
    success: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates if the upload session was completed successfully.',
        jsonSchemaExamples: [true],
        readOnly: true,
      }),
    ),
    uploaded_byte_range: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The range of bytes that was successfully uploaded.',
        jsonSchemaExamples: ['0-42'],
        readOnly: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'expires_at',
        'id',
        'parallel_upload_supported',
        'part_size',
        'success',
        'uploaded_byte_range',
      ].includes(key),
    ),
  ),
)

export type UploadSessionSchema = Schema.Schema.Type<typeof UploadSessionSchema>

export const GetUploadSessionResponseSchema = Schema.Struct({
  data: UploadSessionSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['UploadSessions'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetUploadSessionResponseSchema = Schema.Schema.Type<
  typeof GetUploadSessionResponseSchema
>

export const NotFoundResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ["Could not find widget with id: '123'"] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ not_found: { entity: 'widget', id: '123' } }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unknown Widget'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [404] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['EntityNotFoundError'],
    }),
  ),
})

export type NotFoundResponseSchema = Schema.Schema.Type<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        jsonSchemaExamples: [
          "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
        ],
      }),
      Schema.Struct({}),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Not Implemented'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unmapped Attribute'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#mappingerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [501] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['MappingError'],
    }),
  ),
})

export type NotImplementedResponseSchema = Schema.Schema.Type<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = Schema.Struct({
  example_downstream_property: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    }),
  ),
})

export type PassThroughQuerySchema = Schema.Schema.Type<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['You have reached your limit of 2000'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Payment Required'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Request Limit Reached'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#requestlimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [402] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestLimitError'],
    }),
  ),
})

export type PaymentRequiredResponseSchema = Schema.Schema.Type<typeof PaymentRequiredResponseSchema>

export const TooManyRequestsResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.Unknown),
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      jsonSchemaExamples: ['Too Many Requests'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Connector Rate Limit Error'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [429] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['ConnectorRateLimitError'],
    }),
  ),
})

export type TooManyRequestsResponseSchema = Schema.Schema.Type<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unauthorized'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Unauthorized Request'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [401] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['UnauthorizedError'],
    }),
  ),
})

export type UnauthorizedResponseSchema = Schema.Schema.Type<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ jsonSchemaExamples: ['Missing Header: x-apideck-consumer-id'] }),
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }],
      }),
    ]).annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Bad Request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid Params'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#unauthorizederror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [400] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['RequestHeadersValidationError'],
    }),
  ),
})

export type UnexpectedErrorResponseSchema = Schema.Schema.Type<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      jsonSchemaExamples: ['Unprocessable request, please verify your request headers and body.'],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      jsonSchemaExamples: ['Unprocessable Entity'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable message providing more details about the error.',
      jsonSchemaExamples: ['Invalid State'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to documentation of error type',
      jsonSchemaExamples: ['https://developers.apideck.com/errors#invalidstateerror'],
    }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.annotate({ description: 'HTTP status code', jsonSchemaExamples: [422] }),
  ),
  type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error returned',
      jsonSchemaExamples: ['InvalidStateError'],
    }),
  ),
})

export type UnprocessableResponseSchema = Schema.Schema.Type<typeof UnprocessableResponseSchema>

export const UpdateDriveGroupResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['DriveGroups'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateDriveGroupResponseSchema = Schema.Schema.Type<
  typeof UpdateDriveGroupResponseSchema
>

export const UpdateDriveResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Drives'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateDriveResponseSchema = Schema.Schema.Type<typeof UpdateDriveResponseSchema>

export const UpdateFileRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the file.',
        jsonSchemaExamples: ['Renamed PDF Document'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the file.',
        jsonSchemaExamples: ['New Name.pdf'],
      }),
    ),
    parent_folder_id: Schema.optionalKey(ParentFolderIdSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'name', 'parent_folder_id'].includes(key)),
  ),
)

export type UpdateFileRequestSchema = Schema.Schema.Type<typeof UpdateFileRequestSchema>

export const UpdateFileResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['files'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['google-drive'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateFileResponseSchema = Schema.Schema.Type<typeof UpdateFileResponseSchema>

export const UpdateFolderRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the folder.',
        jsonSchemaExamples: ['My Personal Documents'],
      }),
    ),
    id: Schema.optionalKey(IdSchema),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the folder.',
        jsonSchemaExamples: ['Documents'],
      }),
    ),
    parent_folder_id: Schema.optionalKey(ParentFolderIdSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'name', 'parent_folder_id'].includes(key),
    ),
  ),
)

export type UpdateFolderRequestSchema = Schema.Schema.Type<typeof UpdateFolderRequestSchema>

export const UpdateFolderResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Folders'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['undefined'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateFolderResponseSchema = Schema.Schema.Type<typeof UpdateFolderResponseSchema>

export const UpdateSharedLinkResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['update'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['Shared Links'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateSharedLinkResponseSchema = Schema.Schema.Type<
  typeof UpdateSharedLinkResponseSchema
>

export const UpdateUploadSessionResponseSchema = Schema.Struct({
  data: UnifiedIdSchema,
  operation: Schema.String.annotate({
    description: 'Operation performed',
    jsonSchemaExamples: ['one'],
  }),
  resource: Schema.String.annotate({
    description: 'Unified API resource name',
    jsonSchemaExamples: ['UploadSessions'],
  }),
  service: Schema.String.annotate({
    description: 'Apideck ID of service provider',
    jsonSchemaExamples: ['dropbox'],
  }),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type UpdateUploadSessionResponseSchema = Schema.Schema.Type<
  typeof UpdateUploadSessionResponseSchema
>

export const WebhookEventSchema = Schema.Struct({
  ...Schema.Struct({
    entity_id: Schema.optionalKey(
      Schema.String.annotate({
        description: "The service provider's ID of the entity that triggered this event",
        jsonSchemaExamples: ['123456ASDF'],
      }),
    ),
    entity_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type entity that triggered this event',
        jsonSchemaExamples: ['Company'],
      }),
    ),
    entity_url: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The url to retrieve entity detail.',
        jsonSchemaExamples: ['https://unify.apideck.com/crm/contacts/123456'],
      }),
    ),
    event_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique reference to this request event',
        jsonSchemaExamples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      }),
    ),
    execution_attempt: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The current count this request event has been attempted',
        jsonSchemaExamples: [2],
      }),
    ),
    occurred_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'ISO Datetime for when the original event occurred',
        jsonSchemaExamples: ['2021-10-01T03:14:55.419Z'],
      }),
    ),
    service_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Service provider identifier',
        jsonSchemaExamples: ['close'],
      }),
    ),
  }).fields,
  ...Schema.Struct({ event_type: Schema.optionalKey(FileStorageEventTypeSchema) }).fields,
})

export type WebhookEventSchema = Schema.Schema.Type<typeof WebhookEventSchema>
