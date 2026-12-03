import { t } from 'elysia'

export const ArchiveSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represents an archive.',
    }),
    type: t.Literal('archive', {
      example: 'archive',
      description: 'The value is always `archive`.',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Archive',
      description:
        'The name of the archive.\n\nThe following restrictions to the archive name apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.',
    }),
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 123456789,
      description: 'The size of the archive in bytes.',
    }),
    description: t.Union([
      t.String({
        minLength: 0,
        maxLength: 255,
        example: 'This is an archive for important documents.',
        description: 'The description of the archive.',
      }),
      t.Null(),
    ]),
    owned_by: t.Object(
      {
        id: t.String({
          example: '12345',
          description: 'The unique identifier that represents a user who owns the archive.',
        }),
        type: t.String({ example: 'user', description: 'The value is always `user`.' }),
      },
      {
        example: { id: '12345', type: 'user' },
        description:
          'The part of an archive API response that describes the user who owns the archive.',
      },
    ),
  },
  {
    title: 'Archive',
    description:
      'An archive is a folder dedicated to storing content that is\nredundant, outdated, or trivial. Content in an archive is not accessible to its\nowner and collaborators.\nTo use this feature, you must request GCM scope for your Box application.',
  },
)

export const ArchivesSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(ArchiveSchema, {
          description: 'A list in which each entry represents an archive object.',
        }),
      ),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Archives', description: 'A list of archives.' },
)

export const ClientErrorSchema = t.Object(
  {
    type: t.Optional(
      t.Literal('error', { example: 'error', description: 'The value will always be `error`.' }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 400,
        description: 'The HTTP status of the response.',
      }),
    ),
    code: t.Optional(
      t.UnionEnum(
        [
          'created',
          'accepted',
          'no_content',
          'redirect',
          'not_modified',
          'bad_request',
          'unauthorized',
          'forbidden',
          'not_found',
          'method_not_allowed',
          'conflict',
          'precondition_failed',
          'too_many_requests',
          'internal_server_error',
          'unavailable',
          'item_name_invalid',
          'insufficient_scope',
        ],
        {
          example: 'item_name_invalid',
          description: 'A Box-specific error code.',
          default: undefined,
        },
      ),
    ),
    message: t.Optional(
      t.String({
        example: 'Method Not Allowed',
        description: 'A short message describing the error.',
      }),
    ),
    context_info: t.Optional(
      t.Union([
        t.Record(t.String(), t.Unknown(), {
          example: { message: 'Something went wrong' },
          description:
            'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        }),
        t.Null(),
      ]),
    ),
    help_url: t.Optional(
      t.String({
        example: 'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        description: 'A URL that links to more information about why this error occurred.',
      }),
    ),
    request_id: t.Optional(
      t.String({
        example: 'abcdef123456',
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
      }),
    ),
  },
  { title: 'Client error', description: 'A generic error.' },
)

export const CollaborationPermissionsSchema = t.Object(
  {
    is_co_owner_role_enabled: t.Optional(
      t.Boolean({ example: true, description: 'The co-owner role is enabled for collaboration.' }),
    ),
    is_editor_role_enabled: t.Optional(
      t.Boolean({ example: true, description: 'The editor role is enabled for collaboration.' }),
    ),
    is_previewer_role_enabled: t.Optional(
      t.Boolean({ example: true, description: 'The previewer role is enabled for collaboration.' }),
    ),
    is_previewer_uploader_role_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'The previewer uploader role is enabled for collaboration.',
      }),
    ),
    is_uploader_role_enabled: t.Optional(
      t.Boolean({ example: true, description: 'The uploader role is enabled for collaboration.' }),
    ),
    is_viewer_role_enabled: t.Optional(
      t.Boolean({ example: true, description: 'The viewer role is enabled for collaboration.' }),
    ),
    is_viewer_uploader_role_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'The viewer uploader role is enabled for collaboration.',
      }),
    ),
  },
  { title: 'Collaboration permissions', description: 'The collaboration permissions.' },
)

export const CustomSessionDurationGroupItemSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '1234', description: 'Group ID (numerical).' })),
    name: t.Optional(t.String({ example: 'Group Name', description: 'Group Name.' })),
  },
  {
    title: 'Custom session duration group item',
    description: 'A custom session duration group item.',
  },
)

export const DocGenBatchBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represents a Box Doc Gen batch.',
    }),
    type: t.Literal('docgen_batch', {
      example: 'docgen_batch',
      description: 'The value will always be `docgen_batch`.',
    }),
  },
  {
    title: 'Box Doc Gen batch (Base)',
    description:
      'The basic representation of a Box Doc Gen batch object. A Box Doc Gen batch contains one or more Box Doc Gen jobs.',
  },
)

export const FileReferenceSchema = t.Object(
  {
    type: t.Literal('file', { example: 'file', description: 'The value will always be `file`.' }),
    id: t.String({ example: '42037322', description: 'ID of the object.' }),
  },
  { title: 'File reference', description: 'File reference.' },
)

export const FileVersionBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represent a file version.',
    }),
    type: t.Literal('file_version', {
      example: 'file_version',
      description: 'The value will always be `file_version`.',
    }),
  },
  {
    title: 'File version (Base)',
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  },
)

export const DocGenDocumentGenerationDataSchema = t.Object(
  {
    generated_file_name: t.String({
      example: 'New_Template',
      description: 'File name of the output file.',
    }),
    user_input: t.Record(t.String(), t.Unknown(), { example: { name: 'Aaron Levie' } }),
    external_id: t.Optional(
      t.String({
        maxLength: 36,
        example: '111222_externalID',
        description:
          'An optional identifier supplied by the caller for this Box Doc Gen job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
      }),
    ),
  },
  {
    title: 'Document generation data',
    description: 'The schema for for creating a Box Doc Gen job request.',
  },
)

export const DocGenBatchCreateRequestSchema = t.Object(
  {
    file: t.Intersect([FileReferenceSchema, t.Unknown()]),
    file_version: t.Optional(t.Intersect([FileVersionBaseSchema, t.Unknown()])),
    input_source: t.String({
      example: 'api',
      description:
        'Source of input. The value has to be `api` for all the API-based document generation requests.',
    }),
    destination_folder: t.Intersect([
      t.Object(
        {
          type: t.Literal('folder', {
            example: 'folder',
            description: 'The value will always be `folder`.',
          }),
          id: t.String({ example: '42037322', description: 'ID of the folder.' }),
        },
        { title: 'Folder reference', description: 'Folder reference.' },
      ),
      t.Unknown(),
    ]),
    output_type: t.String({ example: 'docx', description: 'Type of the output file.' }),
    document_generation_data: t.Array(DocGenDocumentGenerationDataSchema),
  },
  {
    title: 'Create batch request',
    description: 'The schema for creating a Box Doc Gen job batch request.',
  },
)

export const DocGenJobBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description: 'The unique identifier that represent a Box Doc Gen job.',
    }),
    type: t.Literal('docgen_job', {
      example: 'docgen_job',
      description: 'The value will always be `docgen_job`.',
    }),
  },
  {
    title: 'Box Doc Gen job (Base)',
    description: 'The basic representation of a Box Doc Gen job.',
  },
)

