import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ArchiveSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represents an archive.',
      examples: ['12345'],
    }),
    type: Type.Literal('archive', {
      description: 'The value is always `archive`.',
      examples: ['archive'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The name of the archive.\n\nThe following restrictions to the archive name apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.',
      examples: ['Archive'],
    }),
    size: Type.Integer({ description: 'The size of the archive in bytes.', examples: [123456789] }),
    description: Type.Union([
      Type.String({
        minLength: 0,
        maxLength: 255,
        description: 'The description of the archive.',
        examples: ['This is an archive for important documents.'],
      }),
      Type.Null(),
    ]),
    owned_by: Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier that represents a user who owns the archive.',
          examples: ['12345'],
        }),
        type: Type.String({ description: 'The value is always `user`.', examples: ['user'] }),
      },
      {
        description:
          'The part of an archive API response that describes the user who owns the archive.',
        examples: [{ id: '12345', type: 'user' }],
      },
    ),
  },
  {
    ref: 'Archive',
    description:
      'An archive is a folder dedicated to storing content that is\nredundant, outdated, or trivial. Content in an archive is not accessible to its\nowner and collaborators.\nTo use this feature, you must request GCM scope for your Box application.',
  },
)

export type Archive = Static<typeof ArchiveSchema>

export const ArchivesSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(ArchiveSchema, {
          description: 'A list in which each entry represents an archive object.',
        }),
      ),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'Archives', description: 'A list of archives.' },
)

export type Archives = Static<typeof ArchivesSchema>

export const ClientErrorSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('error', {
        description: 'The value will always be `error`.',
        examples: ['error'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP status of the response.', examples: [400] }),
    ),
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('created'),
          Type.Literal('accepted'),
          Type.Literal('no_content'),
          Type.Literal('redirect'),
          Type.Literal('not_modified'),
          Type.Literal('bad_request'),
          Type.Literal('unauthorized'),
          Type.Literal('forbidden'),
          Type.Literal('not_found'),
          Type.Literal('method_not_allowed'),
          Type.Literal('conflict'),
          Type.Literal('precondition_failed'),
          Type.Literal('too_many_requests'),
          Type.Literal('internal_server_error'),
          Type.Literal('unavailable'),
          Type.Literal('item_name_invalid'),
          Type.Literal('insufficient_scope'),
        ],
        { description: 'A Box-specific error code.', examples: ['item_name_invalid'] },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description: 'A short message describing the error.',
        examples: ['Method Not Allowed'],
      }),
    ),
    context_info: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), {
          description:
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
          examples: [{ message: 'Something went wrong' }],
        }),
        Type.Null(),
      ]),
    ),
    help_url: Type.Optional(
      Type.String({
        description: 'A URL that links to more information about why this error occurred.',
        examples: [
          'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        ],
      }),
    ),
    request_id: Type.Optional(
      Type.String({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      }),
    ),
  },
  { ref: 'ClientError', description: 'A generic error.' },
)

export type ClientError = Static<typeof ClientErrorSchema>

export const CollaborationPermissionsSchema = Type.Object(
  {
    is_co_owner_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The co-owner role is enabled for collaboration.',
        examples: [true],
      }),
    ),
    is_editor_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The editor role is enabled for collaboration.',
        examples: [true],
      }),
    ),
    is_previewer_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The previewer role is enabled for collaboration.',
        examples: [true],
      }),
    ),
    is_previewer_uploader_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The previewer uploader role is enabled for collaboration.',
        examples: [true],
      }),
    ),
    is_uploader_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The uploader role is enabled for collaboration.',
        examples: [true],
      }),
    ),
    is_viewer_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The viewer role is enabled for collaboration.',
        examples: [true],
      }),
    ),
    is_viewer_uploader_role_enabled: Type.Optional(
      Type.Boolean({
        description: 'The viewer uploader role is enabled for collaboration.',
        examples: [true],
      }),
    ),
  },
  { ref: 'CollaborationPermissions', description: 'The collaboration permissions.' },
)

export type CollaborationPermissions = Static<typeof CollaborationPermissionsSchema>

export const CustomSessionDurationGroupItemSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Group ID (numerical).', examples: ['1234'] })),
    name: Type.Optional(Type.String({ description: 'Group Name.', examples: ['Group Name'] })),
  },
  { ref: 'CustomSessionDurationGroupItem', description: 'A custom session duration group item.' },
)

export type CustomSessionDurationGroupItem = Static<typeof CustomSessionDurationGroupItemSchema>

export const DocGenBatchBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represents a Box Doc Gen batch.',
      examples: ['12345'],
    }),
    type: Type.Literal('docgen_batch', {
      description: 'The value will always be `docgen_batch`.',
      examples: ['docgen_batch'],
    }),
  },
  {
    ref: 'DocGenBatch--Base',
    description:
      'The basic representation of a Box Doc Gen batch object. A Box Doc Gen batch contains one or more Box Doc Gen jobs.',
  },
)

export type DocGenBatchBase = Static<typeof DocGenBatchBaseSchema>

export const FileReferenceSchema = Type.Object(
  {
    type: Type.Literal('file', {
      description: 'The value will always be `file`.',
      examples: ['file'],
    }),
    id: Type.String({ description: 'ID of the object.', examples: ['42037322'] }),
  },
  { ref: 'FileReference', description: 'File reference.' },
)

export type FileReference = Static<typeof FileReferenceSchema>

export const FileVersionBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represent a file version.',
      examples: ['12345'],
    }),
    type: Type.Literal('file_version', {
      description: 'The value will always be `file_version`.',
      examples: ['file_version'],
    }),
  },
  {
    ref: 'FileVersion--Base',
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export type FileVersionBase = Static<typeof FileVersionBaseSchema>

export const DocGenDocumentGenerationDataSchema = Type.Object(
  {
    generated_file_name: Type.String({
      description: 'File name of the output file.',
      examples: ['New_Template'],
    }),
    user_input: Type.Record(Type.String(), Type.Any(), { examples: [{ name: 'Aaron Levie' }] }),
    external_id: Type.Optional(
      Type.String({
        maxLength: 36,
        description:
          'An optional identifier supplied by the caller for this Box Doc Gen job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        examples: ['111222_externalID'],
      }),
    ),
  },
  {
    ref: 'DocGenDocumentGenerationData',
    description: 'The schema for for creating a Box Doc Gen job request.',
  },
)

export type DocGenDocumentGenerationData = Static<typeof DocGenDocumentGenerationDataSchema>

export const DocGenBatchCreateRequestSchema = Type.Object(
  {
    file: Type.Intersect([
      FileReferenceSchema,
      Type.Any({ description: 'A Box Doc Gen template that is used to generate the document.' }),
    ]),
    file_version: Type.Optional(
      Type.Intersect([
        FileVersionBaseSchema,
        Type.Any({ description: 'File version of a template.' }),
      ]),
    ),
    input_source: Type.String({
      description:
        'Source of input. The value has to be `api` for all the API-based document generation requests.',
      examples: ['api'],
    }),
    destination_folder: Type.Intersect([
      Type.Object(
        {
          type: Type.Literal('folder', {
            description: 'The value will always be `folder`.',
            examples: ['folder'],
          }),
          id: Type.String({ description: 'ID of the folder.', examples: ['42037322'] }),
        },
        { description: 'Folder reference.' },
      ),
      Type.Any({ description: 'Destination folder for the generated files.' }),
    ]),
    output_type: Type.String({ description: 'Type of the output file.', examples: ['docx'] }),
    document_generation_data: Type.Array(DocGenDocumentGenerationDataSchema),
  },
  {
    ref: 'DocGenBatchCreateRequest',
    description: 'The schema for creating a Box Doc Gen job batch request.',
  },
)

export type DocGenBatchCreateRequest = Static<typeof DocGenBatchCreateRequestSchema>

export const DocGenJobBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier that represent a Box Doc Gen job.',
      examples: ['12345'],
    }),
    type: Type.Literal('docgen_job', {
      description: 'The value will always be `docgen_job`.',
      examples: ['docgen_job'],
    }),
  },
  { ref: 'DocGenJob--Base', description: 'The basic representation of a Box Doc Gen job.' },
)

export type DocGenJobBase = Static<typeof DocGenJobBaseSchema>