export const DocGenJobSchema = t.Intersect(
  [
    DocGenJobBaseSchema,
    t.Object({
      external_id: t.Optional(
        t.String({
          maxLength: 36,
          example: '111222_externalID',
          description:
            'An optional identifier supplied by the caller when the Box Doc Gen\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        }),
      ),
      batch: t.Optional(t.Intersect([DocGenBatchBaseSchema, t.Unknown()])),
      template_file: t.Optional(t.Intersect([FileReferenceSchema, t.Unknown()])),
      template_file_version: t.Optional(t.Intersect([FileVersionBaseSchema, t.Unknown()])),
      output_file: t.Optional(
        t.Intersect([
          t.Union([
            FileReferenceSchema,
            t.Union([
              t.Object(
                {},
                {
                  additionalProperties: false,
                  title: 'OpenAPI 3.0 null schema type',
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              t.Null(),
            ]),
          ]),
          t.Unknown(),
        ]),
      ),
      output_file_version: t.Optional(
        t.Intersect([
          t.Union([
            FileVersionBaseSchema,
            t.Union([
              t.Object(
                {},
                {
                  additionalProperties: false,
                  title: 'OpenAPI 3.0 null schema type',
                  description: 'The definition for a null schema type in OpenAPI `3.0`.',
                },
              ),
              t.Null(),
            ]),
          ]),
          t.Unknown(),
        ]),
      ),
      status: t.Optional(
        t.UnionEnum(['submitted', 'completed', 'failed', 'completed_with_error', 'pending'], {
          example: 'completed',
          description: 'Status of the job.',
          default: undefined,
        }),
      ),
      output_type: t.Optional(
        t.String({ example: 'docx', description: 'Type of the generated file.' }),
      ),
      failures: t.Optional(
        t.Union([
          t.Object(
            {
              errors: t.Array(t.String(), {
                example: ["The tag 'customer_name' was not provided in the input data."],
                description: 'A list of errors that occurred during document generation.',
              }),
              warnings: t.Array(t.String(), {
                example: ["The tag 'optional_field' was provided but not used in the template."],
                description: 'A list of warnings that occurred during document generation.',
              }),
            },
            { description: 'Errors and warnings that occurred during document generation.' },
          ),
          t.Null(),
        ]),
      ),
    }),
  ],
  { title: 'Box Doc Gen job', description: 'A standard representation of a Box Doc Gen job.' },
)

export const UserBaseSchema = t.Object(
  {
    id: t.String({ example: '11446498', description: 'The unique identifier for this user.' }),
    type: t.Literal('user', { example: 'user', description: 'The value will always be `user`.' }),
  },
  {
    title: 'User (Base)',
    description: 'A mini representation of a user, used when\nnested within another resource.',
  },
)

export const EnterpriseReferenceSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '1910967', description: 'The unique identifier for this enterprise.' }),
    ),
    type: t.Optional(
      t.Literal('enterprise', {
        example: 'enterprise',
        description: 'The value will always be `enterprise`.',
      }),
    ),
  },
  {
    title: 'Enterprise reference',
    description: 'A reference to an enterprise, used when\nnested within another resource.',
  },
)

export const DocGenJobFullSchema = t.Intersect(
  [
    DocGenJobSchema,
    t.Object({
      created_at: t.ReadonlyOptional(
        t.String({
          example: '2022-05-11T10:56:11-07:00',
          description: 'Time of job creation.',
          readOnly: true,
        }),
      ),
      created_by: t.Optional(t.Intersect([UserBaseSchema, t.Unknown()])),
      enterprise: t.Optional(t.Intersect([EnterpriseReferenceSchema, t.Unknown()])),
      source: t.ReadonlyOptional(
        t.String({ example: 'api', description: 'Source of the request.', readOnly: true }),
      ),
    }),
  ],
  { title: 'Box Doc Gen job (Full)', description: 'A full representation of a Box Doc Gen job.' },
)

export const DocGenJobsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({ entries: t.Optional(t.Array(DocGenJobSchema, { description: 'List of jobs.' })) }),
  ],
  {
    title: 'Box Doc Gen jobs',
    description: 'A list of Box Doc Gen jobs with a standard set of parameters.',
  },
)

export const DocGenJobsFullSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(DocGenJobFullSchema, { description: 'List of jobs.' })),
    }),
  ],
  {
    title: 'Box Doc Gen jobs (Full)',
    description: 'A list of Box Doc Gen jobs with a full set of parameters.',
  },
)

export const DocGenTagSchema = t.Object(
  {
    tag_content: t.Readonly(
      t.String({
        example: '{{item.name}}',
        description: 'The content of the tag.',
        readOnly: true,
      }),
    ),
    tag_type: t.Readonly(
      t.UnionEnum(['text', 'arithmetic', 'conditional', 'for-loop', 'table-loop', 'image'], {
        example: 'text',
        description: 'Type of the tag.',
        readOnly: true,
        default: undefined,
      }),
    ),
    json_paths: t.Readonly(
      t.Array(t.String({ example: 'products.name', readOnly: true }), {
        example: ['products', 'products.name'],
        description: 'List of the paths.',
        readOnly: true,
      }),
    ),
  },
  { title: 'Box Doc Gen template tag', description: 'A Box Doc Gen template tag object.' },
)

export const DocGenTagsSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({ entries: t.Optional(t.Array(DocGenTagSchema, { description: 'List of tags.' })) }),
  ],
  { title: 'Box Doc Gen tags', description: 'A list of Box Doc Gen tags.' },
)

export const DocGenTagsProcessingMessageSchema = t.Object(
  {
    message: t.Readonly(
      t.String({
        example: 'Processing tags for this file.',
        description: 'A message informing the user that document tags are still being processed.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Box Doc Gen tags processing message',
    description: 'A message informing the user that document tags are still being processed.',
  },
)

export const DocGenTemplateBaseSchema = t.Object(
  { file: t.Optional(t.Intersect([FileReferenceSchema, t.Unknown()])) },
  {
    title: 'Box Doc Gen template (Base)',
    description:
      'A base representation of a Box Doc Gen template, used when\nnested within another resource.',
  },
)

export const DocGenTemplateSchema = t.Intersect(
  [
    DocGenTemplateBaseSchema,
    t.Object({
      file_name: t.Optional(
        t.Union([
          t.String({ example: 'Official contract', description: 'The name of the template.' }),
          t.Null(),
        ]),
      ),
    }),
  ],
  { title: 'Box Doc Gen template', description: 'A Box Doc Gen template object.' },
)

export const DocGenTemplateCreateRequestSchema = t.Object(
  { file: t.Intersect([FileReferenceSchema, t.Unknown()]) },
  {
    title: 'Mark file as Box Doc Gen template',
    description: 'The schema for marking document as Box Doc Gen template.',
  },
)

export const DocGenTemplatesSchema = t.Intersect(
  [
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
        prev_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih',
              description: 'The marker for the start of the previous page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
    t.Object({
      entries: t.Optional(t.Array(DocGenTemplateSchema, { description: 'A list of templates.' })),
    }),
  ],
  { title: 'Box Doc Gen templates', description: 'List of Box Doc Gen templates.' },
)

export const EnterpriseConfigurationItemSchema = t.Object(
  {
    is_used: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates whether a configuration is used for a given enterprise.',
      }),
    ),
  },
  {
    title: 'Enterprise configuration item',
    description: 'The basic data included in each enterprise configuration response object.',
  },
)