export const DocGenJobSchema = Type.Intersect(
  [
    DocGenJobBaseSchema,
    Type.Object({
      external_id: Type.Optional(
        Type.String({
          maxLength: 36,
          description:
            'An optional identifier supplied by the caller when the Box Doc Gen\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
          examples: ['111222_externalID'],
        }),
      ),
      batch: Type.Optional(
        Type.Intersect([
          DocGenBatchBaseSchema,
          Type.Any({ description: 'Box Doc Gen batch that the job belongs to.' }),
        ]),
      ),
      template_file: Type.Optional(
        Type.Intersect([
          FileReferenceSchema,
          Type.Any({ description: 'Box Doc Gen template used in the job.' }),
        ]),
      ),
      template_file_version: Type.Optional(
        Type.Intersect([
          FileVersionBaseSchema,
          Type.Any({ description: 'File version of a template.' }),
        ]),
      ),
      output_file: Type.Optional(
        Type.Intersect([
          Type.Union([
            FileReferenceSchema,
            Type.Union([
              Type.Object(
                {},
                {
                  additionalProperties: false,
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              Type.Null(),
            ]),
          ]),
          Type.Any({
            description:
              'The output file of the job. This property is `null` until the job is completed.',
          }),
        ]),
      ),
      output_file_version: Type.Optional(
        Type.Intersect([
          Type.Union([
            FileVersionBaseSchema,
            Type.Union([
              Type.Object(
                {},
                {
                  additionalProperties: false,
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              Type.Null(),
            ]),
          ]),
          Type.Any({
            description:
              'File version of the output file. This property is `null` until the job is completed.',
          }),
        ]),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('submitted'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('completed_with_error'),
            Type.Literal('pending'),
          ],
          { description: 'Status of the job.', examples: ['completed'] },
        ),
      ),
      output_type: Type.Optional(
        Type.String({ description: 'Type of the generated file.', examples: ['docx'] }),
      ),
      failures: Type.Optional(
        Type.Union([
          Type.Object(
            {
              errors: Type.Array(Type.String(), {
                description: 'A list of errors that occurred during document generation.',
                examples: [["The tag 'customer_name' was not provided in the input data."]],
              }),
              warnings: Type.Array(Type.String(), {
                description: 'A list of warnings that occurred during document generation.',
                examples: [["The tag 'optional_field' was provided but not used in the template."]],
              }),
            },
            { description: 'Errors and warnings that occurred during document generation.' },
          ),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'DocGenJob', description: 'A standard representation of a Box Doc Gen job.' },
)

export type DocGenJob = Static<typeof DocGenJobSchema>

export const UserBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this user.',
      examples: ['11446498'],
    }),
    type: Type.Literal('user', {
      description: 'The value will always be `user`.',
      examples: ['user'],
    }),
  },
  {
    ref: 'User--Base',
    description: 'A mini representation of a user, used when\nnested within another resource.',
  },
)

export type UserBase = Static<typeof UserBaseSchema>

export const EnterpriseReferenceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for this enterprise.',
        examples: ['1910967'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('enterprise', {
        description: 'The value will always be `enterprise`.',
        examples: ['enterprise'],
      }),
    ),
  },
  {
    ref: 'EnterpriseReference',
    description: 'A reference to an enterprise, used when\nnested within another resource.',
  },
)

export type EnterpriseReference = Static<typeof EnterpriseReferenceSchema>

export const DocGenJobFullSchema = Type.Intersect(
  [
    DocGenJobSchema,
    Type.Object({
      created_at: Type.Optional(
        Type.String({
          description: 'Time of job creation.',
          examples: ['2022-05-11T10:56:11-07:00'],
          readOnly: true,
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([UserBaseSchema, Type.Any({ description: 'User who created the job.' })]),
      ),
      enterprise: Type.Optional(
        Type.Intersect([
          EnterpriseReferenceSchema,
          Type.Any({ description: 'ID of the enterprise.' }),
        ]),
      ),
      source: Type.Optional(
        Type.String({ description: 'Source of the request.', examples: ['api'], readOnly: true }),
      ),
    }),
  ],
  { ref: 'DocGenJob--Full', description: 'A full representation of a Box Doc Gen job.' },
)

export type DocGenJobFull = Static<typeof DocGenJobFullSchema>

export const DocGenJobsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(DocGenJobSchema, { description: 'List of jobs.' })),
    }),
  ],
  {
    ref: 'DocGenJobs',
    description: 'A list of Box Doc Gen jobs with a standard set of parameters.',
  },
)

export type DocGenJobs = Static<typeof DocGenJobsSchema>

export const DocGenJobsFullSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(DocGenJobFullSchema, { description: 'List of jobs.' })),
    }),
  ],
  {
    ref: 'DocGenJobs--Full',
    description: 'A list of Box Doc Gen jobs with a full set of parameters.',
  },
)

export type DocGenJobsFull = Static<typeof DocGenJobsFullSchema>

export const DocGenTagSchema = Type.Object(
  {
    tag_content: Type.String({
      description: 'The content of the tag.',
      examples: ['{{item.name}}'],
      readOnly: true,
    }),
    tag_type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('arithmetic'),
        Type.Literal('conditional'),
        Type.Literal('for-loop'),
        Type.Literal('table-loop'),
        Type.Literal('image'),
      ],
      { description: 'Type of the tag.', examples: ['text'], readOnly: true },
    ),
    json_paths: Type.Array(Type.String({ examples: ['products.name'], readOnly: true }), {
      description: 'List of the paths.',
      examples: [['products', 'products.name']],
      readOnly: true,
    }),
  },
  { ref: 'DocGenTag', description: 'A Box Doc Gen template tag object.' },
)

export type DocGenTag = Static<typeof DocGenTagSchema>

export const DocGenTagsSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(Type.Array(DocGenTagSchema, { description: 'List of tags.' })),
    }),
  ],
  { ref: 'DocGenTags', description: 'A list of Box Doc Gen tags.' },
)

export type DocGenTags = Static<typeof DocGenTagsSchema>

export const DocGenTagsProcessingMessageSchema = Type.Object(
  {
    message: Type.String({
      description: 'A message informing the user that document tags are still being processed.',
      examples: ['Processing tags for this file.'],
      readOnly: true,
    }),
  },
  {
    ref: 'DocGenTagsProcessingMessage',
    description: 'A message informing the user that document tags are still being processed.',
  },
)

export type DocGenTagsProcessingMessage = Static<typeof DocGenTagsProcessingMessageSchema>

export const DocGenTemplateBaseSchema = Type.Object(
  {
    file: Type.Optional(
      Type.Intersect([
        FileReferenceSchema,
        Type.Any({ description: 'Enable the file to generate a document from.' }),
      ]),
    ),
  },
  {
    ref: 'DocGenTemplate--Base',
    description:
      'A base representation of a Box Doc Gen template, used when\nnested within another resource.',
  },
)

export type DocGenTemplateBase = Static<typeof DocGenTemplateBaseSchema>

export const DocGenTemplateSchema = Type.Intersect(
  [
    DocGenTemplateBaseSchema,
    Type.Object({
      file_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The name of the template.',
            examples: ['Official contract'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'DocGenTemplate', description: 'A Box Doc Gen template object.' },
)

export type DocGenTemplate = Static<typeof DocGenTemplateSchema>

export const DocGenTemplateCreateRequestSchema = Type.Object(
  {
    file: Type.Intersect([
      FileReferenceSchema,
      Type.Any({
        description: 'Marks the file as a Box Doc Gen template to generate the document from.',
      }),
    ]),
  },
  {
    ref: 'DocGenTemplateCreateRequest',
    description: 'The schema for marking document as Box Doc Gen template.',
  },
)

export type DocGenTemplateCreateRequest = Static<typeof DocGenTemplateCreateRequestSchema>

export const DocGenTemplatesSchema = Type.Intersect(
  [
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
        prev_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the previous page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    Type.Object({
      entries: Type.Optional(
        Type.Array(DocGenTemplateSchema, { description: 'A list of templates.' }),
      ),
    }),
  ],
  { ref: 'DocGenTemplates', description: 'List of Box Doc Gen templates.' },
)

export type DocGenTemplates = Static<typeof DocGenTemplatesSchema>

export const EnterpriseConfigurationItemSchema = Type.Object(
  {
    is_used: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether a configuration is used for a given enterprise.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'EnterpriseConfigurationItem',
    description: 'The basic data included in each enterprise configuration response object.',
  },
)

export type EnterpriseConfigurationItem = Static<typeof EnterpriseConfigurationItemSchema>

export const EnterpriseConfigurationItemBooleanSchema = Type.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    Type.Object({
      value: Type.Optional(
        Type.Union([
          Type.Boolean({
            description: 'The value of the enterprise configuration as a boolean.',
            examples: [true],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'EnterpriseConfigurationItemBoolean',
    description: 'An enterprise configuration item with a boolean type value.',
  },
)

export type EnterpriseConfigurationItemBoolean = Static<
  typeof EnterpriseConfigurationItemBooleanSchema
>

export const EnterpriseConfigurationItemStringSchema = Type.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    Type.Object({
      value: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The value of the enterprise configuration as a string.',
            examples: ['value of configuration'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'EnterpriseConfigurationItemString',
    description: 'An enterprise configuration item with a string type value.',
  },
)

export type EnterpriseConfigurationItemString = Static<
  typeof EnterpriseConfigurationItemStringSchema
>

export const EnterpriseConfigurationItemIntegerSchema = Type.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    Type.Object({
      value: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The value of the enterprise configuration as an integer.',
            examples: [1234],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  {
    ref: 'EnterpriseConfigurationItemInteger',
    description: 'An enterprise configuration item with a integer type value.',
  },
)

export type EnterpriseConfigurationItemInteger = Static<
  typeof EnterpriseConfigurationItemIntegerSchema
>

export const ExternalCollabSecuritySettingsSchema = Type.Object(
  {
    denylist_domains: Type.Optional(
      Type.Array(Type.String({ examples: ['example.com'] }), {
        description:
          'List of domains that are not allowed for external collaboration. Applies if state is `denylist`.',
        examples: [['example.com']],
      }),
    ),
    denylist_emails: Type.Optional(
      Type.Array(Type.String({ examples: ['spam@example.com'] }), {
        description:
          'List of email addresses that are not allowed for external collaboration. Applies if state is `denylist`.',
        examples: [['spam@example.com']],
      }),
    ),
    allowlist_domains: Type.Optional(
      Type.Array(Type.String({ examples: ['example.com'] }), {
        description:
          'List of domains that are allowed for external collaboration. Applies if state is `allowlist`.',
        examples: [['example.com']],
      }),
    ),
    allowlist_emails: Type.Optional(
      Type.Array(Type.String({ examples: ['mail@example.com'] }), {
        description:
          'List of email addresses that are allowed for external collaboration. Applies if state is `allowlist`.',
        examples: [['mail@example.com']],
      }),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The state of the external collaboration security settings. Possible values include `enabled`, `disabled`, `allowlist`, and `denylist`.',
          examples: ['enabled'],
        }),
        Type.Null(),
      ]),
    ),
    scheduled_status: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The status of the scheduling to apply external collaboration security settings. Possible values include `in_progress`, `scheduled`, `completed`, `failed`, and `scheduled_immediate`.',
          examples: ['inprogress'],
        }),
        Type.Null(),
      ]),
    ),
    scheduled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Scheduled at.',
          examples: ['2012-12-12T10:53:43-08:00'],
        }),
        Type.Null(),
      ]),
    ),
    factor_type_settings: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Factor type for the external collaborators authentication. Possible values include `totp`, `any`, or `unknown`.',
          examples: ['totp'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ExternalCollabSecuritySettings',
    description: 'External collaboration security settings.',
  },
)