export const EnterpriseConfigurationItemBooleanSchema = t.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    t.Object({
      value: t.Optional(
        t.Union([
          t.Boolean({
            example: true,
            description: 'The value of the enterprise configuration as a boolean.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Enterprise configuration item with boolean value',
    description: 'An enterprise configuration item with a boolean type value.',
  },
)

export const EnterpriseConfigurationItemStringSchema = t.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    t.Object({
      value: t.Optional(
        t.Union([
          t.String({
            example: 'value of configuration',
            description: 'The value of the enterprise configuration as a string.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Enterprise configuration item with string value',
    description: 'An enterprise configuration item with a string type value.',
  },
)

export const EnterpriseConfigurationItemIntegerSchema = t.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    t.Object({
      value: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 1234,
            description: 'The value of the enterprise configuration as an integer.',
          }),
          t.Null(),
        ]),
      ),
    }),
  ],
  {
    title: 'Enterprise configuration item with integer value',
    description: 'An enterprise configuration item with a integer type value.',
  },
)

export const ExternalCollabSecuritySettingsSchema = t.Object(
  {
    denylist_domains: t.Optional(
      t.Array(t.String({ example: 'example.com' }), {
        example: ['example.com'],
        description:
          'List of domains that are not allowed for external collaboration. Applies if state is `denylist`.',
      }),
    ),
    denylist_emails: t.Optional(
      t.Array(t.String({ example: 'spam@example.com' }), {
        example: ['spam@example.com'],
        description:
          'List of email addresses that are not allowed for external collaboration. Applies if state is `denylist`.',
      }),
    ),
    allowlist_domains: t.Optional(
      t.Array(t.String({ example: 'example.com' }), {
        example: ['example.com'],
        description:
          'List of domains that are allowed for external collaboration. Applies if state is `allowlist`.',
      }),
    ),
    allowlist_emails: t.Optional(
      t.Array(t.String({ example: 'mail@example.com' }), {
        example: ['mail@example.com'],
        description:
          'List of email addresses that are allowed for external collaboration. Applies if state is `allowlist`.',
      }),
    ),
    state: t.Optional(
      t.Union([
        t.String({
          example: 'enabled',
          description:
            'The state of the external collaboration security settings. Possible values include `enabled`, `disabled`, `allowlist`, and `denylist`.',
        }),
        t.Null(),
      ]),
    ),
    scheduled_status: t.Optional(
      t.Union([
        t.String({
          example: 'inprogress',
          description:
            'The status of the scheduling to apply external collaboration security settings. Possible values include `in_progress`, `scheduled`, `completed`, `failed`, and `scheduled_immediate`.',
        }),
        t.Null(),
      ]),
    ),
    scheduled_at: t.Optional(
      t.Union([
        t.Date({ example: '2012-12-12T10:53:43-08:00', description: 'Scheduled at.' }),
        t.Null(),
      ]),
    ),
    factor_type_settings: t.Optional(
      t.Union([
        t.String({
          example: 'totp',
          description:
            'Factor type for the external collaborators authentication. Possible values include `totp`, `any`, or `unknown`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'External collab security settings',
    description: 'External collaboration security settings.',
  },
)

export const KeysafeSettingsSchema = t.Object(
  {
    keysafe_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether KeySafe addon is enabled for the enterprise.',
      }),
    ),
    cloud_provider: t.Optional(
      t.Union([t.String({ example: '', description: 'The cloud provider.' }), t.Null()]),
    ),
    key_id: t.Optional(
      t.Union([t.String({ example: '1234', description: 'The key ID.' }), t.Null()]),
    ),
    account_id: t.Optional(
      t.Union([t.String({ example: '1234', description: 'The account ID.' }), t.Null()]),
    ),
    location_id: t.Optional(
      t.Union([t.String({ example: '1234', description: 'The location ID.' }), t.Null()]),
    ),
    project_id: t.Optional(
      t.Union([t.String({ example: '1234', description: 'The project ID.' }), t.Null()]),
    ),
    keyring_id: t.Optional(
      t.Union([t.String({ example: '1234', description: 'The key ring ID.' }), t.Null()]),
    ),
  },
  { title: 'KeySafe settings', description: 'The KeySafe settings.' },
)

export const EnterpriseConfigurationSecuritySchema = t.Object(
  {
    is_managed_user_signup_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_managed_user_signup_notification_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_managed_user_signup_corporate_email_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_new_user_notification_daily_digest_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_managed_user_email_change_disabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_multi_factor_auth_required: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_weak_password_prevention_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_password_leak_detection_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    last_password_reset_at: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Object({
          value: t.Optional(
            t.Union([
              t.Date({
                example: '2012-12-12T10:53:43-08:00',
                description: 'When an enterprise password reset was last applied.',
              }),
              t.Null(),
            ]),
          ),
        }),
      ]),
    ),
    is_password_request_notification_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_password_change_notification_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_strong_password_for_ext_collab_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_managed_user_migration_disabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    join_link: t.Optional(t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()])),
    join_url: t.Optional(t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()])),
    failed_login_attempts_to_trigger_admin_notification: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    password_min_length: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    password_min_uppercase_characters: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    password_min_numeric_characters: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    password_min_special_characters: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    password_reset_frequency: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    previous_password_reuse_limit: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    session_duration: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    external_collab_multi_factor_auth_settings: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({
          value: t.Optional(
            t.Intersect([
              t.Union([
                ExternalCollabSecuritySettingsSchema,
                t.Union([
                  t.Object(
                    {},
                    {
                      additionalProperties: false,
                      title: 'OpenAPI 3.0 null schema type',
                      description: 'The definition for a null schema type in OpenAPI `3.0`.',
                    },
                  ),
                  t.Null(),
                ]),
              ]),
              t.Unknown(),
            ]),
          ),
        }),
      ]),
    ),
    keysafe: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Object({
          value: t.Optional(
            t.Intersect([
              t.Union([
                KeysafeSettingsSchema,
                t.Union([
                  t.Object(
                    {},
                    {
                      additionalProperties: false,
                      title: 'OpenAPI 3.0 null schema type',
                      description: 'The definition for a null schema type in OpenAPI `3.0`.',
                    },
                  ),
                  t.Null(),
                ]),
              ]),
              t.Unknown(),
            ]),
          ),
        }),
      ]),
    ),
    is_custom_session_duration_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    custom_session_duration_value: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    custom_session_duration_groups: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({ value: t.Optional(t.Array(CustomSessionDurationGroupItemSchema)) }),
      ]),
    ),
    multi_factor_auth_type: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    enforced_mfa_frequency: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({
          value: t.Optional(
            t.Object({
              days: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 30,
                    description:
                      'Number of days before the user is required to authenticate again.',
                  }),
                  t.Null(),
                ]),
              ),
              hours: t.Optional(
                t.Union([
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 24,
                    description:
                      'Number of hours before the user is required to authenticate again.',
                  }),
                  t.Null(),
                ]),
              ),
            }),
          ),
        }),
      ]),
    ),
  },
  {
    title: 'Enterprise configuration security',
    description: 'The enterprise configuration for the security category.',
  },
)

export const UserOrGroupReferenceSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['user', 'group'], {
        example: 'user',
        description: 'The type `user` or `group`.',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.String({ example: '12345', description: 'The identifier of the user or group.' }),
    ),
  },
  { title: 'User or Group Reference', description: 'A reference to a user or group.' },
)

export const EnterpriseFeatureSettingSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.String({
          example: 'eyJlbnRlcnByaXNlSWQiOiIxMTExNDQyNzY3IiwiZmVhdHVyZUlkIjoiY2FudmFzIn0=',
          description: 'The identifier of the enterprise feature setting.',
        }),
        t.Null(),
      ]),
    ),
    feature: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.Union([
              t.String({ example: 'canvas', description: 'The identifier of the feature.' }),
              t.Null(),
            ]),
          ),
        },
        { description: 'The feature.' },
      ),
    ),
    state: t.Optional(
      t.Union([
        t.String({ example: 'enabled', description: 'The state of the feature.' }),
        t.Null(),
      ]),
    ),
    can_configure: t.Optional(
      t.Union([
        t.Boolean({ example: true, description: 'Whether the feature can be configured.' }),
        t.Null(),
      ]),
    ),
    is_configured: t.Optional(
      t.Union([
        t.Boolean({ example: true, description: 'Whether the feature is configured.' }),
        t.Null(),
      ]),
    ),
    allowlist: t.Optional(
      t.Union([
        t.Array(UserOrGroupReferenceSchema, {
          description:
            'Enterprise feature setting is enabled for only this set of users and groups.',
        }),
        t.Null(),
      ]),
    ),
    denylist: t.Optional(
      t.Union([
        t.Array(UserOrGroupReferenceSchema, {
          description:
            'Enterprise feature setting is enabled for everyone except this set of users and groups.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Enterprise feature setting', description: 'An enterprise feature setting.' },
)

export const EnterpriseFeatureSettingsItemSchema = t.Intersect(
  [
    EnterpriseConfigurationItemSchema,
    t.Unknown(),
    t.Object({ value: t.Optional(EnterpriseFeatureSettingSchema) }),
  ],
  {
    title: 'Enterprise feature settings item',
    description: 'An enterprise feature settings item.',
  },
)

export const SharedLinkPermissionsSchema = t.Object(
  {
    shared_links_option: t.Optional(
      t.Union([
        t.String({
          example: 'settings_shared_link_preview',
          description: 'The selected option for shared links permissions.',
        }),
        t.Null(),
      ]),
    ),
    default_shared_link_type: t.Optional(
      t.Union([
        t.String({
          example: 'settings_default_shared_link_preview',
          description: 'The default shared link type.',
        }),
        t.Null(),
      ]),
    ),
    notes_shared_link_option: t.Optional(
      t.Union([
        t.String({
          example: 'settings_notes_option_to_edit',
          description: 'The selected option for notes shared links permissions.',
        }),
        t.Null(),
      ]),
    ),
    default_notes_shared_link_type: t.Optional(
      t.Union([
        t.String({
          example: 'settings_default_notes_shared_link_to_edit',
          description: 'The default notes shared link type.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shared link permissions',
    description: 'The shared link permissions for the enterprise.',
  },
)

export const ListUserSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, example: 1234, description: 'The ID of the user.' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([t.String({ example: 'John Doe', description: 'The name of the user.' }), t.Null()]),
    ),
    email: t.Optional(
      t.Union([
        t.String({ example: 'johndoe@box.com', description: 'The email of the user.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'List user', description: 'A user in allowlist or denylist.' },
)

export const EnterpriseConfigurationContentAndSharingSchema = t.Object(
  {
    enterprise_feature_settings: t.Optional(t.Array(EnterpriseFeatureSettingsItemSchema)),
    sharing_item_type: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    shared_link_company_definition: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    shared_link_access: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    shared_link_default_access: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    shared_link_default_permissions_selected: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({ value: t.Optional(SharedLinkPermissionsSchema) }),
      ]),
    ),
    is_open_custom_urls_disabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_custom_domain_hidden_in_shared_link: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    collaboration_permissions: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Object({ value: t.Optional(CollaborationPermissionsSchema) }),
      ]),
    ),
    default_collaboration_role: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    is_invite_privilege_restricted: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    collaboration_restrictions: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({
          value: t.Optional(
            t.Array(
              t.String({
                example: 'internal',
                description:
                  'The collaboration restriction. Possible values: `internal`, `external`.',
              }),
              { example: ['internal'] },
            ),
          ),
        }),
      ]),
    ),
    is_collaborator_invite_links_disabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_invite_group_collaborator_disabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_ownership_transfer_restricted: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    external_collaboration_status: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({
          value: t.Optional(
            t.Union([
              t.String({
                example: 'enable_external_collaboration',
                description: 'The external collaboration status.',
              }),
              t.Null(),
            ]),
          ),
        }),
      ]),
    ),
    external_collaboration_allowlist_users: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({ value: t.Optional(t.Array(ListUserSchema)) }),
      ]),
    ),
    is_watermarking_enterprise_feature_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_root_content_creation_restricted: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_tag_creation_restricted: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    tag_creation_restriction: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    is_email_uploads_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_custom_settings_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_forms_login_required: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_forms_branding_default_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_cc_free_trial_active: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_file_request_editors_allowed: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_file_request_branding_default_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_file_request_login_required: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_shared_links_expiration_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    shared_links_expiration_days: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    is_public_shared_links_expiration_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    public_shared_links_expiration_days: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    shared_expiration_target: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    is_shared_links_expiration_notification_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    shared_links_expiration_notification_days: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    is_shared_links_expiration_notification_prevented: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_auto_delete_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    auto_delete_days: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    is_auto_delete_expiration_modification_prevented: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    auto_delete_target: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    is_collaboration_expiration_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    collaboration_expiration_days: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    is_collaboration_expiration_modification_prevented: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_collaboration_expiration_notification_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    collaboration_expiration_target: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    trash_auto_clear_time: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    permanent_deletion_access: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown()]),
    ),
    permanent_deletion_allowlist_users: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({ value: t.Optional(t.Array(ListUserSchema)) }),
      ]),
    ),
  },
  {
    title: 'Enterprise configuration content and sharing',
    description: 'The enterprise configuration for the content and sharing category.',
  },
)

export const UserTrackingCodeSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1234,
          description: 'The ID of the user tracking code.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Employee ID', description: 'The name of the user tracking code.' }),
        t.Null(),
      ]),
    ),
  },
  { title: 'User tracking code', description: 'A user tracking code.' },
)

export const EnterpriseConfigurationUserSettingsSchema = t.Object(
  {
    enterprise_feature_settings: t.Optional(t.Array(EnterpriseFeatureSettingsItemSchema)),
    user_invites_expiration_time_frame: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown(), t.Unknown()]),
    ),
    is_username_change_restricted: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_box_sync_restricted_for_new_users: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_view_all_users_enabled_for_new_users: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_device_limit_exemption_enabled_for_new_users: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_external_collaboration_restricted_for_new_users: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_unlimited_storage_enabled_for_new_users: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    new_user_default_storage_limit: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    new_user_default_timezone: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown(), t.Unknown()]),
    ),
    new_user_default_language: t.Optional(
      t.Intersect([EnterpriseConfigurationItemStringSchema, t.Unknown(), t.Unknown()]),
    ),
    is_enterprise_sso_required: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_enterprise_sso_in_testing: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_sso_auto_add_groups_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_sso_auto_add_user_to_groups_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    is_sso_auto_remove_user_from_groups_enabled: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
    user_tracking_codes: t.Optional(
      t.Intersect([
        EnterpriseConfigurationItemSchema,
        t.Unknown(),
        t.Object({ value: t.Optional(t.Array(UserTrackingCodeSchema)) }),
      ]),
    ),
    number_of_user_tracking_codes_remaining: t.Optional(
      t.Intersect([EnterpriseConfigurationItemIntegerSchema, t.Unknown()]),
    ),
    is_instant_login_restricted: t.Optional(
      t.Intersect([EnterpriseConfigurationItemBooleanSchema, t.Unknown()]),
    ),
  },
  {
    title: 'Enterprise configuration user settings',
    description: 'The enterprise configuration for the user settings category.',
  },
)