export type ExternalCollabSecuritySettings = Static<typeof ExternalCollabSecuritySettingsSchema>

export const KeysafeSettingsSchema = Type.Object(
  {
    keysafe_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether KeySafe addon is enabled for the enterprise.',
        examples: [true],
      }),
    ),
    cloud_provider: Type.Optional(
      Type.Union([
        Type.String({ description: 'The cloud provider.', examples: [''] }),
        Type.Null(),
      ]),
    ),
    key_id: Type.Optional(
      Type.Union([Type.String({ description: 'The key ID.', examples: ['1234'] }), Type.Null()]),
    ),
    account_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The account ID.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
    location_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The location ID.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
    project_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The project ID.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
    keyring_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The key ring ID.', examples: ['1234'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'KeysafeSettings', description: 'The KeySafe settings.' },
)

export type KeysafeSettings = Static<typeof KeysafeSettingsSchema>

export const EnterpriseConfigurationSecuritySchema = Type.Object(
  {
    is_managed_user_signup_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Determines if users are allowed to sign up on their own.' }),
      ]),
    ),
    is_managed_user_signup_notification_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Determines if users must sign up with your corporate email.' }),
      ]),
    ),
    is_managed_user_signup_corporate_email_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'When enabled, admin are emailed when new users are added.' }),
      ]),
    ),
    is_new_user_notification_daily_digest_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Depends on `is_managed_user_signup_corporate_email_enabled`. A true value represents `In daily summary emails`. A false value represents `Immediately`.',
        }),
      ]),
    ),
    is_managed_user_email_change_disabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description: 'When enabled, prevents users from changing their primary email address.',
        }),
      ]),
    ),
    is_multi_factor_auth_required: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if multi-factor authentication is required for all managed users.',
        }),
      ]),
    ),
    is_weak_password_prevention_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'When enabled, prevents common words / email address to be used in a password.',
        }),
      ]),
    ),
    is_password_leak_detection_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables exposed password detection.' }),
      ]),
    ),
    last_password_reset_at: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Object({
          value: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'When an enterprise password reset was last applied.',
                examples: ['2012-12-12T10:53:43-08:00'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ]),
    ),
    is_password_request_notification_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'When enabled, admins are notified when users request a forget password email.',
        }),
      ]),
    ),
    is_password_change_notification_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description: 'When enabled, admins are notified when users change passwords in Settings.',
        }),
      ]),
    ),
    is_strong_password_for_ext_collab_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Requires strong passwords for External Collaborators.' }),
      ]),
    ),
    is_managed_user_migration_disabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description: 'Disables users from being migrated in or out of the enterprise.',
        }),
      ]),
    ),
    join_link: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_url` is not used.',
        }),
      ]),
    ),
    join_url: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_link` is not used.',
        }),
      ]),
    ),
    failed_login_attempts_to_trigger_admin_notification: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({
          description: 'Number of failed login attempts before the primary admin is notified.',
        }),
      ]),
    ),
    password_min_length: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'Minimum number of characters required for passwords.' }),
      ]),
    ),
    password_min_uppercase_characters: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'Minimum number of upper case characters required in passwords.' }),
      ]),
    ),
    password_min_numeric_characters: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'Minimum number of numbers required in passwords.' }),
      ]),
    ),
    password_min_special_characters: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'Minimum number of symbols required in passwords.' }),
      ]),
    ),
    password_reset_frequency: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'Determines if users must reset their passwords every specified time period.',
        }),
      ]),
    ),
    previous_password_reuse_limit: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'Number of previous passwords users are prevented from using.' }),
      ]),
    ),
    session_duration: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'Value indicating time from the last activity a user can remain logged in without activity before being logged out.',
        }),
      ]),
    ),
    external_collab_multi_factor_auth_settings: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({ description: 'External Collaborators multi-factor authentication settings.' }),
        Type.Object({
          value: Type.Optional(
            Type.Intersect([
              Type.Union([
                ExternalCollabSecuritySettingsSchema,
                Type.Union([
                  Type.Object(
                    {},
                    {
                      additionalProperties: false,
                      description: 'The definition for a null schema type in OpenAPI `3.0`.',
                    },
                  ),
                  Type.Null(),
                ]),
              ]),
              Type.Any({ description: 'External collab security settings.' }),
            ]),
          ),
        }),
      ]),
    ),
    keysafe: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Object({
          value: Type.Optional(
            Type.Intersect([
              Type.Union([
                KeysafeSettingsSchema,
                Type.Union([
                  Type.Object(
                    {},
                    {
                      additionalProperties: false,
                      description: 'The definition for a null schema type in OpenAPI `3.0`.',
                    },
                  ),
                  Type.Null(),
                ]),
              ]),
              Type.Any({ description: 'Keysafe settings.' }),
            ]),
          ),
        }),
      ]),
    ),
    is_custom_session_duration_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables custom session duration for select users.' }),
      ]),
    ),
    custom_session_duration_value: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'Value indicating duration users from specified groups can remain logged in without activity before being logged out.',
        }),
      ]),
    ),
    custom_session_duration_groups: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({ description: 'Groups for custom session duration.' }),
        Type.Object({ value: Type.Optional(Type.Array(CustomSessionDurationGroupItemSchema)) }),
      ]),
    ),
    multi_factor_auth_type: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description: 'Managed Users multi-factor authentication requirement method type.',
        }),
      ]),
    ),
    enforced_mfa_frequency: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({
          description:
            'Managed Users multi-factor authentication frequency. The default authentication frequency is set to 30 days, with authentication time calculated from the most recent successful MFA login.',
        }),
        Type.Object({
          value: Type.Optional(
            Type.Object({
              days: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description:
                      'Number of days before the user is required to authenticate again.',
                    examples: [30],
                  }),
                  Type.Null(),
                ]),
              ),
              hours: Type.Optional(
                Type.Union([
                  Type.Integer({
                    description:
                      'Number of hours before the user is required to authenticate again.',
                    examples: [24],
                  }),
                  Type.Null(),
                ]),
              ),
            }),
          ),
        }),
      ]),
    ),
  },
  {
    ref: 'EnterpriseConfigurationSecurity',
    description: 'The enterprise configuration for the security category.',
  },
)

export type EnterpriseConfigurationSecurity = Static<typeof EnterpriseConfigurationSecuritySchema>

export const UserOrGroupReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('group')], {
        description: 'The type `user` or `group`.',
        examples: ['user'],
      }),
    ),
    id: Type.Optional(
      Type.String({ description: 'The identifier of the user or group.', examples: ['12345'] }),
    ),
  },
  { ref: 'UserOrGroupReference', description: 'A reference to a user or group.' },
)

export type UserOrGroupReference = Static<typeof UserOrGroupReferenceSchema>

export const EnterpriseFeatureSettingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The identifier of the enterprise feature setting.',
          examples: ['eyJlbnRlcnByaXNlSWQiOiIxMTExNDQyNzY3IiwiZmVhdHVyZUlkIjoiY2FudmFzIn0='],
        }),
        Type.Null(),
      ]),
    ),
    feature: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.Union([
              Type.String({ description: 'The identifier of the feature.', examples: ['canvas'] }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The feature.' },
      ),
    ),
    state: Type.Optional(
      Type.Union([
        Type.String({ description: 'The state of the feature.', examples: ['enabled'] }),
        Type.Null(),
      ]),
    ),
    can_configure: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the feature can be configured.', examples: [true] }),
        Type.Null(),
      ]),
    ),
    is_configured: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether the feature is configured.', examples: [true] }),
        Type.Null(),
      ]),
    ),
    allowlist: Type.Optional(
      Type.Union([
        Type.Array(UserOrGroupReferenceSchema, {
          description:
            'Enterprise feature setting is enabled for only this set of users and groups.',
        }),
        Type.Null(),
      ]),
    ),
    denylist: Type.Optional(
      Type.Union([
        Type.Array(UserOrGroupReferenceSchema, {
          description:
            'Enterprise feature setting is enabled for everyone except this set of users and groups.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EnterpriseFeatureSetting', description: 'An enterprise feature setting.' },
)

export type EnterpriseFeatureSetting = Static<typeof EnterpriseFeatureSettingSchema>

export const EnterpriseFeatureSettingsItemSchema = Type.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    Type.Any({ description: 'The enterprise feature settings.' }),
    Type.Object({ value: Type.Optional(EnterpriseFeatureSettingSchema) }),
  ],
  { ref: 'EnterpriseFeatureSettingsItem', description: 'An enterprise feature settings item.' },
)

export type EnterpriseFeatureSettingsItem = Static<typeof EnterpriseFeatureSettingsItemSchema>

export const SharedLinkPermissionsSchema = Type.Object(
  {
    shared_links_option: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The selected option for shared links permissions.',
          examples: ['settings_shared_link_preview'],
        }),
        Type.Null(),
      ]),
    ),
    default_shared_link_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The default shared link type.',
          examples: ['settings_default_shared_link_preview'],
        }),
        Type.Null(),
      ]),
    ),
    notes_shared_link_option: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The selected option for notes shared links permissions.',
          examples: ['settings_notes_option_to_edit'],
        }),
        Type.Null(),
      ]),
    ),
    default_notes_shared_link_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The default notes shared link type.',
          examples: ['settings_default_notes_shared_link_to_edit'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SharedLinkPermissions', description: 'The shared link permissions for the enterprise.' },
)

export type SharedLinkPermissions = Static<typeof SharedLinkPermissionsSchema>

export const ListUserSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The ID of the user.', examples: [1234] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the user.', examples: ['John Doe'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'The email of the user.', examples: ['johndoe@box.com'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ListUser', description: 'A user in allowlist or denylist.' },
)

export type ListUser = Static<typeof ListUserSchema>

export const EnterpriseConfigurationContentAndSharingSchema = Type.Object(
  {
    enterprise_feature_settings: Type.Optional(Type.Array(EnterpriseFeatureSettingsItemSchema)),
    sharing_item_type: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description: 'The selected option for the type of items that sharing is enable for.',
        }),
      ]),
    ),
    shared_link_company_definition: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'The definition of the company for shared links (such as `enterprise_id`, `users_with_email_domain`).',
        }),
      ]),
    ),
    shared_link_access: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'The selected option for who has access to shared links.' }),
      ]),
    ),
    shared_link_default_access: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'The selected option for the access level of shared links.' }),
      ]),
    ),
    shared_link_default_permissions_selected: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({ description: 'The permissions selected for shared links for each type.' }),
        Type.Object({ value: Type.Optional(SharedLinkPermissionsSchema) }),
      ]),
    ),
    is_open_custom_urls_disabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Disables custom shared link URLs for public access.' }),
      ]),
    ),
    is_custom_domain_hidden_in_shared_link: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Hides the custom domain in shared links.' }),
      ]),
    ),
    collaboration_permissions: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Object({ value: Type.Optional(CollaborationPermissionsSchema) }),
      ]),
    ),
    default_collaboration_role: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'The current default collaboration role.' }),
      ]),
    ),
    is_invite_privilege_restricted: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Restrict invites to only admin, folder owners, and co-owners.' }),
      ]),
    ),
    collaboration_restrictions: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({ description: 'The collaboration restrictions for the enterprise.' }),
        Type.Object({
          value: Type.Optional(
            Type.Array(
              Type.String({
                description:
                  'The collaboration restriction. Possible values: `internal`, `external`.',
                examples: ['internal'],
              }),
              { examples: [['internal']] },
            ),
          ),
        }),
      ]),
    ),
    is_collaborator_invite_links_disabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Disables users to invite collaborators using invite links.' }),
      ]),
    ),
    is_invite_group_collaborator_disabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Disables users to invite group collaborators.' }),
      ]),
    ),
    is_ownership_transfer_restricted: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Prevents ownership transfer to external users.' }),
      ]),
    ),
    external_collaboration_status: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({
          description:
            'The external collaboration status.\nPossible values: `enable_external_collaboration`, `limit_collaboration_to_allowlisted_domains`, `limit_collaboration_to_users_within_enterprise`.',
        }),
        Type.Object({
          value: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The external collaboration status.',
                examples: ['enable_external_collaboration'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ]),
    ),
    external_collaboration_allowlist_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({ description: 'The external collaboration allowlist users.' }),
        Type.Object({ value: Type.Optional(Type.Array(ListUserSchema)) }),
      ]),
    ),
    is_watermarking_enterprise_feature_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables watermarking enterprise feature.' }),
      ]),
    ),
    is_root_content_creation_restricted: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Only admins can create and delete first-level folders, files, and bookmarks.',
        }),
      ]),
    ),
    is_tag_creation_restricted: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Only selected users can create tags.' }),
      ]),
    ),
    tag_creation_restriction: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'The selected option for tag creation restriction.' }),
      ]),
    ),
    is_email_uploads_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables email uploads.' }),
      ]),
    ),
    is_custom_settings_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables custom settings.' }),
      ]),
    ),
    is_forms_login_required: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Require uploaders to log in with a Box account for Forms.' }),
      ]),
    ),
    is_forms_branding_default_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Company brand color and logo defaults to Logo for use on Brand Color for Forms.',
        }),
      ]),
    ),
    is_cc_free_trial_active: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Indicates if the enterprise is on a free trial.' }),
      ]),
    ),
    is_file_request_editors_allowed: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Indicates if editors are allowed for file requests feature.' }),
      ]),
    ),
    is_file_request_branding_default_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Company brand color and logo defaults to Logo for use on Brand Color for File Requests.',
        }),
      ]),
    ),
    is_file_request_login_required: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description: 'Require uploaders to log in with a Box account for File Requests.',
        }),
      ]),
    ),
    is_shared_links_expiration_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables shared links expiration.' }),
      ]),
    ),
    shared_links_expiration_days: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'The expiration time for shared links.' }),
      ]),
    ),
    is_public_shared_links_expiration_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables public shared links expiration.' }),
      ]),
    ),
    public_shared_links_expiration_days: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'The expiration time for public shared links.' }),
      ]),
    ),
    shared_expiration_target: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description: 'The selected option of types for applying shared link expiration.',
        }),
      ]),
    ),
    is_shared_links_expiration_notification_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables shared links expiration notification.' }),
      ]),
    ),
    shared_links_expiration_notification_days: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'The number of days before expiration to notify users.' }),
      ]),
    ),
    is_shared_links_expiration_notification_prevented: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description: 'Prevents users from disabling shared links expiration notification.',
        }),
      ]),
    ),
    is_auto_delete_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables auto delete.' }),
      ]),
    ),
    auto_delete_days: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'The number of days before auto delete.' }),
      ]),
    ),
    is_auto_delete_expiration_modification_prevented: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Prevents users from modifying auto delete expiration.' }),
      ]),
    ),
    auto_delete_target: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'The selected option of types for applying auto delete.' }),
      ]),
    ),
    is_collaboration_expiration_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables collaboration expiration.' }),
      ]),
    ),
    collaboration_expiration_days: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({ description: 'The number of days before collaboration expiration.' }),
      ]),
    ),
    is_collaboration_expiration_modification_prevented: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Prevents users from modifying collaboration expiration.' }),
      ]),
    ),
    is_collaboration_expiration_notification_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Enables collaboration expiration notification.' }),
      ]),
    ),
    collaboration_expiration_target: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description: 'The selected option of types for applying collaboration expiration.',
        }),
      ]),
    ),
    trash_auto_clear_time: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({
          description: 'The time before items are permanently deleted from the trash in seconds.',
        }),
      ]),
    ),
    permanent_deletion_access: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'The selected option for who can delete items from the trash.' }),
      ]),
    ),
    permanent_deletion_allowlist_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({
          description: 'The allowlist users for permanently deleting items from the trash.',
        }),
        Type.Object({ value: Type.Optional(Type.Array(ListUserSchema)) }),
      ]),
    ),
  },
  {
    ref: 'EnterpriseConfigurationContentAndSharing',
    description: 'The enterprise configuration for the content and sharing category.',
  },
)

export type EnterpriseConfigurationContentAndSharing = Static<
  typeof EnterpriseConfigurationContentAndSharingSchema
>

export const UserTrackingCodeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The ID of the user tracking code.', examples: [1234] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the user tracking code.',
          examples: ['Employee ID'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UserTrackingCode', description: 'A user tracking code.' },
)

export type UserTrackingCode = Static<typeof UserTrackingCodeSchema>

export const EnterpriseConfigurationUserSettingsSchema = Type.Object(
  {
    enterprise_feature_settings: Type.Optional(Type.Array(EnterpriseFeatureSettingsItemSchema)),
    user_invites_expiration_time_frame: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({
          description:
            'Determines the time frame for any unaccepted invitation to your Box enterprise account to expire.',
        }),
        Type.Any({ examples: [{ is_used: true, value: '7 days' }] }),
      ]),
    ),
    is_username_change_restricted: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if users are restricted from changing their username in Account Settings.',
        }),
      ]),
    ),
    is_box_sync_restricted_for_new_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Determines if Box Sync is restricted for new users.' }),
      ]),
    ),
    is_view_all_users_enabled_for_new_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if new users can see all managed users in their contacts when inviting collaborators.',
        }),
      ]),
    ),
    is_device_limit_exemption_enabled_for_new_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if new users are exempt from the maximum number of devices specified in the Device Protection settings.',
        }),
      ]),
    ),
    is_external_collaboration_restricted_for_new_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if new users will not be allowed to create folders that can have external collaborators.',
        }),
      ]),
    ),
    is_unlimited_storage_enabled_for_new_users: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Determines if new users are given unlimited storage.' }),
      ]),
    ),
    new_user_default_storage_limit: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({
          description:
            'Determines the default storage limit for new users. Does not apply if `is_unlimited_storage_enabled_for_new_users` is true.',
        }),
      ]),
    ),
    new_user_default_timezone: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'Determines the default timezone for new users.' }),
        Type.Any({ examples: [{ is_used: true, value: 'GMT-05:00 America\\/Chicago CDT' }] }),
      ]),
    ),
    new_user_default_language: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemStringSchema,
        Type.Any({ description: 'Determines the default language for new users.' }),
        Type.Any({ examples: [{ is_used: true, value: 'English (US)' }] }),
      ]),
    ),
    is_enterprise_sso_required: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Value indicating if SSO is required for all users.' }),
      ]),
    ),
    is_enterprise_sso_in_testing: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({ description: 'Value indicating if SSO is in testing mode for all users.' }),
      ]),
    ),
    is_sso_auto_add_groups_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if any new groups received for a user upon login through SSO but not present in the enterprise will be auto added to the enterprise.',
        }),
      ]),
    ),
    is_sso_auto_add_user_to_groups_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if a user will be added to enterprise groups received upon user login through SSO.',
        }),
      ]),
    ),
    is_sso_auto_remove_user_from_groups_enabled: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if a user will be removed from enterprise groups upon user login through SSO.',
        }),
      ]),
    ),
    user_tracking_codes: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemSchema,
        Type.Any({
          description:
            'Properties that are assigned as additional values to users, like employee ID or region.',
        }),
        Type.Object({ value: Type.Optional(Type.Array(UserTrackingCodeSchema)) }),
      ]),
    ),
    number_of_user_tracking_codes_remaining: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemIntegerSchema,
        Type.Any({
          description: 'The remaining number of `user_tracking_codes` that can be created.',
        }),
      ]),
    ),
    is_instant_login_restricted: Type.Optional(
      Type.Intersect([
        EnterpriseConfigurationItemBooleanSchema,
        Type.Any({
          description:
            'Determines if users are restricted from granting (limited) access for Box Support for troubleshooting.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnterpriseConfigurationUserSettings',
    description: 'The enterprise configuration for the user settings category.',
  },
)

export type EnterpriseConfigurationUserSettings = Static<
  typeof EnterpriseConfigurationUserSettingsSchema
>

export const ShieldRuleItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The identifier of the shield rule.', examples: ['1234567890'] }),
    ),
    type: Type.Optional(
      Type.Literal('shield_rule', {
        description: 'The value will always be `shield_rule`.',
        examples: ['shield_rule'],
      }),
    ),
    rule_category: Type.Optional(
      Type.String({
        description: 'The category of the shield rule.',
        examples: ['Malicious Content'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the shield rule.',
        examples: ['Block malicious files'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the shield rule.',
        examples: ['Blocks files identified as malicious content'],
      }),
    ),
    priority: Type.Optional(
      Type.Union(
        [
          Type.Literal('informational'),
          Type.Literal('low'),
          Type.Literal('medium'),
          Type.Literal('high'),
          Type.Literal('critical'),
        ],
        { description: 'The priority level of the shield rule.', examples: ['high'] },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the shield rule was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
    modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the shield rule was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      }),
    ),
  },
  { ref: 'ShieldRuleItem', description: 'A Shield rule item.' },
)

export type ShieldRuleItem = Static<typeof ShieldRuleItemSchema>

export const EnterpriseConfigurationShieldSchema = Type.Object(
  {
    shield_rules: Type.Optional(
      Type.Array(ShieldRuleItemSchema, {
        description: 'The shield rules configuration for the enterprise.',
      }),
    ),
  },
  {
    ref: 'EnterpriseConfigurationShield',
    description: 'The enterprise configuration for the shield category.',
  },
)

export type EnterpriseConfigurationShield = Static<typeof EnterpriseConfigurationShieldSchema>

export const EnterpriseConfigurationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The identifier of the enterprise configuration which is the ID of the enterprise.',
        examples: ['11446498'],
      }),
    ),
    type: Type.Optional(
      Type.Literal('enterprise_configuration', {
        description: 'The value will always be `enterprise_configuration`.',
        examples: ['enterprise_configuration'],
      }),
    ),
    security: Type.Optional(
      Type.Intersect([
        Type.Union([
          EnterpriseConfigurationSecuritySchema,
          Type.Union([
            Type.Object(
              {},
              {
                additionalProperties: false,
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            Type.Null(),
          ]),
        ]),
        Type.Any({ description: 'The enterprise configurations for the security category.' }),
      ]),
    ),
    content_and_sharing: Type.Optional(
      Type.Intersect([
        Type.Union([
          EnterpriseConfigurationContentAndSharingSchema,
          Type.Union([
            Type.Object(
              {},
              {
                additionalProperties: false,
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            Type.Null(),
          ]),
        ]),
        Type.Any({
          description: 'The enterprise configurations for the content and sharing category.',
        }),
      ]),
    ),
    user_settings: Type.Optional(
      Type.Intersect([
        Type.Union([
          EnterpriseConfigurationUserSettingsSchema,
          Type.Union([
            Type.Object(
              {},
              {
                additionalProperties: false,
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            Type.Null(),
          ]),
        ]),
        Type.Any({ description: 'The enterprise configurations for the user settings category.' }),
      ]),
    ),
    shield: Type.Optional(
      Type.Intersect([
        Type.Union([
          EnterpriseConfigurationShieldSchema,
          Type.Union([
            Type.Object(
              {},
              {
                additionalProperties: false,
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            Type.Null(),
          ]),
        ]),
        Type.Any({
          description:
            'The enterprise configurations for the shield category. If shield is turned off for given enterprise, the response will be 404.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnterpriseConfiguration',
    description: 'The enterprise configuration for a given enterprise.',
  },
)

export type EnterpriseConfiguration = Static<typeof EnterpriseConfigurationSchema>

export const ExternalUserDeletionResultSchema = Type.Object(
  {
    user_id: Type.String({ description: 'The ID of the external user.', examples: ['12345'] }),
    status: Type.Integer({
      description: "HTTP status code for a specific user's deletion request.",
      examples: [202],
    }),
    detail: Type.Optional(
      Type.String({
        description:
          'Deletion request status details. This property is only present when the deletion request is not successful.',
      }),
    ),
  },
  {
    ref: 'ExternalUserDeletionResult',
    description: 'Result of a single external user deletion request.',
  },
)

export type ExternalUserDeletionResult = Static<typeof ExternalUserDeletionResultSchema>

export const UserReferenceSchema = Type.Object(
  {
    type: Type.Literal('user', { description: 'The value is always `user`.', examples: ['user'] }),
    id: Type.String({ description: 'The unique identifier for the user.', examples: ['12345'] }),
  },
  { ref: 'UserReference', description: 'User reference.' },
)

export type UserReference = Static<typeof UserReferenceSchema>

export const ExternalUsersSubmitDeleteJobRequestSchema = Type.Object(
  {
    external_users: Type.Array(UserReferenceSchema, {
      description: 'List of external users to delete.',
    }),
  },
  {
    ref: 'ExternalUsersSubmitDeleteJobRequest',
    description: 'Request to submit a job to delete external users from the current enterprise.',
  },
)

export type ExternalUsersSubmitDeleteJobRequest = Static<
  typeof ExternalUsersSubmitDeleteJobRequestSchema
>

export const ExternalUsersSubmitDeleteJobResponseSchema = Type.Object(
  {
    entries: Type.Array(ExternalUserDeletionResultSchema, {
      description: 'Array of results of each external user deletion request.',
    }),
  },
  {
    ref: 'ExternalUsersSubmitDeleteJobResponse',
    description:
      'Multi-status response containing the result for each external user deletion request.',
  },
)

export type ExternalUsersSubmitDeleteJobResponse = Static<
  typeof ExternalUsersSubmitDeleteJobResponseSchema
>

export const FolderReferenceSchema = Type.Object(
  {
    type: Type.Literal('folder', {
      description: 'The value will always be `folder`.',
      examples: ['folder'],
    }),
    id: Type.String({ description: 'ID of the folder.', examples: ['42037322'] }),
  },
  { ref: 'FolderReference', description: 'Folder reference.' },
)

export type FolderReference = Static<typeof FolderReferenceSchema>

export const GroupBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this object.',
      examples: ['11446498'],
    }),
    type: Type.Literal('group', {
      description: 'The value will always be `group`.',
      examples: ['group'],
    }),
  },
  { ref: 'Group--Base', description: 'A base representation of a group.' },
)

export type GroupBase = Static<typeof GroupBaseSchema>

export const GroupMiniSchema = Type.Intersect(
  [
    GroupBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the group.', examples: ['Support'] }),
      ),
      group_type: Type.Optional(
        Type.Union([Type.Literal('managed_group'), Type.Literal('all_users_group')], {
          description: 'The type of the group.',
          examples: ['managed_group'],
        }),
      ),
    }),
  ],
  {
    ref: 'Group--Mini',
    description: 'Mini representation of a group, including id and name of\ngroup.',
  },
)

export type GroupMini = Static<typeof GroupMiniSchema>

export const HubBaseSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier that represent a Box Hub.\n\nThe ID for any Box Hub can be determined\nby visiting a Box Hub in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/hubs/123`\nthe `hub_id` is `123`.',
      examples: ['12345'],
    }),
    type: Type.Literal('hubs', {
      description: 'The value will always be `hubs`.',
      examples: ['hubs'],
    }),
  },
  { ref: 'Hub--Base', description: 'The bare basic representation of a Box Hub.' },
)

export type HubBase = Static<typeof HubBaseSchema>

export const UserMiniSchema = Type.Intersect(
  [
    UserBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 50,
          description: 'The display name of this user.',
          examples: ['Aaron Levie'],
        }),
      ),
      login: Type.Optional(
        Type.String({
          format: 'email',
          description: 'The primary email address of this user.',
          examples: ['ceo@example.com'],
        }),
      ),
    }),
  ],
  {
    ref: 'User--Mini',
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  },
)

export type UserMini = Static<typeof UserMiniSchema>

export const HubSchema = Type.Intersect(
  [
    HubBaseSchema,
    Type.Object({
      title: Type.Optional(
        Type.String({ description: 'The title given to the Box Hub.', examples: ['Contracts'] }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the Box Hub. First 200 characters are returned.',
          examples: ['All the contracts for the company.'],
        }),
      ),
      created_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43Z'],
        }),
      ),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The date and time when the Box Hub was last updated.',
          examples: ['2012-12-12T10:53:43Z'],
        }),
      ),
      created_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who created this Box Hub.' }),
        ]),
      ),
      updated_by: Type.Optional(
        Type.Intersect([
          UserMiniSchema,
          Type.Any({ description: 'The user who last modified this Box Hub.' }),
        ]),
      ),
      view_count: Type.Optional(
        Type.Integer({ description: 'The number of views for the Box Hub.', examples: [506] }),
      ),
      is_ai_enabled: Type.Optional(
        Type.Boolean({
          description: 'Indicates if AI features are enabled for the Box Hub.',
          examples: [true],
        }),
      ),
      is_collaboration_restricted_to_enterprise: Type.Optional(
        Type.Boolean({
          description: 'Indicates if collaboration is restricted to the enterprise.',
          examples: [true],
        }),
      ),
      can_non_owners_invite: Type.Optional(
        Type.Boolean({
          description: 'Indicates if non-owners can invite others to the Box Hub.',
          examples: [true],
        }),
      ),
      can_shared_link_be_created: Type.Optional(
        Type.Boolean({
          description: 'Indicates if a shared link can be created for the Box Hub.',
          examples: [true],
        }),
      ),
      can_public_shared_link_be_created: Type.Optional(
        Type.Boolean({
          description: 'Indicates if a public shared link can be created for the Box Hub.',
          examples: [true],
        }),
      ),
      copy_hub_access: Type.Optional(
        Type.Union([Type.Literal('all'), Type.Literal('company'), Type.Literal('none')], {
          description:
            'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
          examples: ['company'],
        }),
      ),
    }),
  ],
  {
    ref: 'Hub',
    description:
      'A standard representation of a Box Hub, as returned from any\nBox Hubs API endpoints by default.',
  },
)

export type Hub = Static<typeof HubSchema>

export const HubCollaborationUserSchema = Type.Intersect(
  [
    UserBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.String({
          maxLength: 50,
          description:
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
          examples: ['Aaron Levie'],
        }),
      ),
      login: Type.Optional(
        Type.String({
          format: 'email',
          description:
            'The primary email address of this user. If the collaboration status is `pending`, an empty string is returned.',
          examples: ['ceo@example.com'],
        }),
      ),
    }),
  ],
  {
    ref: 'HubCollaborationUser',
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  },
)

export type HubCollaborationUser = Static<typeof HubCollaborationUserSchema>

export const HubAccessGranteeSchema = Type.Union([HubCollaborationUserSchema, GroupMiniSchema], {
  ref: 'HubAccessGrantee',
  description: 'The user or group that is granted access.',
})

export type HubAccessGrantee = Static<typeof HubAccessGranteeSchema>

export const HubDocumentBlockSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this block.',
      examples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'],
    }),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier of the parent block. Null for direct children of the page.',
          examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'HubDocumentBlock', description: 'Base block in the Box Hub Document.' },
)

export type HubDocumentBlock = Static<typeof HubDocumentBlockSchema>

export const HubCalloutBoxTextBlockSchema = Type.Intersect(
  [
    HubDocumentBlockSchema,
    Type.Object({
      type: Type.Optional(
        Type.Literal('callout_box', {
          description: 'The type of this block. The value is always `callout_box`.',
          examples: ['callout_box'],
        }),
      ),
      fragment: Type.Optional(
        Type.String({
          description: 'Text content of the block. Includes rich text formatting.',
          examples: ['This is the callout box'],
        }),
      ),
    }),
  ],
  { ref: 'HubCalloutBoxTextBlock', description: 'A callout box block in the Box Hub Document.' },
)

export type HubCalloutBoxTextBlock = Static<typeof HubCalloutBoxTextBlockSchema>

export const TermsOfServiceBaseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this terms of service.',
      examples: ['11446498'],
    }),
    type: Type.Literal('terms_of_service', {
      description: 'The value will always be `terms_of_service`.',
      examples: ['terms_of_service'],
    }),
  },
  {
    ref: 'TermsOfService--Base',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export type TermsOfServiceBase = Static<typeof TermsOfServiceBaseSchema>

export const HubCollaborationSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this collaboration.',
      examples: ['12345678'],
    }),
    type: Type.Literal('hub_collaboration', {
      description: 'The value will always be `hub_collaboration`.',
      examples: ['hub_collaboration'],
    }),
    hub: Type.Optional(HubBaseSchema),
    accessible_by: Type.Optional(HubAccessGranteeSchema),
    role: Type.Optional(
      Type.String({
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        examples: ['editor'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('accepted'), Type.Literal('pending'), Type.Literal('rejected')], {
        description:
          'The status of the collaboration invitation. If the status\nis `pending`, `login` and `name` return an empty string.',
        examples: ['accepted'],
      }),
    ),
    acceptance_requirements_status: Type.Optional(
      Type.Object({
        terms_of_service_requirement: Type.Optional(
          Type.Object({
            is_accepted: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
            terms_of_service: Type.Optional(
              Type.Intersect([
                TermsOfServiceBaseSchema,
                Type.Any({
                  description:
                    'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                }),
              ]),
            ),
          }),
        ),
        strong_password_requirement: Type.Optional(
          Type.Object({
            enterprise_has_strong_password_required_for_external_users: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
                examples: [true],
              }),
            ),
            user_has_strong_password: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
        two_factor_authentication_requirement: Type.Optional(
          Type.Object({
            enterprise_has_two_factor_auth_enabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                examples: [true],
              }),
            ),
            user_has_two_factor_authentication_enabled: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                  examples: [true],
                }),
                Type.Null(),
              ]),
            ),
          }),
        ),
      }),
    ),
  },
  {
    ref: 'HubCollaboration',
    description:
      'A Box Hub collaboration object grants a user or group access \nto a Box Hub with permissions defined by a specific role.',
  },
)

export type HubCollaboration = Static<typeof HubCollaborationSchema>

export const HubCollaborationCreateRequestSchema = Type.Object(
  {
    hub: Type.Object(
      {
        type: Type.Literal('hubs', {
          description: 'The value will always be `hubs`.',
          examples: ['hubs'],
        }),
        id: Type.String({ description: 'ID of the object.', examples: ['42037322'] }),
      },
      { description: 'Box Hubs reference.' },
    ),
    accessible_by: Type.Object(
      {
        type: Type.String({
          description:
            'The type of collaborator to invite.\nPossible values are `user` or `group`.',
          examples: ['user'],
        }),
        id: Type.Optional(
          Type.String({
            description:
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
            examples: ['23522323'],
          }),
        ),
        login: Type.Optional(
          Type.String({
            description:
              'The email address of the user who gets access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
            examples: ['john@example.com'],
          }),
        ),
      },
      { description: 'The user or group who gets access to the item.' },
    ),
    role: Type.String({
      description:
        'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      examples: ['editor'],
    }),
  },
  {
    ref: 'HubCollaborationCreateRequest',
    description: 'Request body for creating a new Box Hub collaboration.',
  },
)

export type HubCollaborationCreateRequest = Static<typeof HubCollaborationCreateRequestSchema>

export const HubCollaborationsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(HubCollaborationSchema, { description: 'A list of Box Hub collaborations.' }),
      ),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'HubCollaborations', description: 'A list of Box Hub collaborations.' },
)

export type HubCollaborations = Static<typeof HubCollaborationsSchema>

export const HubCollaborationUpdateRequestSchema = Type.Object(
  {
    role: Type.Optional(
      Type.String({
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        examples: ['editor'],
      }),
    ),
  },
  {
    ref: 'HubCollaborationUpdateRequest',
    description: 'Request body for updating an existing Box Hub collaboration.',
  },
)

export type HubCollaborationUpdateRequest = Static<typeof HubCollaborationUpdateRequestSchema>

export const HubCopyRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        examples: ['Hub Title'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the Box Hub.',
        examples: ['This is a description of the Box Hub.'],
      }),
    ),
    include_items: Type.Optional(
      Type.Boolean({
        description:
          'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
        examples: [true],
      }),
    ),
  },
  { ref: 'HubCopyRequest', description: 'Request schema for copying a Box Hub.' },
)

export type HubCopyRequest = Static<typeof HubCopyRequestSchema>

export const HubCreateRequestSchema = Type.Object(
  {
    title: Type.String({
      maxLength: 50,
      description:
        'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
      examples: ['Hub Title'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Description of the Box Hub.',
        examples: ['This is a description of the Box Hub.'],
      }),
    ),
  },
  { ref: 'HubCreateRequest', description: 'Request schema for creating a new Box Hub.' },
)

export type HubCreateRequest = Static<typeof HubCreateRequestSchema>

export const HubDividerBlockSchema = Type.Intersect(
  [
    HubDocumentBlockSchema,
    Type.Object({
      type: Type.Optional(
        Type.Literal('divider', {
          description: 'The type of this block. The value is always `divider`.',
          examples: ['divider'],
        }),
      ),
    }),
  ],
  { ref: 'HubDividerBlock', description: 'A divider block in the Box Hub Document.' },
)

export type HubDividerBlock = Static<typeof HubDividerBlockSchema>

export const HubParagraphTextBlockSchema = Type.Intersect(
  [
    HubDocumentBlockSchema,
    Type.Object({
      type: Type.Optional(
        Type.Literal('paragraph', {
          description: 'The type of this block. The value is always `paragraph`.',
          examples: ['paragraph'],
        }),
      ),
      fragment: Type.Optional(
        Type.String({
          description: 'Text content of the block. Includes rich text formatting.',
          examples: ['This is the paragraph'],
        }),
      ),
    }),
  ],
  { ref: 'HubParagraphTextBlock', description: 'A paragraph block in the Box Hub Document.' },
)

export type HubParagraphTextBlock = Static<typeof HubParagraphTextBlockSchema>

export const HubSectionTitleTextBlockSchema = Type.Intersect(
  [
    HubDocumentBlockSchema,
    Type.Object({
      type: Type.Optional(
        Type.Literal('section_title', {
          description: 'The type of this block. The value is always `section_title`.',
          examples: ['section_title'],
        }),
      ),
      fragment: Type.Optional(
        Type.String({
          description: 'Text content of the block. Includes rich text formatting.',
          examples: ['This is the section title'],
        }),
      ),
    }),
  ],
  {
    ref: 'HubSectionTitleTextBlock',
    description: 'A section title block in the Box Hub Document.',
  },
)

export type HubSectionTitleTextBlock = Static<typeof HubSectionTitleTextBlockSchema>

export const HubItemListBlockSchema = Type.Intersect(
  [
    HubDocumentBlockSchema,
    Type.Object({
      type: Type.Optional(
        Type.Literal('item_list', {
          description: 'The type of this block. The value is always `item_list`.',
          examples: ['item_list'],
        }),
      ),
    }),
  ],
  { ref: 'HubItemListBlock', description: 'An item list block in the Box Hub Document.' },
)

export type HubItemListBlock = Static<typeof HubItemListBlockSchema>

export const HubDocumentBlockEntrySchema = Type.Union(
  [
    HubParagraphTextBlockSchema,
    HubSectionTitleTextBlockSchema,
    HubCalloutBoxTextBlockSchema,
    HubItemListBlockSchema,
    HubDividerBlockSchema,
  ],
  {
    ref: 'HubDocumentBlockEntry',
    description:
      'A single block in a Hub Document Blocks list.\nText-bearing block types (`paragraph`, `section_title`, `callout_box`)\ninclude a `fragment` property with rich text content.',
  },
)

export type HubDocumentBlockEntry = Static<typeof HubDocumentBlockEntrySchema>

export const HubDocumentBlocksSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(HubDocumentBlockEntrySchema, { description: 'Ordered list of blocks.' }),
      type: Type.Literal('document_blocks', {
        description: 'The value will always be `document_blocks`.',
        examples: ['document_blocks'],
      }),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'HubDocumentBlocks', description: 'A list of Hub Document blocks.' },
)

export type HubDocumentBlocks = Static<typeof HubDocumentBlocksSchema>

export const HubDocumentPageSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this page.',
      examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
    }),
    type: Type.String({
      description: 'The type of this resource. The value is always `page`.',
      examples: ['page'],
    }),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier of the parent page. Null for root-level pages.',
          examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
        }),
        Type.Null(),
      ]),
    ),
    title_fragment: Type.String({
      description: 'The title text of the page. Includes rich text formatting.',
      examples: ['This is the home page title'],
    }),
  },
  { ref: 'HubDocumentPage', description: 'A Page in the Box Hub Document.' },
)

export type HubDocumentPage = Static<typeof HubDocumentPageSchema>

export const HubDocumentPagesSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(HubDocumentPageSchema, { description: 'Ordered list of pages.' }),
      type: Type.Literal('document_pages', {
        description: 'The value will always be `document_pages`.',
        examples: ['document_pages'],
      }),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'HubDocumentPages', description: 'A list of Hub Document Pages.' },
)

export type HubDocumentPages = Static<typeof HubDocumentPagesSchema>

export const HubItemSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this item.',
      examples: ['12345678'],
    }),
    type: Type.Union([Type.Literal('file'), Type.Literal('folder'), Type.Literal('web_link')], {
      description: 'The type of the item.',
      examples: ['file'],
    }),
    name: Type.String({ description: 'The name of the item.', examples: ['My File'] }),
  },
  { ref: 'HubItem', description: 'A Box Hub Item is a Box Item that is referenced in a Box Hub.' },
)

export type HubItem = Static<typeof HubItemSchema>

export const WeblinkReferenceSchema = Type.Object(
  {
    type: Type.Literal('web_link', {
      description: 'The value will always be `web_link`.',
      examples: ['web_link'],
    }),
    id: Type.String({ description: 'ID of the web link.', examples: ['42037322'] }),
  },
  { ref: 'WeblinkReference', description: 'Web link reference.' },
)

export type WeblinkReference = Static<typeof WeblinkReferenceSchema>

export const HubItemReferenceSchema = Type.Union(
  [FileReferenceSchema, FolderReferenceSchema, WeblinkReferenceSchema],
  { ref: 'HubItemReference', description: 'Reference to an item that can be added to a Box Hub.' },
)

export type HubItemReference = Static<typeof HubItemReferenceSchema>

export const HubItemOperationSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('add'), Type.Literal('remove')], {
      description: 'The action to perform on a Box Hub item.',
      examples: ['add'],
    }),
    item: HubItemReferenceSchema,
    parent_id: Type.Optional(
      Type.String({
        description:
          "The ID of the parent block to add the item to. Must be an Item List block. If not provided, the item will be added to the first page's first Item List block.",
        examples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'],
      }),
    ),
  },
  { ref: 'HubItemOperation', description: 'An operation to perform on a Box Hub item.' },
)

export type HubItemOperation = Static<typeof HubItemOperationSchema>

export const HubItemOperationResultSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'The action performed on the item.', examples: ['add'] }),
    ),
    item: Type.Optional(HubItemReferenceSchema),
    parent_id: Type.Optional(
      Type.String({
        description: 'The ID of the parent block the item was added to.',
        examples: ['721d97d7-ac8a-4e5e-adb6-ef11af4e6d9e'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP status code of the operation.', examples: [200] }),
    ),
    error: Type.Optional(
      Type.String({
        description: 'Error message if the operation failed.',
        examples: ['Item not found'],
      }),
    ),
  },
  { ref: 'HubItemOperationResult', description: 'Result of a Box Hub item operation.' },
)

export type HubItemOperationResult = Static<typeof HubItemOperationResultSchema>

export const HubItemsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(HubItemSchema, { description: 'A list of Box Hub items.' }),
      ),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'HubItems', description: 'A list of Box Hub items.' },
)

export type HubItems = Static<typeof HubItemsSchema>

export const HubItemsManageRequestSchema = Type.Object(
  {
    operations: Type.Optional(
      Type.Array(HubItemOperationSchema, {
        description: 'List of operations to perform on Box Hub items.',
      }),
    ),
  },
  { ref: 'HubItemsManageRequest', description: 'Request schema for managing Box Hub items.' },
)

export type HubItemsManageRequest = Static<typeof HubItemsManageRequestSchema>

export const HubItemsManageResponseSchema = Type.Object(
  {
    operations: Type.Array(HubItemOperationResultSchema, {
      description: 'List of operations performed on Box Hub items.',
    }),
  },
  {
    ref: 'HubItemsManageResponse',
    description: 'Response schema for the status of Box Hub items management operations.',
  },
)

export type HubItemsManageResponse = Static<typeof HubItemsManageResponseSchema>

export const HubsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(Type.Array(HubSchema, { description: 'A list of hubs.' })),
    }),
    Type.Object(
      {
        limit: Type.Optional(
          Type.Integer({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          }),
        ),
        next_marker: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The marker for the start of the next page of results.',
              examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { ref: 'Hubs', description: 'A paginated list of hubs.' },
)

export type Hubs = Static<typeof HubsSchema>

export const HubUpdateRequestSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        maxLength: 50,
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        examples: ['Hub Title'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description of the Box Hub.',
        examples: ['This is a description of the Box Hub.'],
      }),
    ),
    is_ai_enabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates if AI features are enabled for the Box Hub.',
        examples: [true],
      }),
    ),
    is_collaboration_restricted_to_enterprise: Type.Optional(
      Type.Boolean({
        description: 'Indicates if collaboration is restricted to the enterprise.',
        examples: [true],
      }),
    ),
    can_non_owners_invite: Type.Optional(
      Type.Boolean({
        description: 'Indicates if non-owners can invite others to the Box Hub.',
        examples: [true],
      }),
    ),
    can_shared_link_be_created: Type.Optional(
      Type.Boolean({
        description: 'Indicates if a shared link can be created for the Box Hub.',
        examples: [true],
      }),
    ),
    can_public_shared_link_be_created: Type.Optional(
      Type.Boolean({
        description: 'Indicates if a public shared link can be created for the Box Hub.',
        examples: [true],
      }),
    ),
    copy_hub_access: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('company'), Type.Literal('none')], {
        description:
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
        examples: ['company'],
      }),
    ),
  },
  { ref: 'HubUpdateRequest', description: 'Request schema for updating an existing Box Hub.' },
)

export type HubUpdateRequest = Static<typeof HubUpdateRequestSchema>

export const ShieldListContentCountrySchema = Type.Object(
  {
    type: Type.Literal('country', {
      description: 'The type of content in the shield list.',
      examples: ['country'],
    }),
    country_codes: Type.Array(Type.String(), {
      uniqueItems: true,
      description: 'List of country codes values.',
      examples: [['US', 'PL']],
    }),
  },
  {
    ref: 'ShieldListContentCountry',
    description: 'Representation of content of a Shield List that contains countries data.',
  },
)

export type ShieldListContentCountry = Static<typeof ShieldListContentCountrySchema>

export const ShieldListContentDomainSchema = Type.Object(
  {
    type: Type.Literal('domain', {
      description: 'The type of content in the shield list.',
      examples: ['domain'],
    }),
    domains: Type.Array(Type.String(), {
      uniqueItems: true,
      description: 'List of domain.',
      examples: [['box.com', 'example.com']],
    }),
  },
  {
    ref: 'ShieldListContentDomain',
    description: 'Representation of content of a Shield List that contains domains data.',
  },
)

export type ShieldListContentDomain = Static<typeof ShieldListContentDomainSchema>

export const ShieldListContentEmailSchema = Type.Object(
  {
    type: Type.Literal('email', {
      description: 'The type of content in the shield list.',
      examples: ['email'],
    }),
    email_addresses: Type.Array(Type.String(), {
      uniqueItems: true,
      description: 'List of emails.',
      examples: [['example1@box.com', 'example2@gmail.com']],
    }),
  },
  {
    ref: 'ShieldListContentEmail',
    description: 'Representation of content of a Shield List that contains email addresses data.',
  },
)

export type ShieldListContentEmail = Static<typeof ShieldListContentEmailSchema>

export const ShieldListContentIpSchema = Type.Object(
  {
    type: Type.Literal('ip', {
      description: 'The type of content in the shield list.',
      examples: ['ip'],
    }),
    ip_addresses: Type.Array(Type.String(), {
      uniqueItems: true,
      description: 'List of ip addresses and CIDRs.',
      examples: [['127.0.0.1', '80.12.12.12/24']],
    }),
  },
  {
    ref: 'ShieldListContentIp',
    description: 'Representation of content of a Shield List that contains ip addresses data.',
  },
)

export type ShieldListContentIp = Static<typeof ShieldListContentIpSchema>

export const ShieldListContentIntegrationSchema = Type.Object(
  {
    type: Type.Literal('integration', {
      description: 'The type of content in the shield list.',
      examples: ['integration'],
    }),
    integrations: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.String({
            description: 'The ID of the integration.',
            examples: ['505e40b5-5d04-446a-9268-72a0ccc13669'],
          }),
        ),
      }),
      { uniqueItems: true, description: 'List of integration.' },
    ),
  },
  {
    ref: 'ShieldListContentIntegration',
    description: 'Representation of content of a Shield List that contains integrations data.',
  },
)

export type ShieldListContentIntegration = Static<typeof ShieldListContentIntegrationSchema>

export const ShieldListContentSchema = Type.Union(
  [
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
    ShieldListContentIntegrationSchema,
  ],
  { ref: 'ShieldListContent', description: 'Representation of content of a Shield List.' },
)

export type ShieldListContent = Static<typeof ShieldListContentSchema>

export const ShieldListSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the shield list.',
      examples: ['90fb0e17-c332-40ed-b4f9-fa8908fbbb24'],
    }),
    type: Type.String({ description: 'Type of the object.', examples: ['shield_list'] }),
    name: Type.String({ description: 'Name of the shield list.', examples: ['Shield List Name'] }),
    enterprise: Type.Intersect([
      EnterpriseReferenceSchema,
      Type.Any({ description: 'Enterprise for which this list belongs to.' }),
    ]),
    description: Type.Optional(
      Type.String({
        description: 'Description of Shield List.',
        examples: ['A list of things that are shielded'],
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'ISO date time string when this shield list object was created.',
      examples: ['2025-01-13T15:31:01.896Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'ISO date time string when this shield list object was updated.',
      examples: ['2025-01-13T15:31:01.896Z'],
    }),
    content: Type.Intersect([
      ShieldListContentSchema,
      Type.Any({
        description:
          'Specifies the type of elements in this Shield List and includes the elements themselves.',
      }),
    ]),
  },
  { ref: 'ShieldList', description: 'A standard representation of a Shield List.' },
)

export type ShieldList = Static<typeof ShieldListSchema>

export const ShieldListMiniSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique global identifier for this list.',
      examples: ['12345678-1234-1234-1234-123456789012'],
    }),
    type: Type.Literal('shield_list', {
      description: 'The type of object.',
      examples: ['shield_list'],
    }),
    name: Type.String({ description: 'Name of Shield List.', examples: ['My Shield List'] }),
    content: Type.Object({
      type: Type.Optional(
        Type.String({
          description: 'The type of content in the shield list.',
          examples: ['country_code'],
        }),
      ),
    }),
  },
  { ref: 'ShieldList--Mini', description: 'A mini representation of a Shield List.' },
)

export type ShieldListMini = Static<typeof ShieldListMiniSchema>

export const ShieldListContentRequestSchema = Type.Union(
  [
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
  ],
  { ref: 'ShieldListContentRequest', description: 'Representation of content of a Shield List.' },
)

export type ShieldListContentRequest = Static<typeof ShieldListContentRequestSchema>

export const ShieldListsSchema = Type.Object({
  entries: Type.Optional(
    Type.Array(ShieldListMiniSchema, { description: 'A list of shield list objects.' }),
  ),
})

export type ShieldLists = Static<typeof ShieldListsSchema>

export const ShieldListsCreateSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the shield list.',
      examples: ['My Shield List'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of Shield List.',
        examples: ['A list of things that are shielded'],
      }),
    ),
    content: Type.Intersect([
      ShieldListContentRequestSchema,
      Type.Any({
        description:
          'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
      }),
    ]),
  },
  { ref: 'ShieldListsCreate', description: 'The schema for Shield List create request.' },
)

export type ShieldListsCreate = Static<typeof ShieldListsCreateSchema>

export const ShieldListsUpdateSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the shield list.',
      examples: ['My Shield List'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of Shield List.',
        examples: ['A list of things that are shielded'],
      }),
    ),
    content: Type.Intersect([
      ShieldListContentRequestSchema,
      Type.Any({
        description:
          'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
      }),
    ]),
  },
  { ref: 'ShieldListsUpdate', description: 'The schema for Shield List update request.' },
)

export type ShieldListsUpdate = Static<typeof ShieldListsUpdateSchema>

export const BoxVersionHeaderParamsSchema = resolver(toStandardSchemaV1(Type.Literal('2025.0')))

export const OAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'The access token received from the authorization server in the OAuth 2.0 flow.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://account.box.com/api/oauth2/authorize',
      tokenUrl: 'https://api.box.com/oauth2/token',
      scopes: {
        root_readonly: 'Read all files and folders stored in Box',
        root_readwrite: 'Read and write all files and folders stored in Box',
        manage_app_users: 'Provision and manage app users',
        manage_managed_users: 'Provision and manage managed users',
        manage_groups: "Manage an enterprise's groups",
        manage_webhook: 'Create webhooks programmatically through the API',
        manage_enterprise_properties: 'Manage enterprise properties',
        manage_data_retention: 'Manage data retention polices',
        manage_legal_hold: 'Manage Legal Holds',
      },
    },
  },
}