export const ShieldRuleItemSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '1234567890', description: 'The identifier of the shield rule.' }),
    ),
    type: t.Optional(
      t.Literal('shield_rule', {
        example: 'shield_rule',
        description: 'The value will always be `shield_rule`.',
      }),
    ),
    rule_category: t.Optional(
      t.String({ example: 'Malicious Content', description: 'The category of the shield rule.' }),
    ),
    name: t.Optional(
      t.String({ example: 'Block malicious files', description: 'The name of the shield rule.' }),
    ),
    description: t.Optional(
      t.String({
        example: 'Blocks files identified as malicious content',
        description: 'The description of the shield rule.',
      }),
    ),
    priority: t.Optional(
      t.UnionEnum(['informational', 'low', 'medium', 'high', 'critical'], {
        example: 'high',
        description: 'The priority level of the shield rule.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date and time when the shield rule was created.',
      }),
    ),
    modified_at: t.Optional(
      t.Date({
        example: '2012-12-12T10:53:43-08:00',
        description: 'The date and time when the shield rule was last modified.',
      }),
    ),
  },
  { title: 'Shield rule item', description: 'A Shield rule item.' },
)

export const EnterpriseConfigurationShieldSchema = t.Object(
  {
    shield_rules: t.Optional(
      t.Array(ShieldRuleItemSchema, {
        description: 'The shield rules configuration for the enterprise.',
      }),
    ),
  },
  {
    title: 'Enterprise configuration shield',
    description: 'The enterprise configuration for the shield category.',
  },
)

export const EnterpriseConfigurationSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '11446498',
        description:
          'The identifier of the enterprise configuration which is the ID of the enterprise.',
      }),
    ),
    type: t.Optional(
      t.Literal('enterprise_configuration', {
        example: 'enterprise_configuration',
        description: 'The value will always be `enterprise_configuration`.',
      }),
    ),
    security: t.Optional(
      t.Intersect([
        t.Union([
          EnterpriseConfigurationSecuritySchema,
          t.Union([
            t.Object(
              {},
              {
                additionalProperties: false,
                title: 'OpenAPI 3.0 null schema type',
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            t.Null(),
          ]),
        ]),
        t.Unknown(),
      ]),
    ),
    content_and_sharing: t.Optional(
      t.Intersect([
        t.Union([
          EnterpriseConfigurationContentAndSharingSchema,
          t.Union([
            t.Object(
              {},
              {
                additionalProperties: false,
                title: 'OpenAPI 3.0 null schema type',
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            t.Null(),
          ]),
        ]),
        t.Unknown(),
      ]),
    ),
    user_settings: t.Optional(
      t.Intersect([
        t.Union([
          EnterpriseConfigurationUserSettingsSchema,
          t.Union([
            t.Object(
              {},
              {
                additionalProperties: false,
                title: 'OpenAPI 3.0 null schema type',
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            t.Null(),
          ]),
        ]),
        t.Unknown(),
      ]),
    ),
    shield: t.Optional(
      t.Intersect([
        t.Union([
          EnterpriseConfigurationShieldSchema,
          t.Union([
            t.Object(
              {},
              {
                additionalProperties: false,
                title: 'OpenAPI 3.0 null schema type',
                description: 'The definition for a null schema type in OpenAPI `3.0`.',
              },
            ),
            t.Null(),
          ]),
        ]),
        t.Unknown(),
      ]),
    ),
  },
  {
    title: 'Enterprise configuration',
    description: 'The enterprise configuration for a given enterprise.',
  },
)

export const ExternalUserDeletionResultSchema = t.Object(
  {
    user_id: t.String({ example: '12345', description: 'The ID of the external user.' }),
    status: t.Integer({
      maximum: 9007199254740991,
      example: 202,
      description: "HTTP status code for a specific user's deletion request.",
    }),
    detail: t.Optional(
      t.String({
        description:
          'Deletion request status details. This property is only present when the deletion request is not successful.',
      }),
    ),
  },
  {
    title: 'External User Deletion Result',
    description: 'Result of a single external user deletion request.',
  },
)

export const UserReferenceSchema = t.Object(
  {
    type: t.Literal('user', { example: 'user', description: 'The value is always `user`.' }),
    id: t.String({ example: '12345', description: 'The unique identifier for the user.' }),
  },
  { title: 'User reference', description: 'User reference.' },
)

export const ExternalUsersSubmitDeleteJobRequestSchema = t.Object(
  {
    external_users: t.Array(UserReferenceSchema, {
      description: 'List of external users to delete.',
    }),
  },
  {
    title: 'External Users Submit Delete Job Request',
    description: 'Request to submit a job to delete external users from the current enterprise.',
  },
)

export const ExternalUsersSubmitDeleteJobResponseSchema = t.Object(
  {
    entries: t.Array(ExternalUserDeletionResultSchema, {
      description: 'Array of results of each external user deletion request.',
    }),
  },
  {
    title: 'External Users Submit Delete Job Response',
    description:
      'Multi-status response containing the result for each external user deletion request.',
  },
)

export const FolderReferenceSchema = t.Object(
  {
    type: t.Literal('folder', {
      example: 'folder',
      description: 'The value will always be `folder`.',
    }),
    id: t.String({ example: '42037322', description: 'ID of the folder.' }),
  },
  { title: 'Folder reference', description: 'Folder reference.' },
)

export const GroupBaseSchema = t.Object(
  {
    id: t.String({ example: '11446498', description: 'The unique identifier for this object.' }),
    type: t.Literal('group', {
      example: 'group',
      description: 'The value will always be `group`.',
    }),
  },
  { title: 'Group (Base)', description: 'A base representation of a group.' },
)

export const GroupMiniSchema = t.Intersect(
  [
    GroupBaseSchema,
    t.Object({
      name: t.Optional(t.String({ example: 'Support', description: 'The name of the group.' })),
      group_type: t.Optional(
        t.UnionEnum(['managed_group', 'all_users_group'], {
          example: 'managed_group',
          description: 'The type of the group.',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Group (Mini)',
    description: 'Mini representation of a group, including id and name of\ngroup.',
  },
)

export const HubBaseSchema = t.Object(
  {
    id: t.String({
      example: '12345',
      description:
        'The unique identifier that represent a Box Hub.\n\nThe ID for any Box Hub can be determined\nby visiting a Box Hub in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/hubs/123`\nthe `hub_id` is `123`.',
    }),
    type: t.Literal('hubs', { example: 'hubs', description: 'The value will always be `hubs`.' }),
  },
  { title: 'Box Hub (Base)', description: 'The bare basic representation of a Box Hub.' },
)

export const UserMiniSchema = t.Intersect(
  [
    UserBaseSchema,
    t.Object({
      name: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Aaron Levie',
          description: 'The display name of this user.',
        }),
      ),
      login: t.Optional(
        t.String({
          format: 'email',
          example: 'ceo@example.com',
          description: 'The primary email address of this user.',
        }),
      ),
    }),
  ],
  {
    title: 'User (Mini)',
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  },
)

export const HubSchema = t.Intersect(
  [
    HubBaseSchema,
    t.Object({
      title: t.Optional(
        t.String({ example: 'Contracts', description: 'The title given to the Box Hub.' }),
      ),
      description: t.Optional(
        t.String({
          example: 'All the contracts for the company.',
          description: 'The description of the Box Hub. First 200 characters are returned.',
        }),
      ),
      created_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43Z',
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
        }),
      ),
      updated_at: t.Optional(
        t.Date({
          example: '2012-12-12T10:53:43Z',
          description: 'The date and time when the Box Hub was last updated.',
        }),
      ),
      created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      updated_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
      view_count: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 506,
          description: 'The number of views for the Box Hub.',
        }),
      ),
      is_ai_enabled: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates if AI features are enabled for the Box Hub.',
        }),
      ),
      is_collaboration_restricted_to_enterprise: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates if collaboration is restricted to the enterprise.',
        }),
      ),
      can_non_owners_invite: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates if non-owners can invite others to the Box Hub.',
        }),
      ),
      can_shared_link_be_created: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates if a shared link can be created for the Box Hub.',
        }),
      ),
      can_public_shared_link_be_created: t.Optional(
        t.Boolean({
          example: true,
          description: 'Indicates if a public shared link can be created for the Box Hub.',
        }),
      ),
      copy_hub_access: t.Optional(
        t.UnionEnum(['all', 'company', 'none'], {
          example: 'company',
          description:
            'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
          default: undefined,
        }),
      ),
    }),
  ],
  {
    title: 'Box Hub',
    description:
      'A standard representation of a Box Hub, as returned from any\nBox Hubs API endpoints by default.',
  },
)

export const HubCollaborationUserSchema = t.Intersect(
  [
    UserBaseSchema,
    t.Object({
      name: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Aaron Levie',
          description:
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
        }),
      ),
      login: t.Optional(
        t.String({
          format: 'email',
          example: 'ceo@example.com',
          description:
            'The primary email address of this user. If the collaboration status is `pending`, an empty string is returned.',
        }),
      ),
    }),
  ],
  {
    title: 'Box Hub Collaboration User',
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  },
)

export const HubAccessGranteeSchema = t.Union([HubCollaborationUserSchema, GroupMiniSchema], {
  title: 'Box Hub Accessible By',
  description: 'The user or group that is granted access.',
})

export const HubDocumentBlockSchema = t.Object(
  {
    id: t.String({
      example: 'c9588f08-22d7-4d17-8ca9-f1e61c98c0bd',
      description: 'The unique identifier for this block.',
    }),
    parent_id: t.Optional(
      t.Union([
        t.String({
          example: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
          description:
            'The unique identifier of the parent block. Null for direct children of the page.',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'Box Hub Document Block', description: 'Base block in the Box Hub Document.' },
)

export const HubCalloutBoxTextBlockSchema = t.Intersect(
  [
    HubDocumentBlockSchema,
    t.Object({
      type: t.Optional(
        t.Literal('callout_box', {
          example: 'callout_box',
          description: 'The type of this block. The value is always `callout_box`.',
        }),
      ),
      fragment: t.Optional(
        t.String({
          example: 'This is the callout box',
          description: 'Text content of the block. Includes rich text formatting.',
        }),
      ),
    }),
  ],
  {
    title: 'Box Hub Callout Box Text Block',
    description: 'A callout box block in the Box Hub Document.',
  },
)

export const TermsOfServiceBaseSchema = t.Object(
  {
    id: t.String({
      example: '11446498',
      description: 'The unique identifier for this terms of service.',
    }),
    type: t.Literal('terms_of_service', {
      example: 'terms_of_service',
      description: 'The value will always be `terms_of_service`.',
    }),
  },
  {
    title: 'Terms of service (Base)',
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  },
)

export const HubCollaborationSchema = t.Object(
  {
    id: t.String({
      example: '12345678',
      description: 'The unique identifier for this collaboration.',
    }),
    type: t.Literal('hub_collaboration', {
      example: 'hub_collaboration',
      description: 'The value will always be `hub_collaboration`.',
    }),
    hub: t.Optional(HubBaseSchema),
    accessible_by: t.Optional(HubAccessGranteeSchema),
    role: t.Optional(
      t.String({
        example: 'editor',
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['accepted', 'pending', 'rejected'], {
        example: 'accepted',
        description:
          'The status of the collaboration invitation. If the status\nis `pending`, `login` and `name` return an empty string.',
        default: undefined,
      }),
    ),
    acceptance_requirements_status: t.Optional(
      t.Object({
        terms_of_service_requirement: t.Optional(
          t.Object({
            is_accepted: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                }),
                t.Null(),
              ]),
            ),
            terms_of_service: t.Optional(t.Intersect([TermsOfServiceBaseSchema, t.Unknown()])),
          }),
        ),
        strong_password_requirement: t.Optional(
          t.Object({
            enterprise_has_strong_password_required_for_external_users: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
              }),
            ),
            user_has_strong_password: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
        two_factor_authentication_requirement: t.Optional(
          t.Object({
            enterprise_has_two_factor_auth_enabled: t.Optional(
              t.Boolean({
                example: true,
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
              }),
            ),
            user_has_two_factor_authentication_enabled: t.Optional(
              t.Union([
                t.Boolean({
                  example: true,
                  description:
                    'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
      }),
    ),
  },
  {
    title: 'Box Hub Collaboration',
    description:
      'A Box Hub collaboration object grants a user or group access \nto a Box Hub with permissions defined by a specific role.',
  },
)

export const HubCollaborationCreateRequestSchema = t.Object(
  {
    hub: t.Object(
      {
        type: t.Literal('hubs', {
          example: 'hubs',
          description: 'The value will always be `hubs`.',
        }),
        id: t.String({ example: '42037322', description: 'ID of the object.' }),
      },
      { title: 'Box Hubs reference', description: 'Box Hubs reference.' },
    ),
    accessible_by: t.Object(
      {
        type: t.String({
          example: 'user',
          description:
            'The type of collaborator to invite.\nPossible values are `user` or `group`.',
        }),
        id: t.Optional(
          t.String({
            example: '23522323',
            description:
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
          }),
        ),
        login: t.Optional(
          t.String({
            example: 'john@example.com',
            description:
              'The email address of the user who gets access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
          }),
        ),
      },
      { description: 'The user or group who gets access to the item.' },
    ),
    role: t.String({
      example: 'editor',
      description:
        'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
    }),
  },
  {
    title: 'Box Hub Collaboration Create Request',
    description: 'Request body for creating a new Box Hub collaboration.',
  },
)

export const HubCollaborationsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(HubCollaborationSchema, { description: 'A list of Box Hub collaborations.' }),
      ),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Box Hub Collaborations', description: 'A list of Box Hub collaborations.' },
)

export const HubCollaborationUpdateRequestSchema = t.Object(
  {
    role: t.Optional(
      t.String({
        example: 'editor',
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      }),
    ),
  },
  {
    title: 'Box Hub Collaboration Update Request',
    description: 'Request body for updating an existing Box Hub collaboration.',
  },
)

export const HubCopyRequestSchema = t.Object(
  {
    title: t.Optional(
      t.String({
        maxLength: 50,
        example: 'Hub Title',
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'This is a description of the Box Hub.',
        description: 'Description of the Box Hub.',
      }),
    ),
    include_items: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
      }),
    ),
  },
  { title: 'Box Hub Copy Request', description: 'Request schema for copying a Box Hub.' },
)

export const HubCreateRequestSchema = t.Object(
  {
    title: t.String({
      maxLength: 50,
      example: 'Hub Title',
      description:
        'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
    }),
    description: t.Optional(
      t.String({
        example: 'This is a description of the Box Hub.',
        description: 'Description of the Box Hub.',
      }),
    ),
  },
  { title: 'Box Hub Create Request', description: 'Request schema for creating a new Box Hub.' },
)

export const HubDividerBlockSchema = t.Intersect(
  [
    HubDocumentBlockSchema,
    t.Object({
      type: t.Optional(
        t.Literal('divider', {
          example: 'divider',
          description: 'The type of this block. The value is always `divider`.',
        }),
      ),
    }),
  ],
  { title: 'Box Hub Divider Block', description: 'A divider block in the Box Hub Document.' },
)

export const HubParagraphTextBlockSchema = t.Intersect(
  [
    HubDocumentBlockSchema,
    t.Object({
      type: t.Optional(
        t.Literal('paragraph', {
          example: 'paragraph',
          description: 'The type of this block. The value is always `paragraph`.',
        }),
      ),
      fragment: t.Optional(
        t.String({
          example: 'This is the paragraph',
          description: 'Text content of the block. Includes rich text formatting.',
        }),
      ),
    }),
  ],
  {
    title: 'Box Hub Paragraph Text Block',
    description: 'A paragraph block in the Box Hub Document.',
  },
)

export const HubSectionTitleTextBlockSchema = t.Intersect(
  [
    HubDocumentBlockSchema,
    t.Object({
      type: t.Optional(
        t.Literal('section_title', {
          example: 'section_title',
          description: 'The type of this block. The value is always `section_title`.',
        }),
      ),
      fragment: t.Optional(
        t.String({
          example: 'This is the section title',
          description: 'Text content of the block. Includes rich text formatting.',
        }),
      ),
    }),
  ],
  {
    title: 'Box Hub Section Title Text Block',
    description: 'A section title block in the Box Hub Document.',
  },
)

export const HubItemListBlockSchema = t.Intersect(
  [
    HubDocumentBlockSchema,
    t.Object({
      type: t.Optional(
        t.Literal('item_list', {
          example: 'item_list',
          description: 'The type of this block. The value is always `item_list`.',
        }),
      ),
    }),
  ],
  { title: 'Box Hub Item List Block', description: 'An item list block in the Box Hub Document.' },
)

export const HubDocumentBlockEntrySchema = t.Union(
  [
    HubParagraphTextBlockSchema,
    HubSectionTitleTextBlockSchema,
    HubCalloutBoxTextBlockSchema,
    HubItemListBlockSchema,
    HubDividerBlockSchema,
  ],
  {
    title: 'Box Hub Document Block Entry',
    description:
      'A single block in a Hub Document Blocks list.\nText-bearing block types (`paragraph`, `section_title`, `callout_box`)\ninclude a `fragment` property with rich text content.',
  },
)

export const HubDocumentBlocksSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(HubDocumentBlockEntrySchema, { description: 'Ordered list of blocks.' }),
      type: t.Literal('document_blocks', {
        example: 'document_blocks',
        description: 'The value will always be `document_blocks`.',
      }),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Box Hub Document Blocks', description: 'A list of Hub Document blocks.' },
)

export const HubDocumentPageSchema = t.Object(
  {
    id: t.String({
      example: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
      description: 'The unique identifier for this page.',
    }),
    type: t.String({
      example: 'page',
      description: 'The type of this resource. The value is always `page`.',
    }),
    parent_id: t.Optional(
      t.Union([
        t.String({
          example: 'd97f7c26-0d9b-42a1-a00d-6e6db9619e0f',
          description: 'The unique identifier of the parent page. Null for root-level pages.',
        }),
        t.Null(),
      ]),
    ),
    title_fragment: t.String({
      example: 'This is the home page title',
      description: 'The title text of the page. Includes rich text formatting.',
    }),
  },
  { title: 'Box Hub Document Page', description: 'A Page in the Box Hub Document.' },
)

export const HubDocumentPagesSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(HubDocumentPageSchema, { description: 'Ordered list of pages.' }),
      type: t.Literal('document_pages', {
        example: 'document_pages',
        description: 'The value will always be `document_pages`.',
      }),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Box Hub Document Pages', description: 'A list of Hub Document Pages.' },
)

export const HubItemSchema = t.Object(
  {
    id: t.String({ example: '12345678', description: 'The unique identifier for this item.' }),
    type: t.UnionEnum(['file', 'folder', 'web_link'], {
      example: 'file',
      description: 'The type of the item.',
      default: undefined,
    }),
    name: t.String({ example: 'My File', description: 'The name of the item.' }),
  },
  {
    title: 'Box Hub Item',
    description: 'A Box Hub Item is a Box Item that is referenced in a Box Hub.',
  },
)

export const WeblinkReferenceSchema = t.Object(
  {
    type: t.Literal('web_link', {
      example: 'web_link',
      description: 'The value will always be `web_link`.',
    }),
    id: t.String({ example: '42037322', description: 'ID of the web link.' }),
  },
  { title: 'Web link reference', description: 'Web link reference.' },
)

export const HubItemReferenceSchema = t.Union(
  [FileReferenceSchema, FolderReferenceSchema, WeblinkReferenceSchema],
  {
    title: 'Box Hub Item Reference',
    description: 'Reference to an item that can be added to a Box Hub.',
  },
)

export const HubItemOperationSchema = t.Object(
  {
    action: t.UnionEnum(['add', 'remove'], {
      example: 'add',
      title: 'Box Hub Action',
      description: 'The action to perform on a Box Hub item.',
      default: undefined,
    }),
    item: HubItemReferenceSchema,
    parent_id: t.Optional(
      t.String({
        example: 'c9588f08-22d7-4d17-8ca9-f1e61c98c0bd',
        description:
          "The ID of the parent block to add the item to. Must be an Item List block. If not provided, the item will be added to the first page's first Item List block.",
      }),
    ),
  },
  { title: 'Box Hub Item Operation', description: 'An operation to perform on a Box Hub item.' },
)

export const HubItemOperationResultSchema = t.Object(
  {
    action: t.Optional(
      t.String({ example: 'add', description: 'The action performed on the item.' }),
    ),
    item: t.Optional(HubItemReferenceSchema),
    parent_id: t.Optional(
      t.String({
        example: '721d97d7-ac8a-4e5e-adb6-ef11af4e6d9e',
        description: 'The ID of the parent block the item was added to.',
      }),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The HTTP status code of the operation.',
      }),
    ),
    error: t.Optional(
      t.String({
        example: 'Item not found',
        description: 'Error message if the operation failed.',
      }),
    ),
  },
  { title: 'Box Hub Item Operation Result', description: 'Result of a Box Hub item operation.' },
)

export const HubItemsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(t.Array(HubItemSchema, { description: 'A list of Box Hub items.' })),
    }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Box Hub Items', description: 'A list of Box Hub items.' },
)

export const HubItemsManageRequestSchema = t.Object(
  {
    operations: t.Optional(
      t.Array(HubItemOperationSchema, {
        description: 'List of operations to perform on Box Hub items.',
      }),
    ),
  },
  {
    title: 'Box Hub Items Manage Request',
    description: 'Request schema for managing Box Hub items.',
  },
)

export const HubItemsManageResponseSchema = t.Object(
  {
    operations: t.Array(HubItemOperationResultSchema, {
      description: 'List of operations performed on Box Hub items.',
    }),
  },
  {
    title: 'Box Hub Items Manage Response',
    description: 'Response schema for the status of Box Hub items management operations.',
  },
)

export const HubsSchema = t.Intersect(
  [
    t.Object({ entries: t.Optional(t.Array(HubSchema, { description: 'A list of hubs.' })) }),
    t.Object(
      {
        limit: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1000,
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
          }),
        ),
        next_marker: t.Optional(
          t.Union([
            t.String({
              example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
              description: 'The marker for the start of the next page of results.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'The part of an API response that describes marker\nbased pagination.' },
    ),
  ],
  { title: 'Box Hubs', description: 'A paginated list of hubs.' },
)

export const HubUpdateRequestSchema = t.Object(
  {
    title: t.Optional(
      t.String({
        maxLength: 50,
        example: 'Hub Title',
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'This is a description of the Box Hub.',
        description: 'Description of the Box Hub.',
      }),
    ),
    is_ai_enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if AI features are enabled for the Box Hub.',
      }),
    ),
    is_collaboration_restricted_to_enterprise: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if collaboration is restricted to the enterprise.',
      }),
    ),
    can_non_owners_invite: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if non-owners can invite others to the Box Hub.',
      }),
    ),
    can_shared_link_be_created: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if a shared link can be created for the Box Hub.',
      }),
    ),
    can_public_shared_link_be_created: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if a public shared link can be created for the Box Hub.',
      }),
    ),
    copy_hub_access: t.Optional(
      t.UnionEnum(['all', 'company', 'none'], {
        example: 'company',
        description:
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Box Hub Update Request',
    description: 'Request schema for updating an existing Box Hub.',
  },
)

export const ShieldListContentCountrySchema = t.Object(
  {
    type: t.Literal('country', {
      example: 'country',
      description: 'The type of content in the shield list.',
    }),
    country_codes: t.Array(t.String(), {
      uniqueItems: true,
      example: ['US', 'PL'],
      description: 'List of country codes values.',
    }),
  },
  {
    title: 'Shield List Content (Country)',
    description: 'Representation of content of a Shield List that contains countries data.',
  },
)

export const ShieldListContentDomainSchema = t.Object(
  {
    type: t.Literal('domain', {
      example: 'domain',
      description: 'The type of content in the shield list.',
    }),
    domains: t.Array(t.String(), {
      uniqueItems: true,
      example: ['box.com', 'example.com'],
      description: 'List of domain.',
    }),
  },
  {
    title: 'Shield List Content (Domain)',
    description: 'Representation of content of a Shield List that contains domains data.',
  },
)

export const ShieldListContentEmailSchema = t.Object(
  {
    type: t.Literal('email', {
      example: 'email',
      description: 'The type of content in the shield list.',
    }),
    email_addresses: t.Array(t.String(), {
      uniqueItems: true,
      example: ['example1@box.com', 'example2@gmail.com'],
      description: 'List of emails.',
    }),
  },
  {
    title: 'Shield List Content (Email)',
    description: 'Representation of content of a Shield List that contains email addresses data.',
  },
)

export const ShieldListContentIpSchema = t.Object(
  {
    type: t.Literal('ip', {
      example: 'ip',
      description: 'The type of content in the shield list.',
    }),
    ip_addresses: t.Array(t.String(), {
      uniqueItems: true,
      example: ['127.0.0.1', '80.12.12.12/24'],
      description: 'List of ip addresses and CIDRs.',
    }),
  },
  {
    title: 'Shield List Content (IP)',
    description: 'Representation of content of a Shield List that contains ip addresses data.',
  },
)

export const ShieldListContentIntegrationSchema = t.Object(
  {
    type: t.Literal('integration', {
      example: 'integration',
      description: 'The type of content in the shield list.',
    }),
    integrations: t.Array(
      t.Object({
        id: t.Optional(
          t.String({
            example: '505e40b5-5d04-446a-9268-72a0ccc13669',
            description: 'The ID of the integration.',
          }),
        ),
      }),
      { uniqueItems: true, description: 'List of integration.' },
    ),
  },
  {
    title: 'Shield List Content (Integration)',
    description: 'Representation of content of a Shield List that contains integrations data.',
  },
)

export const ShieldListContentSchema = t.Union(
  [
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
    ShieldListContentIntegrationSchema,
  ],
  { title: 'Shield List Content', description: 'Representation of content of a Shield List.' },
)

export const ShieldListSchema = t.Object(
  {
    id: t.String({
      example: '90fb0e17-c332-40ed-b4f9-fa8908fbbb24',
      description: 'Unique identifier for the shield list.',
    }),
    type: t.String({ example: 'shield_list', description: 'Type of the object.' }),
    name: t.String({ example: 'Shield List Name', description: 'Name of the shield list.' }),
    enterprise: t.Intersect([EnterpriseReferenceSchema, t.Unknown()]),
    description: t.Optional(
      t.String({
        example: 'A list of things that are shielded',
        description: 'Description of Shield List.',
      }),
    ),
    created_at: t.Date({
      example: '2025-01-13T15:31:01.896Z',
      description: 'ISO date time string when this shield list object was created.',
    }),
    updated_at: t.Date({
      example: '2025-01-13T15:31:01.896Z',
      description: 'ISO date time string when this shield list object was updated.',
    }),
    content: t.Intersect([ShieldListContentSchema, t.Unknown()]),
  },
  { title: 'Shield List', description: 'A standard representation of a Shield List.' },
)

export const ShieldListMiniSchema = t.Object(
  {
    id: t.String({
      example: '12345678-1234-1234-1234-123456789012',
      description: 'Unique global identifier for this list.',
    }),
    type: t.Literal('shield_list', { example: 'shield_list', description: 'The type of object.' }),
    name: t.String({ example: 'My Shield List', description: 'Name of Shield List.' }),
    content: t.Object({
      type: t.Optional(
        t.String({
          example: 'country_code',
          description: 'The type of content in the shield list.',
        }),
      ),
    }),
  },
  { title: 'Shield List (Mini)', description: 'A mini representation of a Shield List.' },
)

export const ShieldListContentRequestSchema = t.Union(
  [
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
  ],
  {
    title: 'Shield List Content for requests',
    description: 'Representation of content of a Shield List.',
  },
)

export const ShieldListsSchema = t.Object({
  entries: t.Optional(
    t.Array(ShieldListMiniSchema, { description: 'A list of shield list objects.' }),
  ),
})

export const ShieldListsCreateSchema = t.Object(
  {
    name: t.String({ example: 'My Shield List', description: 'The name of the shield list.' }),
    description: t.Optional(
      t.String({
        example: 'A list of things that are shielded',
        description: 'Optional description of Shield List.',
      }),
    ),
    content: t.Intersect([ShieldListContentRequestSchema, t.Unknown()]),
  },
  {
    title: 'Create Shield List create request',
    description: 'The schema for Shield List create request.',
  },
)

export const ShieldListsUpdateSchema = t.Object(
  {
    name: t.String({ example: 'My Shield List', description: 'The name of the shield list.' }),
    description: t.Optional(
      t.String({
        example: 'A list of things that are shielded',
        description: 'Optional description of Shield List.',
      }),
    ),
    content: t.Intersect([ShieldListContentRequestSchema, t.Unknown()]),
  },
  {
    title: 'Create Shield List update request',
    description: 'The schema for Shield List update request.',
  },
)
