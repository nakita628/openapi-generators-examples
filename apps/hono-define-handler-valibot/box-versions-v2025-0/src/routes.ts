import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArchiveSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represents an archive.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('archive'),
      v.description('The value is always `archive`.'),
      v.metadata({ examples: ['archive'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description(
        'The name of the archive.\n\nThe following restrictions to the archive name apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.',
      ),
      v.metadata({ examples: ['Archive'] }),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The size of the archive in bytes.'),
      v.metadata({ examples: [123456789] }),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
      v.description('The description of the archive.'),
      v.metadata({ examples: ['This is an archive for important documents.'] }),
    ),
    owned_by: v.pipe(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The unique identifier that represents a user who owns the archive.'),
          v.metadata({ examples: ['12345'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('The value is always `user`.'),
          v.metadata({ examples: ['user'] }),
        ),
      }),
      v.description(
        'The part of an archive API response that describes the user who owns the archive.',
      ),
      v.metadata({ examples: [{ id: '12345', type: 'user' }] }),
    ),
  }),
  v.description(
    'An archive is a folder dedicated to storing content that is\nredundant, outdated, or trivial. Content in an archive is not accessible to its\nowner and collaborators.\nTo use this feature, you must request GCM scope for your Box application.',
  ),
)

export type Archive = v.InferOutput<typeof ArchiveSchema>

export const ArchivesSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(ArchiveSchema),
          v.description('A list in which each entry represents an archive object.'),
        ),
      }),
    ),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A list of archives.'),
)

export type Archives = v.InferOutput<typeof ArchivesSchema>

export const ClientErrorSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.literal('error'),
        v.description('The value will always be `error`.'),
        v.metadata({ examples: ['error'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP status of the response.'),
        v.metadata({ examples: [400] }),
      ),
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description('A Box-specific error code.'),
        v.metadata({ examples: ['item_name_invalid'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A short message describing the error.'),
        v.metadata({ examples: ['Method Not Allowed'] }),
      ),
      context_info: v.pipe(
        v.nullable(v.record(v.string(), v.any())),
        v.description(
          'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        ),
        v.metadata({ examples: [{ message: 'Something went wrong' }] }),
      ),
      help_url: v.pipe(
        v.string(),
        v.description('A URL that links to more information about why this error occurred.'),
        v.metadata({
          examples: [
            'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
          ],
        }),
      ),
      request_id: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        ),
        v.metadata({ examples: ['abcdef123456'] }),
      ),
    }),
  ),
  v.description('A generic error.'),
)

export type ClientError = v.InferOutput<typeof ClientErrorSchema>

export const CollaborationPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      is_co_owner_role_enabled: v.pipe(
        v.boolean(),
        v.description('The co-owner role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
      is_editor_role_enabled: v.pipe(
        v.boolean(),
        v.description('The editor role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
      is_previewer_role_enabled: v.pipe(
        v.boolean(),
        v.description('The previewer role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
      is_previewer_uploader_role_enabled: v.pipe(
        v.boolean(),
        v.description('The previewer uploader role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
      is_uploader_role_enabled: v.pipe(
        v.boolean(),
        v.description('The uploader role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
      is_viewer_role_enabled: v.pipe(
        v.boolean(),
        v.description('The viewer role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
      is_viewer_uploader_role_enabled: v.pipe(
        v.boolean(),
        v.description('The viewer uploader role is enabled for collaboration.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('The collaboration permissions.'),
)

export type CollaborationPermissions = v.InferOutput<typeof CollaborationPermissionsSchema>

export const CustomSessionDurationGroupItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Group ID (numerical).'),
        v.metadata({ examples: ['1234'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Group Name.'),
        v.metadata({ examples: ['Group Name'] }),
      ),
    }),
  ),
  v.description('A custom session duration group item.'),
)

export type CustomSessionDurationGroupItem = v.InferOutput<
  typeof CustomSessionDurationGroupItemSchema
>

export const DocGenBatchBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represents a Box Doc Gen batch.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('docgen_batch'),
      v.description('The value will always be `docgen_batch`.'),
      v.metadata({ examples: ['docgen_batch'] }),
    ),
  }),
  v.description(
    'The basic representation of a Box Doc Gen batch object. A Box Doc Gen batch contains one or more Box Doc Gen jobs.',
  ),
)

export type DocGenBatchBase = v.InferOutput<typeof DocGenBatchBaseSchema>

export const FileReferenceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('file'),
      v.description('The value will always be `file`.'),
      v.metadata({ examples: ['file'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('ID of the object.'),
      v.metadata({ examples: ['42037322'] }),
    ),
  }),
  v.description('File reference.'),
)

export type FileReference = v.InferOutput<typeof FileReferenceSchema>

export const FileVersionBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represent a file version.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('file_version'),
      v.description('The value will always be `file_version`.'),
      v.metadata({ examples: ['file_version'] }),
    ),
  }),
  v.description(
    'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  ),
)

export type FileVersionBase = v.InferOutput<typeof FileVersionBaseSchema>

export const DocGenDocumentGenerationDataSchema = v.pipe(
  v.object({
    generated_file_name: v.pipe(
      v.string(),
      v.description('File name of the output file.'),
      v.metadata({ examples: ['New_Template'] }),
    ),
    user_input: v.pipe(
      v.record(v.string(), v.any()),
      v.metadata({ examples: [{ name: 'Aaron Levie' }] }),
    ),
    external_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(36)),
        v.description(
          'An optional identifier supplied by the caller for this Box Doc Gen job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        ),
        v.metadata({ examples: ['111222_externalID'] }),
      ),
    ),
  }),
  v.description('The schema for for creating a Box Doc Gen job request.'),
)

export type DocGenDocumentGenerationData = v.InferOutput<typeof DocGenDocumentGenerationDataSchema>

export const DocGenBatchCreateRequestSchema = v.pipe(
  v.object({
    file: v.intersect([
      FileReferenceSchema,
      v.pipe(
        v.any(),
        v.description('A Box Doc Gen template that is used to generate the document.'),
      ),
    ]),
    file_version: v.optional(
      v.intersect([
        FileVersionBaseSchema,
        v.pipe(v.any(), v.description('File version of a template.')),
      ]),
    ),
    input_source: v.pipe(
      v.string(),
      v.description(
        'Source of input. The value has to be `api` for all the API-based document generation requests.',
      ),
      v.metadata({ examples: ['api'] }),
    ),
    destination_folder: v.intersect([
      v.pipe(
        v.object({
          type: v.pipe(
            v.literal('folder'),
            v.description('The value will always be `folder`.'),
            v.metadata({ examples: ['folder'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('ID of the folder.'),
            v.metadata({ examples: ['42037322'] }),
          ),
        }),
        v.description('Folder reference.'),
      ),
      v.pipe(v.any(), v.description('Destination folder for the generated files.')),
    ]),
    output_type: v.pipe(
      v.string(),
      v.description('Type of the output file.'),
      v.metadata({ examples: ['docx'] }),
    ),
    document_generation_data: v.array(DocGenDocumentGenerationDataSchema),
  }),
  v.description('The schema for creating a Box Doc Gen job batch request.'),
)

export type DocGenBatchCreateRequest = v.InferOutput<typeof DocGenBatchCreateRequestSchema>

export const DocGenJobBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier that represent a Box Doc Gen job.'),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('docgen_job'),
      v.description('The value will always be `docgen_job`.'),
      v.metadata({ examples: ['docgen_job'] }),
    ),
  }),
  v.description('The basic representation of a Box Doc Gen job.'),
)

export type DocGenJobBase = v.InferOutput<typeof DocGenJobBaseSchema>

export const DocGenJobSchema = v.pipe(
  v.intersect([
    DocGenJobBaseSchema,
    v.partial(
      v.object({
        external_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description(
            'An optional identifier supplied by the caller when the Box Doc Gen\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
          ),
          v.metadata({ examples: ['111222_externalID'] }),
        ),
        batch: v.intersect([
          DocGenBatchBaseSchema,
          v.pipe(v.any(), v.description('Box Doc Gen batch that the job belongs to.')),
        ]),
        template_file: v.intersect([
          FileReferenceSchema,
          v.pipe(v.any(), v.description('Box Doc Gen template used in the job.')),
        ]),
        template_file_version: v.intersect([
          FileVersionBaseSchema,
          v.pipe(v.any(), v.description('File version of a template.')),
        ]),
        output_file: v.intersect([
          v.union([
            FileReferenceSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.pipe(
            v.any(),
            v.description(
              'The output file of the job. This property is `null` until the job is completed.',
            ),
          ),
        ]),
        output_file_version: v.intersect([
          v.union([
            FileVersionBaseSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.pipe(
            v.any(),
            v.description(
              'File version of the output file. This property is `null` until the job is completed.',
            ),
          ),
        ]),
        status: v.pipe(
          v.picklist(['submitted', 'completed', 'failed', 'completed_with_error', 'pending']),
          v.description('Status of the job.'),
          v.metadata({ examples: ['completed'] }),
        ),
        output_type: v.pipe(
          v.string(),
          v.description('Type of the generated file.'),
          v.metadata({ examples: ['docx'] }),
        ),
        failures: v.pipe(
          v.nullable(
            v.object({
              errors: v.pipe(
                v.array(v.string()),
                v.description('A list of errors that occurred during document generation.'),
                v.metadata({
                  examples: [["The tag 'customer_name' was not provided in the input data."]],
                }),
              ),
              warnings: v.pipe(
                v.array(v.string()),
                v.description('A list of warnings that occurred during document generation.'),
                v.metadata({
                  examples: [
                    ["The tag 'optional_field' was provided but not used in the template."],
                  ],
                }),
              ),
            }),
          ),
          v.description('Errors and warnings that occurred during document generation.'),
        ),
      }),
    ),
  ]),
  v.description('A standard representation of a Box Doc Gen job.'),
)

export type DocGenJob = v.InferOutput<typeof DocGenJobSchema>

export const UserBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this user.'),
      v.metadata({ examples: ['11446498'] }),
    ),
    type: v.pipe(
      v.literal('user'),
      v.description('The value will always be `user`.'),
      v.metadata({ examples: ['user'] }),
    ),
  }),
  v.description('A mini representation of a user, used when\nnested within another resource.'),
)

export type UserBase = v.InferOutput<typeof UserBaseSchema>

export const EnterpriseReferenceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this enterprise.'),
        v.metadata({ examples: ['1910967'] }),
      ),
      type: v.pipe(
        v.literal('enterprise'),
        v.description('The value will always be `enterprise`.'),
        v.metadata({ examples: ['enterprise'] }),
      ),
    }),
  ),
  v.description('A reference to an enterprise, used when\nnested within another resource.'),
)

export type EnterpriseReference = v.InferOutput<typeof EnterpriseReferenceSchema>

export const DocGenJobFullSchema = v.pipe(
  v.intersect([
    DocGenJobSchema,
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.description('Time of job creation.'),
          v.metadata({ examples: ['2022-05-11T10:56:11-07:00'], readOnly: true }),
        ),
        created_by: v.intersect([
          UserBaseSchema,
          v.pipe(v.any(), v.description('User who created the job.')),
        ]),
        enterprise: v.intersect([
          EnterpriseReferenceSchema,
          v.pipe(v.any(), v.description('ID of the enterprise.')),
        ]),
        source: v.pipe(
          v.string(),
          v.description('Source of the request.'),
          v.metadata({ examples: ['api'], readOnly: true }),
        ),
      }),
    ),
  ]),
  v.description('A full representation of a Box Doc Gen job.'),
)

export type DocGenJobFull = v.InferOutput<typeof DocGenJobFullSchema>

export const DocGenJobsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
    v.partial(
      v.object({ entries: v.pipe(v.array(DocGenJobSchema), v.description('List of jobs.')) }),
    ),
  ]),
  v.description('A list of Box Doc Gen jobs with a standard set of parameters.'),
)

export type DocGenJobs = v.InferOutput<typeof DocGenJobsSchema>

export const DocGenJobsFullSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
    v.partial(
      v.object({ entries: v.pipe(v.array(DocGenJobFullSchema), v.description('List of jobs.')) }),
    ),
  ]),
  v.description('A list of Box Doc Gen jobs with a full set of parameters.'),
)

export type DocGenJobsFull = v.InferOutput<typeof DocGenJobsFullSchema>

export const DocGenTagSchema = v.pipe(
  v.object({
    tag_content: v.pipe(
      v.string(),
      v.description('The content of the tag.'),
      v.metadata({ examples: ['{{item.name}}'], readOnly: true }),
    ),
    tag_type: v.pipe(
      v.picklist(['text', 'arithmetic', 'conditional', 'for-loop', 'table-loop', 'image']),
      v.description('Type of the tag.'),
      v.metadata({ examples: ['text'], readOnly: true }),
    ),
    json_paths: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['products.name'], readOnly: true }))),
      v.description('List of the paths.'),
      v.metadata({ examples: [['products', 'products.name']], readOnly: true }),
    ),
  }),
  v.description('A Box Doc Gen template tag object.'),
)

export type DocGenTag = v.InferOutput<typeof DocGenTagSchema>

export const DocGenTagsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
    v.partial(
      v.object({ entries: v.pipe(v.array(DocGenTagSchema), v.description('List of tags.')) }),
    ),
  ]),
  v.description('A list of Box Doc Gen tags.'),
)

export type DocGenTags = v.InferOutput<typeof DocGenTagsSchema>

export const DocGenTagsProcessingMessageSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('A message informing the user that document tags are still being processed.'),
      v.metadata({ examples: ['Processing tags for this file.'], readOnly: true }),
    ),
  }),
  v.description('A message informing the user that document tags are still being processed.'),
)

export type DocGenTagsProcessingMessage = v.InferOutput<typeof DocGenTagsProcessingMessageSchema>

export const DocGenTemplateBaseSchema = v.pipe(
  v.partial(
    v.object({
      file: v.intersect([
        FileReferenceSchema,
        v.pipe(v.any(), v.description('Enable the file to generate a document from.')),
      ]),
    }),
  ),
  v.description(
    'A base representation of a Box Doc Gen template, used when\nnested within another resource.',
  ),
)

export type DocGenTemplateBase = v.InferOutput<typeof DocGenTemplateBaseSchema>

export const DocGenTemplateSchema = v.pipe(
  v.intersect([
    DocGenTemplateBaseSchema,
    v.partial(
      v.object({
        file_name: v.pipe(
          v.nullable(v.string()),
          v.description('The name of the template.'),
          v.metadata({ examples: ['Official contract'] }),
        ),
      }),
    ),
  ]),
  v.description('A Box Doc Gen template object.'),
)

export type DocGenTemplate = v.InferOutput<typeof DocGenTemplateSchema>

export const DocGenTemplateCreateRequestSchema = v.pipe(
  v.object({
    file: v.intersect([
      FileReferenceSchema,
      v.pipe(
        v.any(),
        v.description('Marks the file as a Box Doc Gen template to generate the document from.'),
      ),
    ]),
  }),
  v.description('The schema for marking document as Box Doc Gen template.'),
)

export type DocGenTemplateCreateRequest = v.InferOutput<typeof DocGenTemplateCreateRequestSchema>

export const DocGenTemplatesSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
    v.partial(
      v.object({
        entries: v.pipe(v.array(DocGenTemplateSchema), v.description('A list of templates.')),
      }),
    ),
  ]),
  v.description('List of Box Doc Gen templates.'),
)

export type DocGenTemplates = v.InferOutput<typeof DocGenTemplatesSchema>

export const EnterpriseConfigurationItemSchema = v.pipe(
  v.partial(
    v.object({
      is_used: v.pipe(
        v.boolean(),
        v.description('Indicates whether a configuration is used for a given enterprise.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('The basic data included in each enterprise configuration response object.'),
)

export type EnterpriseConfigurationItem = v.InferOutput<typeof EnterpriseConfigurationItemSchema>

export const EnterpriseConfigurationItemBooleanSchema = v.pipe(
  v.intersect([
    EnterpriseConfigurationItemSchema,
    v.partial(
      v.object({
        value: v.pipe(
          v.nullable(v.boolean()),
          v.description('The value of the enterprise configuration as a boolean.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  ]),
  v.description('An enterprise configuration item with a boolean type value.'),
)

export type EnterpriseConfigurationItemBoolean = v.InferOutput<
  typeof EnterpriseConfigurationItemBooleanSchema
>

export const EnterpriseConfigurationItemStringSchema = v.pipe(
  v.intersect([
    EnterpriseConfigurationItemSchema,
    v.partial(
      v.object({
        value: v.pipe(
          v.nullable(v.string()),
          v.description('The value of the enterprise configuration as a string.'),
          v.metadata({ examples: ['value of configuration'] }),
        ),
      }),
    ),
  ]),
  v.description('An enterprise configuration item with a string type value.'),
)

export type EnterpriseConfigurationItemString = v.InferOutput<
  typeof EnterpriseConfigurationItemStringSchema
>

export const EnterpriseConfigurationItemIntegerSchema = v.pipe(
  v.intersect([
    EnterpriseConfigurationItemSchema,
    v.partial(
      v.object({
        value: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The value of the enterprise configuration as an integer.'),
          v.metadata({ examples: [1234] }),
        ),
      }),
    ),
  ]),
  v.description('An enterprise configuration item with a integer type value.'),
)

export type EnterpriseConfigurationItemInteger = v.InferOutput<
  typeof EnterpriseConfigurationItemIntegerSchema
>

export const ExternalCollabSecuritySettingsSchema = v.pipe(
  v.partial(
    v.object({
      denylist_domains: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        v.description(
          'List of domains that are not allowed for external collaboration. Applies if state is `denylist`.',
        ),
        v.metadata({ examples: [['example.com']] }),
      ),
      denylist_emails: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['spam@example.com'] }))),
        v.description(
          'List of email addresses that are not allowed for external collaboration. Applies if state is `denylist`.',
        ),
        v.metadata({ examples: [['spam@example.com']] }),
      ),
      allowlist_domains: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['example.com'] }))),
        v.description(
          'List of domains that are allowed for external collaboration. Applies if state is `allowlist`.',
        ),
        v.metadata({ examples: [['example.com']] }),
      ),
      allowlist_emails: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['mail@example.com'] }))),
        v.description(
          'List of email addresses that are allowed for external collaboration. Applies if state is `allowlist`.',
        ),
        v.metadata({ examples: [['mail@example.com']] }),
      ),
      state: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The state of the external collaboration security settings. Possible values include `enabled`, `disabled`, `allowlist`, and `denylist`.',
        ),
        v.metadata({ examples: ['enabled'] }),
      ),
      scheduled_status: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The status of the scheduling to apply external collaboration security settings. Possible values include `in_progress`, `scheduled`, `completed`, `failed`, and `scheduled_immediate`.',
        ),
        v.metadata({ examples: ['inprogress'] }),
      ),
      scheduled_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Scheduled at.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      factor_type_settings: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Factor type for the external collaborators authentication. Possible values include `totp`, `any`, or `unknown`.',
        ),
        v.metadata({ examples: ['totp'] }),
      ),
    }),
  ),
  v.description('External collaboration security settings.'),
)

export type ExternalCollabSecuritySettings = v.InferOutput<
  typeof ExternalCollabSecuritySettingsSchema
>

export const KeysafeSettingsSchema = v.pipe(
  v.partial(
    v.object({
      keysafe_enabled: v.pipe(
        v.boolean(),
        v.description('Whether KeySafe addon is enabled for the enterprise.'),
        v.metadata({ examples: [true] }),
      ),
      cloud_provider: v.pipe(
        v.nullable(v.string()),
        v.description('The cloud provider.'),
        v.metadata({ examples: [''] }),
      ),
      key_id: v.pipe(
        v.nullable(v.string()),
        v.description('The key ID.'),
        v.metadata({ examples: ['1234'] }),
      ),
      account_id: v.pipe(
        v.nullable(v.string()),
        v.description('The account ID.'),
        v.metadata({ examples: ['1234'] }),
      ),
      location_id: v.pipe(
        v.nullable(v.string()),
        v.description('The location ID.'),
        v.metadata({ examples: ['1234'] }),
      ),
      project_id: v.pipe(
        v.nullable(v.string()),
        v.description('The project ID.'),
        v.metadata({ examples: ['1234'] }),
      ),
      keyring_id: v.pipe(
        v.nullable(v.string()),
        v.description('The key ring ID.'),
        v.metadata({ examples: ['1234'] }),
      ),
    }),
  ),
  v.description('The KeySafe settings.'),
)

export type KeysafeSettings = v.InferOutput<typeof KeysafeSettingsSchema>

export const EnterpriseConfigurationSecuritySchema = v.pipe(
  v.partial(
    v.object({
      is_managed_user_signup_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Determines if users are allowed to sign up on their own.')),
      ]),
      is_managed_user_signup_notification_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Determines if users must sign up with your corporate email.'),
        ),
      ]),
      is_managed_user_signup_corporate_email_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('When enabled, admin are emailed when new users are added.')),
      ]),
      is_new_user_notification_daily_digest_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Depends on `is_managed_user_signup_corporate_email_enabled`. A true value represents `In daily summary emails`. A false value represents `Immediately`.',
          ),
        ),
      ]),
      is_managed_user_email_change_disabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('When enabled, prevents users from changing their primary email address.'),
        ),
      ]),
      is_multi_factor_auth_required: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if multi-factor authentication is required for all managed users.',
          ),
        ),
      ]),
      is_weak_password_prevention_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When enabled, prevents common words / email address to be used in a password.',
          ),
        ),
      ]),
      is_password_leak_detection_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables exposed password detection.')),
      ]),
      last_password_reset_at: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.partial(
          v.object({
            value: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When an enterprise password reset was last applied.'),
              v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
            ),
          }),
        ),
      ]),
      is_password_request_notification_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When enabled, admins are notified when users request a forget password email.',
          ),
        ),
      ]),
      is_password_change_notification_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'When enabled, admins are notified when users change passwords in Settings.',
          ),
        ),
      ]),
      is_strong_password_for_ext_collab_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Requires strong passwords for External Collaborators.')),
      ]),
      is_managed_user_migration_disabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Disables users from being migrated in or out of the enterprise.'),
        ),
      ]),
      join_link: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_url` is not used.',
          ),
        ),
      ]),
      join_url: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_link` is not used.',
          ),
        ),
      ]),
      failed_login_attempts_to_trigger_admin_notification: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Number of failed login attempts before the primary admin is notified.'),
        ),
      ]),
      password_min_length: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('Minimum number of characters required for passwords.')),
      ]),
      password_min_uppercase_characters: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(
          v.any(),
          v.description('Minimum number of upper case characters required in passwords.'),
        ),
      ]),
      password_min_numeric_characters: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('Minimum number of numbers required in passwords.')),
      ]),
      password_min_special_characters: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('Minimum number of symbols required in passwords.')),
      ]),
      password_reset_frequency: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if users must reset their passwords every specified time period.',
          ),
        ),
      ]),
      previous_password_reuse_limit: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description('Number of previous passwords users are prevented from using.'),
        ),
      ]),
      session_duration: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Value indicating time from the last activity a user can remain logged in without activity before being logged out.',
          ),
        ),
      ]),
      external_collab_multi_factor_auth_settings: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(
          v.any(),
          v.description('External Collaborators multi-factor authentication settings.'),
        ),
        v.partial(
          v.object({
            value: v.intersect([
              v.union([
                ExternalCollabSecuritySettingsSchema,
                v.pipe(
                  v.nullable(v.partial(v.strictObject({}))),
                  v.description('The definition for a null schema type in OpenAPI `3.0`.'),
                ),
              ]),
              v.pipe(v.any(), v.description('External collab security settings.')),
            ]),
          }),
        ),
      ]),
      keysafe: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.partial(
          v.object({
            value: v.intersect([
              v.union([
                KeysafeSettingsSchema,
                v.pipe(
                  v.nullable(v.partial(v.strictObject({}))),
                  v.description('The definition for a null schema type in OpenAPI `3.0`.'),
                ),
              ]),
              v.pipe(v.any(), v.description('Keysafe settings.')),
            ]),
          }),
        ),
      ]),
      is_custom_session_duration_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables custom session duration for select users.')),
      ]),
      custom_session_duration_value: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Value indicating duration users from specified groups can remain logged in without activity before being logged out.',
          ),
        ),
      ]),
      custom_session_duration_groups: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(v.any(), v.description('Groups for custom session duration.')),
        v.partial(v.object({ value: v.array(CustomSessionDurationGroupItemSchema) })),
      ]),
      multi_factor_auth_type: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description('Managed Users multi-factor authentication requirement method type.'),
        ),
      ]),
      enforced_mfa_frequency: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(
          v.any(),
          v.description(
            'Managed Users multi-factor authentication frequency. The default authentication frequency is set to 30 days, with authentication time calculated from the most recent successful MFA login.',
          ),
        ),
        v.partial(
          v.object({
            value: v.partial(
              v.object({
                days: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Number of days before the user is required to authenticate again.',
                  ),
                  v.metadata({ examples: [30] }),
                ),
                hours: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Number of hours before the user is required to authenticate again.',
                  ),
                  v.metadata({ examples: [24] }),
                ),
              }),
            ),
          }),
        ),
      ]),
    }),
  ),
  v.description('The enterprise configuration for the security category.'),
)

export type EnterpriseConfigurationSecurity = v.InferOutput<
  typeof EnterpriseConfigurationSecuritySchema
>

export const UserOrGroupReferenceSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['user', 'group']),
        v.description('The type `user` or `group`.'),
        v.metadata({ examples: ['user'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The identifier of the user or group.'),
        v.metadata({ examples: ['12345'] }),
      ),
    }),
  ),
  v.description('A reference to a user or group.'),
)

export type UserOrGroupReference = v.InferOutput<typeof UserOrGroupReferenceSchema>

export const EnterpriseFeatureSettingSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.nullable(v.string()),
        v.description('The identifier of the enterprise feature setting.'),
        v.metadata({
          examples: ['eyJlbnRlcnByaXNlSWQiOiIxMTExNDQyNzY3IiwiZmVhdHVyZUlkIjoiY2FudmFzIn0='],
        }),
      ),
      feature: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.nullable(v.string()),
              v.description('The identifier of the feature.'),
              v.metadata({ examples: ['canvas'] }),
            ),
          }),
        ),
        v.description('The feature.'),
      ),
      state: v.pipe(
        v.nullable(v.string()),
        v.description('The state of the feature.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      can_configure: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the feature can be configured.'),
        v.metadata({ examples: [true] }),
      ),
      is_configured: v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the feature is configured.'),
        v.metadata({ examples: [true] }),
      ),
      allowlist: v.pipe(
        v.nullable(v.array(UserOrGroupReferenceSchema)),
        v.description(
          'Enterprise feature setting is enabled for only this set of users and groups.',
        ),
      ),
      denylist: v.pipe(
        v.nullable(v.array(UserOrGroupReferenceSchema)),
        v.description(
          'Enterprise feature setting is enabled for everyone except this set of users and groups.',
        ),
      ),
    }),
  ),
  v.description('An enterprise feature setting.'),
)

export type EnterpriseFeatureSetting = v.InferOutput<typeof EnterpriseFeatureSettingSchema>

export const EnterpriseFeatureSettingsItemSchema = v.pipe(
  v.intersect([
    EnterpriseConfigurationItemSchema,
    v.pipe(v.any(), v.description('The enterprise feature settings.')),
    v.partial(v.object({ value: EnterpriseFeatureSettingSchema })),
  ]),
  v.description('An enterprise feature settings item.'),
)

export type EnterpriseFeatureSettingsItem = v.InferOutput<
  typeof EnterpriseFeatureSettingsItemSchema
>

export const SharedLinkPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      shared_links_option: v.pipe(
        v.nullable(v.string()),
        v.description('The selected option for shared links permissions.'),
        v.metadata({ examples: ['settings_shared_link_preview'] }),
      ),
      default_shared_link_type: v.pipe(
        v.nullable(v.string()),
        v.description('The default shared link type.'),
        v.metadata({ examples: ['settings_default_shared_link_preview'] }),
      ),
      notes_shared_link_option: v.pipe(
        v.nullable(v.string()),
        v.description('The selected option for notes shared links permissions.'),
        v.metadata({ examples: ['settings_notes_option_to_edit'] }),
      ),
      default_notes_shared_link_type: v.pipe(
        v.nullable(v.string()),
        v.description('The default notes shared link type.'),
        v.metadata({ examples: ['settings_default_notes_shared_link_to_edit'] }),
      ),
    }),
  ),
  v.description('The shared link permissions for the enterprise.'),
)

export type SharedLinkPermissions = v.InferOutput<typeof SharedLinkPermissionsSchema>

export const ListUserSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The ID of the user.'),
        v.metadata({ examples: [1234] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the user.'),
        v.metadata({ examples: ['John Doe'] }),
      ),
      email: v.pipe(
        v.nullable(v.string()),
        v.description('The email of the user.'),
        v.metadata({ examples: ['johndoe@box.com'] }),
      ),
    }),
  ),
  v.description('A user in allowlist or denylist.'),
)

export type ListUser = v.InferOutput<typeof ListUserSchema>

export const EnterpriseConfigurationContentAndSharingSchema = v.pipe(
  v.partial(
    v.object({
      enterprise_feature_settings: v.array(EnterpriseFeatureSettingsItemSchema),
      sharing_item_type: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description('The selected option for the type of items that sharing is enable for.'),
        ),
      ]),
      shared_link_company_definition: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The definition of the company for shared links (such as `enterprise_id`, `users_with_email_domain`).',
          ),
        ),
      ]),
      shared_link_access: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('The selected option for who has access to shared links.')),
      ]),
      shared_link_default_access: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('The selected option for the access level of shared links.')),
      ]),
      shared_link_default_permissions_selected: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(v.any(), v.description('The permissions selected for shared links for each type.')),
        v.partial(v.object({ value: SharedLinkPermissionsSchema })),
      ]),
      is_open_custom_urls_disabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Disables custom shared link URLs for public access.')),
      ]),
      is_custom_domain_hidden_in_shared_link: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Hides the custom domain in shared links.')),
      ]),
      collaboration_permissions: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.partial(v.object({ value: CollaborationPermissionsSchema })),
      ]),
      default_collaboration_role: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('The current default collaboration role.')),
      ]),
      is_invite_privilege_restricted: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Restrict invites to only admin, folder owners, and co-owners.'),
        ),
      ]),
      collaboration_restrictions: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(v.any(), v.description('The collaboration restrictions for the enterprise.')),
        v.partial(
          v.object({
            value: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description(
                    'The collaboration restriction. Possible values: `internal`, `external`.',
                  ),
                  v.metadata({ examples: ['internal'] }),
                ),
              ),
              v.metadata({ examples: [['internal']] }),
            ),
          }),
        ),
      ]),
      is_collaborator_invite_links_disabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Disables users to invite collaborators using invite links.'),
        ),
      ]),
      is_invite_group_collaborator_disabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Disables users to invite group collaborators.')),
      ]),
      is_ownership_transfer_restricted: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Prevents ownership transfer to external users.')),
      ]),
      external_collaboration_status: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(
          v.any(),
          v.description(
            'The external collaboration status.\nPossible values: `enable_external_collaboration`, `limit_collaboration_to_allowlisted_domains`, `limit_collaboration_to_users_within_enterprise`.',
          ),
        ),
        v.partial(
          v.object({
            value: v.pipe(
              v.nullable(v.string()),
              v.description('The external collaboration status.'),
              v.metadata({ examples: ['enable_external_collaboration'] }),
            ),
          }),
        ),
      ]),
      external_collaboration_allowlist_users: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(v.any(), v.description('The external collaboration allowlist users.')),
        v.partial(v.object({ value: v.array(ListUserSchema) })),
      ]),
      is_watermarking_enterprise_feature_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables watermarking enterprise feature.')),
      ]),
      is_root_content_creation_restricted: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Only admins can create and delete first-level folders, files, and bookmarks.',
          ),
        ),
      ]),
      is_tag_creation_restricted: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Only selected users can create tags.')),
      ]),
      tag_creation_restriction: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('The selected option for tag creation restriction.')),
      ]),
      is_email_uploads_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables email uploads.')),
      ]),
      is_custom_settings_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables custom settings.')),
      ]),
      is_forms_login_required: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Require uploaders to log in with a Box account for Forms.')),
      ]),
      is_forms_branding_default_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Company brand color and logo defaults to Logo for use on Brand Color for Forms.',
          ),
        ),
      ]),
      is_cc_free_trial_active: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Indicates if the enterprise is on a free trial.')),
      ]),
      is_file_request_editors_allowed: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if editors are allowed for file requests feature.'),
        ),
      ]),
      is_file_request_branding_default_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Company brand color and logo defaults to Logo for use on Brand Color for File Requests.',
          ),
        ),
      ]),
      is_file_request_login_required: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Require uploaders to log in with a Box account for File Requests.'),
        ),
      ]),
      is_shared_links_expiration_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables shared links expiration.')),
      ]),
      shared_links_expiration_days: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('The expiration time for shared links.')),
      ]),
      is_public_shared_links_expiration_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables public shared links expiration.')),
      ]),
      public_shared_links_expiration_days: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('The expiration time for public shared links.')),
      ]),
      shared_expiration_target: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description('The selected option of types for applying shared link expiration.'),
        ),
      ]),
      is_shared_links_expiration_notification_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables shared links expiration notification.')),
      ]),
      shared_links_expiration_notification_days: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('The number of days before expiration to notify users.')),
      ]),
      is_shared_links_expiration_notification_prevented: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description('Prevents users from disabling shared links expiration notification.'),
        ),
      ]),
      is_auto_delete_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables auto delete.')),
      ]),
      auto_delete_days: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('The number of days before auto delete.')),
      ]),
      is_auto_delete_expiration_modification_prevented: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Prevents users from modifying auto delete expiration.')),
      ]),
      auto_delete_target: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('The selected option of types for applying auto delete.')),
      ]),
      is_collaboration_expiration_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables collaboration expiration.')),
      ]),
      collaboration_expiration_days: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(v.any(), v.description('The number of days before collaboration expiration.')),
      ]),
      is_collaboration_expiration_modification_prevented: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Prevents users from modifying collaboration expiration.')),
      ]),
      is_collaboration_expiration_notification_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Enables collaboration expiration notification.')),
      ]),
      collaboration_expiration_target: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description('The selected option of types for applying collaboration expiration.'),
        ),
      ]),
      trash_auto_clear_time: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(
          v.any(),
          v.description('The time before items are permanently deleted from the trash in seconds.'),
        ),
      ]),
      permanent_deletion_access: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description('The selected option for who can delete items from the trash.'),
        ),
      ]),
      permanent_deletion_allowlist_users: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(
          v.any(),
          v.description('The allowlist users for permanently deleting items from the trash.'),
        ),
        v.partial(v.object({ value: v.array(ListUserSchema) })),
      ]),
    }),
  ),
  v.description('The enterprise configuration for the content and sharing category.'),
)

export type EnterpriseConfigurationContentAndSharing = v.InferOutput<
  typeof EnterpriseConfigurationContentAndSharingSchema
>

export const UserTrackingCodeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The ID of the user tracking code.'),
        v.metadata({ examples: [1234] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the user tracking code.'),
        v.metadata({ examples: ['Employee ID'] }),
      ),
    }),
  ),
  v.description('A user tracking code.'),
)

export type UserTrackingCode = v.InferOutput<typeof UserTrackingCodeSchema>

export const EnterpriseConfigurationUserSettingsSchema = v.pipe(
  v.partial(
    v.object({
      enterprise_feature_settings: v.array(EnterpriseFeatureSettingsItemSchema),
      user_invites_expiration_time_frame: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the time frame for any unaccepted invitation to your Box enterprise account to expire.',
          ),
        ),
        v.pipe(v.any(), v.metadata({ examples: [{ is_used: true, value: '7 days' }] })),
      ]),
      is_username_change_restricted: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if users are restricted from changing their username in Account Settings.',
          ),
        ),
      ]),
      is_box_sync_restricted_for_new_users: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Determines if Box Sync is restricted for new users.')),
      ]),
      is_view_all_users_enabled_for_new_users: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if new users can see all managed users in their contacts when inviting collaborators.',
          ),
        ),
      ]),
      is_device_limit_exemption_enabled_for_new_users: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if new users are exempt from the maximum number of devices specified in the Device Protection settings.',
          ),
        ),
      ]),
      is_external_collaboration_restricted_for_new_users: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if new users will not be allowed to create folders that can have external collaborators.',
          ),
        ),
      ]),
      is_unlimited_storage_enabled_for_new_users: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Determines if new users are given unlimited storage.')),
      ]),
      new_user_default_storage_limit: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the default storage limit for new users. Does not apply if `is_unlimited_storage_enabled_for_new_users` is true.',
          ),
        ),
      ]),
      new_user_default_timezone: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('Determines the default timezone for new users.')),
        v.pipe(
          v.any(),
          v.metadata({ examples: [{ is_used: true, value: 'GMT-05:00 America\\/Chicago CDT' }] }),
        ),
      ]),
      new_user_default_language: v.intersect([
        EnterpriseConfigurationItemStringSchema,
        v.pipe(v.any(), v.description('Determines the default language for new users.')),
        v.pipe(v.any(), v.metadata({ examples: [{ is_used: true, value: 'English (US)' }] })),
      ]),
      is_enterprise_sso_required: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Value indicating if SSO is required for all users.')),
      ]),
      is_enterprise_sso_in_testing: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(v.any(), v.description('Value indicating if SSO is in testing mode for all users.')),
      ]),
      is_sso_auto_add_groups_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if any new groups received for a user upon login through SSO but not present in the enterprise will be auto added to the enterprise.',
          ),
        ),
      ]),
      is_sso_auto_add_user_to_groups_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if a user will be added to enterprise groups received upon user login through SSO.',
          ),
        ),
      ]),
      is_sso_auto_remove_user_from_groups_enabled: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if a user will be removed from enterprise groups upon user login through SSO.',
          ),
        ),
      ]),
      user_tracking_codes: v.intersect([
        EnterpriseConfigurationItemSchema,
        v.pipe(
          v.any(),
          v.description(
            'Properties that are assigned as additional values to users, like employee ID or region.',
          ),
        ),
        v.partial(v.object({ value: v.array(UserTrackingCodeSchema) })),
      ]),
      number_of_user_tracking_codes_remaining: v.intersect([
        EnterpriseConfigurationItemIntegerSchema,
        v.pipe(
          v.any(),
          v.description('The remaining number of `user_tracking_codes` that can be created.'),
        ),
      ]),
      is_instant_login_restricted: v.intersect([
        EnterpriseConfigurationItemBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines if users are restricted from granting (limited) access for Box Support for troubleshooting.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The enterprise configuration for the user settings category.'),
)

export type EnterpriseConfigurationUserSettings = v.InferOutput<
  typeof EnterpriseConfigurationUserSettingsSchema
>

export const ShieldRuleItemSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The identifier of the shield rule.'),
        v.metadata({ examples: ['1234567890'] }),
      ),
      type: v.pipe(
        v.literal('shield_rule'),
        v.description('The value will always be `shield_rule`.'),
        v.metadata({ examples: ['shield_rule'] }),
      ),
      rule_category: v.pipe(
        v.string(),
        v.description('The category of the shield rule.'),
        v.metadata({ examples: ['Malicious Content'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the shield rule.'),
        v.metadata({ examples: ['Block malicious files'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the shield rule.'),
        v.metadata({ examples: ['Blocks files identified as malicious content'] }),
      ),
      priority: v.pipe(
        v.picklist(['informational', 'low', 'medium', 'high', 'critical']),
        v.description('The priority level of the shield rule.'),
        v.metadata({ examples: ['high'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the shield rule was created.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
      modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the shield rule was last modified.'),
        v.metadata({ examples: ['2012-12-12T10:53:43-08:00'] }),
      ),
    }),
  ),
  v.description('A Shield rule item.'),
)

export type ShieldRuleItem = v.InferOutput<typeof ShieldRuleItemSchema>

export const EnterpriseConfigurationShieldSchema = v.pipe(
  v.partial(
    v.object({
      shield_rules: v.pipe(
        v.array(ShieldRuleItemSchema),
        v.description('The shield rules configuration for the enterprise.'),
      ),
    }),
  ),
  v.description('The enterprise configuration for the shield category.'),
)

export type EnterpriseConfigurationShield = v.InferOutput<
  typeof EnterpriseConfigurationShieldSchema
>

export const EnterpriseConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The identifier of the enterprise configuration which is the ID of the enterprise.',
        ),
        v.metadata({ examples: ['11446498'] }),
      ),
      type: v.pipe(
        v.literal('enterprise_configuration'),
        v.description('The value will always be `enterprise_configuration`.'),
        v.metadata({ examples: ['enterprise_configuration'] }),
      ),
      security: v.intersect([
        v.union([
          EnterpriseConfigurationSecuritySchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.pipe(v.any(), v.description('The enterprise configurations for the security category.')),
      ]),
      content_and_sharing: v.intersect([
        v.union([
          EnterpriseConfigurationContentAndSharingSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.pipe(
          v.any(),
          v.description('The enterprise configurations for the content and sharing category.'),
        ),
      ]),
      user_settings: v.intersect([
        v.union([
          EnterpriseConfigurationUserSettingsSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.pipe(
          v.any(),
          v.description('The enterprise configurations for the user settings category.'),
        ),
      ]),
      shield: v.intersect([
        v.union([
          EnterpriseConfigurationShieldSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.pipe(
          v.any(),
          v.description(
            'The enterprise configurations for the shield category. If shield is turned off for given enterprise, the response will be 404.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The enterprise configuration for a given enterprise.'),
)

export type EnterpriseConfiguration = v.InferOutput<typeof EnterpriseConfigurationSchema>

export const ExternalUserDeletionResultSchema = v.pipe(
  v.object({
    user_id: v.pipe(
      v.string(),
      v.description('The ID of the external user.'),
      v.metadata({ examples: ['12345'] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("HTTP status code for a specific user's deletion request."),
      v.metadata({ examples: [202] }),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Deletion request status details. This property is only present when the deletion request is not successful.',
        ),
      ),
    ),
  }),
  v.description('Result of a single external user deletion request.'),
)

export type ExternalUserDeletionResult = v.InferOutput<typeof ExternalUserDeletionResultSchema>

export const UserReferenceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('user'),
      v.description('The value is always `user`.'),
      v.metadata({ examples: ['user'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the user.'),
      v.metadata({ examples: ['12345'] }),
    ),
  }),
  v.description('User reference.'),
)

export type UserReference = v.InferOutput<typeof UserReferenceSchema>

export const ExternalUsersSubmitDeleteJobRequestSchema = v.pipe(
  v.object({
    external_users: v.pipe(
      v.array(UserReferenceSchema),
      v.description('List of external users to delete.'),
    ),
  }),
  v.description('Request to submit a job to delete external users from the current enterprise.'),
)

export type ExternalUsersSubmitDeleteJobRequest = v.InferOutput<
  typeof ExternalUsersSubmitDeleteJobRequestSchema
>

export const ExternalUsersSubmitDeleteJobResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(ExternalUserDeletionResultSchema),
      v.description('Array of results of each external user deletion request.'),
    ),
  }),
  v.description(
    'Multi-status response containing the result for each external user deletion request.',
  ),
)

export type ExternalUsersSubmitDeleteJobResponse = v.InferOutput<
  typeof ExternalUsersSubmitDeleteJobResponseSchema
>

export const FolderReferenceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('folder'),
      v.description('The value will always be `folder`.'),
      v.metadata({ examples: ['folder'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('ID of the folder.'),
      v.metadata({ examples: ['42037322'] }),
    ),
  }),
  v.description('Folder reference.'),
)

export type FolderReference = v.InferOutput<typeof FolderReferenceSchema>

export const GroupBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this object.'),
      v.metadata({ examples: ['11446498'] }),
    ),
    type: v.pipe(
      v.literal('group'),
      v.description('The value will always be `group`.'),
      v.metadata({ examples: ['group'] }),
    ),
  }),
  v.description('A base representation of a group.'),
)

export type GroupBase = v.InferOutput<typeof GroupBaseSchema>

export const GroupMiniSchema = v.pipe(
  v.intersect([
    GroupBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the group.'),
          v.metadata({ examples: ['Support'] }),
        ),
        group_type: v.pipe(
          v.picklist(['managed_group', 'all_users_group']),
          v.description('The type of the group.'),
          v.metadata({ examples: ['managed_group'] }),
        ),
      }),
    ),
  ]),
  v.description('Mini representation of a group, including id and name of\ngroup.'),
)

export type GroupMini = v.InferOutput<typeof GroupMiniSchema>

export const HubBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier that represent a Box Hub.\n\nThe ID for any Box Hub can be determined\nby visiting a Box Hub in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/hubs/123`\nthe `hub_id` is `123`.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    type: v.pipe(
      v.literal('hubs'),
      v.description('The value will always be `hubs`.'),
      v.metadata({ examples: ['hubs'] }),
    ),
  }),
  v.description('The bare basic representation of a Box Hub.'),
)

export type HubBase = v.InferOutput<typeof HubBaseSchema>

export const UserMiniSchema = v.pipe(
  v.intersect([
    UserBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The display name of this user.'),
          v.metadata({ examples: ['Aaron Levie'] }),
        ),
        login: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The primary email address of this user.'),
          v.metadata({ examples: ['ceo@example.com'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A mini representation of a user, as can be returned when nested within other\nresources.',
  ),
)

export type UserMini = v.InferOutput<typeof UserMiniSchema>

export const HubSchema = v.pipe(
  v.intersect([
    HubBaseSchema,
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('The title given to the Box Hub.'),
          v.metadata({ examples: ['Contracts'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the Box Hub. First 200 characters are returned.'),
          v.metadata({ examples: ['All the contracts for the company.'] }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          ),
          v.metadata({ examples: ['2012-12-12T10:53:43Z'] }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the Box Hub was last updated.'),
          v.metadata({ examples: ['2012-12-12T10:53:43Z'] }),
        ),
        created_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who created this Box Hub.')),
        ]),
        updated_by: v.intersect([
          UserMiniSchema,
          v.pipe(v.any(), v.description('The user who last modified this Box Hub.')),
        ]),
        view_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of views for the Box Hub.'),
          v.metadata({ examples: [506] }),
        ),
        is_ai_enabled: v.pipe(
          v.boolean(),
          v.description('Indicates if AI features are enabled for the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
        is_collaboration_restricted_to_enterprise: v.pipe(
          v.boolean(),
          v.description('Indicates if collaboration is restricted to the enterprise.'),
          v.metadata({ examples: [true] }),
        ),
        can_non_owners_invite: v.pipe(
          v.boolean(),
          v.description('Indicates if non-owners can invite others to the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
        can_shared_link_be_created: v.pipe(
          v.boolean(),
          v.description('Indicates if a shared link can be created for the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
        can_public_shared_link_be_created: v.pipe(
          v.boolean(),
          v.description('Indicates if a public shared link can be created for the Box Hub.'),
          v.metadata({ examples: [true] }),
        ),
        copy_hub_access: v.pipe(
          v.picklist(['all', 'company', 'none']),
          v.description(
            'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
          ),
          v.metadata({ examples: ['company'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A standard representation of a Box Hub, as returned from any\nBox Hubs API endpoints by default.',
  ),
)

export type Hub = v.InferOutput<typeof HubSchema>

export const HubCollaborationUserSchema = v.pipe(
  v.intersect([
    UserBaseSchema,
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
          ),
          v.metadata({ examples: ['Aaron Levie'] }),
        ),
        login: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The primary email address of this user. If the collaboration status is `pending`, an empty string is returned.',
          ),
          v.metadata({ examples: ['ceo@example.com'] }),
        ),
      }),
    ),
  ]),
  v.description(
    'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  ),
)

export type HubCollaborationUser = v.InferOutput<typeof HubCollaborationUserSchema>

export const HubAccessGranteeSchema = v.pipe(
  v.union([HubCollaborationUserSchema, GroupMiniSchema]),
  v.description('The user or group that is granted access.'),
)

export type HubAccessGrantee = v.InferOutput<typeof HubAccessGranteeSchema>

export const HubDocumentBlockSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this block.'),
      v.metadata({ examples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'] }),
    ),
    parent_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier of the parent block. Null for direct children of the page.',
        ),
        v.metadata({ examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'] }),
      ),
    ),
  }),
  v.description('Base block in the Box Hub Document.'),
)

export type HubDocumentBlock = v.InferOutput<typeof HubDocumentBlockSchema>

export const HubCalloutBoxTextBlockSchema = v.pipe(
  v.intersect([
    HubDocumentBlockSchema,
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('callout_box'),
          v.description('The type of this block. The value is always `callout_box`.'),
          v.metadata({ examples: ['callout_box'] }),
        ),
        fragment: v.pipe(
          v.string(),
          v.description('Text content of the block. Includes rich text formatting.'),
          v.metadata({ examples: ['This is the callout box'] }),
        ),
      }),
    ),
  ]),
  v.description('A callout box block in the Box Hub Document.'),
)

export type HubCalloutBoxTextBlock = v.InferOutput<typeof HubCalloutBoxTextBlockSchema>

export const TermsOfServiceBaseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this terms of service.'),
      v.metadata({ examples: ['11446498'] }),
    ),
    type: v.pipe(
      v.literal('terms_of_service'),
      v.description('The value will always be `terms_of_service`.'),
      v.metadata({ examples: ['terms_of_service'] }),
    ),
  }),
  v.description('The root-level record that is supposed to represent a\nsingle Terms of Service.'),
)

export type TermsOfServiceBase = v.InferOutput<typeof TermsOfServiceBaseSchema>

export const HubCollaborationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this collaboration.'),
      v.metadata({ examples: ['12345678'] }),
    ),
    type: v.pipe(
      v.literal('hub_collaboration'),
      v.description('The value will always be `hub_collaboration`.'),
      v.metadata({ examples: ['hub_collaboration'] }),
    ),
    hub: v.optional(HubBaseSchema),
    accessible_by: v.optional(HubAccessGranteeSchema),
    role: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        ),
        v.metadata({ examples: ['editor'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['accepted', 'pending', 'rejected']),
        v.description(
          'The status of the collaboration invitation. If the status\nis `pending`, `login` and `name` return an empty string.',
        ),
        v.metadata({ examples: ['accepted'] }),
      ),
    ),
    acceptance_requirements_status: v.optional(
      v.partial(
        v.object({
          terms_of_service_requirement: v.partial(
            v.object({
              is_accepted: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                ),
                v.metadata({ examples: [true] }),
              ),
              terms_of_service: v.intersect([
                TermsOfServiceBaseSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                  ),
                ),
              ]),
            }),
          ),
          strong_password_requirement: v.partial(
            v.object({
              enterprise_has_strong_password_required_for_external_users: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
                ),
                v.metadata({ examples: [true] }),
              ),
              user_has_strong_password: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          two_factor_authentication_requirement: v.partial(
            v.object({
              enterprise_has_two_factor_auth_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                ),
                v.metadata({ examples: [true] }),
              ),
              user_has_two_factor_authentication_enabled: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
        }),
      ),
    ),
  }),
  v.description(
    'A Box Hub collaboration object grants a user or group access \nto a Box Hub with permissions defined by a specific role.',
  ),
)

export type HubCollaboration = v.InferOutput<typeof HubCollaborationSchema>

export const HubCollaborationCreateRequestSchema = v.pipe(
  v.object({
    hub: v.pipe(
      v.object({
        type: v.pipe(
          v.literal('hubs'),
          v.description('The value will always be `hubs`.'),
          v.metadata({ examples: ['hubs'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('ID of the object.'),
          v.metadata({ examples: ['42037322'] }),
        ),
      }),
      v.description('Box Hubs reference.'),
    ),
    accessible_by: v.pipe(
      v.object({
        type: v.pipe(
          v.string(),
          v.description(
            'The type of collaborator to invite.\nPossible values are `user` or `group`.',
          ),
          v.metadata({ examples: ['user'] }),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
            ),
            v.metadata({ examples: ['23522323'] }),
          ),
        ),
        login: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user who gets access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
            ),
            v.metadata({ examples: ['john@example.com'] }),
          ),
        ),
      }),
      v.description('The user or group who gets access to the item.'),
    ),
    role: v.pipe(
      v.string(),
      v.description(
        'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
      ),
      v.metadata({ examples: ['editor'] }),
    ),
  }),
  v.description('Request body for creating a new Box Hub collaboration.'),
)

export type HubCollaborationCreateRequest = v.InferOutput<
  typeof HubCollaborationCreateRequestSchema
>

export const HubCollaborationsSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(HubCollaborationSchema),
          v.description('A list of Box Hub collaborations.'),
        ),
      }),
    ),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A list of Box Hub collaborations.'),
)

export type HubCollaborations = v.InferOutput<typeof HubCollaborationsSchema>

export const HubCollaborationUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      role: v.pipe(
        v.string(),
        v.description(
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        ),
        v.metadata({ examples: ['editor'] }),
      ),
    }),
  ),
  v.description('Request body for updating an existing Box Hub collaboration.'),
)

export type HubCollaborationUpdateRequest = v.InferOutput<
  typeof HubCollaborationUpdateRequestSchema
>

export const HubCopyRequestSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        ),
        v.metadata({ examples: ['Hub Title'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the Box Hub.'),
        v.metadata({ examples: ['This is a description of the Box Hub.'] }),
      ),
      include_items: v.pipe(
        v.boolean(),
        v.description(
          'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Request schema for copying a Box Hub.'),
)

export type HubCopyRequest = v.InferOutput<typeof HubCopyRequestSchema>

export const HubCreateRequestSchema = v.pipe(
  v.object({
    title: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description(
        'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
      ),
      v.metadata({ examples: ['Hub Title'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the Box Hub.'),
        v.metadata({ examples: ['This is a description of the Box Hub.'] }),
      ),
    ),
  }),
  v.description('Request schema for creating a new Box Hub.'),
)

export type HubCreateRequest = v.InferOutput<typeof HubCreateRequestSchema>

export const HubDividerBlockSchema = v.pipe(
  v.intersect([
    HubDocumentBlockSchema,
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('divider'),
          v.description('The type of this block. The value is always `divider`.'),
          v.metadata({ examples: ['divider'] }),
        ),
      }),
    ),
  ]),
  v.description('A divider block in the Box Hub Document.'),
)

export type HubDividerBlock = v.InferOutput<typeof HubDividerBlockSchema>

export const HubParagraphTextBlockSchema = v.pipe(
  v.intersect([
    HubDocumentBlockSchema,
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('paragraph'),
          v.description('The type of this block. The value is always `paragraph`.'),
          v.metadata({ examples: ['paragraph'] }),
        ),
        fragment: v.pipe(
          v.string(),
          v.description('Text content of the block. Includes rich text formatting.'),
          v.metadata({ examples: ['This is the paragraph'] }),
        ),
      }),
    ),
  ]),
  v.description('A paragraph block in the Box Hub Document.'),
)

export type HubParagraphTextBlock = v.InferOutput<typeof HubParagraphTextBlockSchema>

export const HubSectionTitleTextBlockSchema = v.pipe(
  v.intersect([
    HubDocumentBlockSchema,
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('section_title'),
          v.description('The type of this block. The value is always `section_title`.'),
          v.metadata({ examples: ['section_title'] }),
        ),
        fragment: v.pipe(
          v.string(),
          v.description('Text content of the block. Includes rich text formatting.'),
          v.metadata({ examples: ['This is the section title'] }),
        ),
      }),
    ),
  ]),
  v.description('A section title block in the Box Hub Document.'),
)

export type HubSectionTitleTextBlock = v.InferOutput<typeof HubSectionTitleTextBlockSchema>

export const HubItemListBlockSchema = v.pipe(
  v.intersect([
    HubDocumentBlockSchema,
    v.partial(
      v.object({
        type: v.pipe(
          v.literal('item_list'),
          v.description('The type of this block. The value is always `item_list`.'),
          v.metadata({ examples: ['item_list'] }),
        ),
      }),
    ),
  ]),
  v.description('An item list block in the Box Hub Document.'),
)

export type HubItemListBlock = v.InferOutput<typeof HubItemListBlockSchema>

export const HubDocumentBlockEntrySchema = v.pipe(
  v.union([
    HubParagraphTextBlockSchema,
    HubSectionTitleTextBlockSchema,
    HubCalloutBoxTextBlockSchema,
    HubItemListBlockSchema,
    HubDividerBlockSchema,
  ]),
  v.description(
    'A single block in a Hub Document Blocks list.\nText-bearing block types (`paragraph`, `section_title`, `callout_box`)\ninclude a `fragment` property with rich text content.',
  ),
)

export type HubDocumentBlockEntry = v.InferOutput<typeof HubDocumentBlockEntrySchema>

export const HubDocumentBlocksSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(HubDocumentBlockEntrySchema),
        v.description('Ordered list of blocks.'),
      ),
      type: v.pipe(
        v.literal('document_blocks'),
        v.description('The value will always be `document_blocks`.'),
        v.metadata({ examples: ['document_blocks'] }),
      ),
    }),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A list of Hub Document blocks.'),
)

export type HubDocumentBlocks = v.InferOutput<typeof HubDocumentBlocksSchema>

export const HubDocumentPageSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this page.'),
      v.metadata({ examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of this resource. The value is always `page`.'),
      v.metadata({ examples: ['page'] }),
    ),
    parent_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier of the parent page. Null for root-level pages.'),
        v.metadata({ examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'] }),
      ),
    ),
    title_fragment: v.pipe(
      v.string(),
      v.description('The title text of the page. Includes rich text formatting.'),
      v.metadata({ examples: ['This is the home page title'] }),
    ),
  }),
  v.description('A Page in the Box Hub Document.'),
)

export type HubDocumentPage = v.InferOutput<typeof HubDocumentPageSchema>

export const HubDocumentPagesSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(v.array(HubDocumentPageSchema), v.description('Ordered list of pages.')),
      type: v.pipe(
        v.literal('document_pages'),
        v.description('The value will always be `document_pages`.'),
        v.metadata({ examples: ['document_pages'] }),
      ),
    }),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A list of Hub Document Pages.'),
)

export type HubDocumentPages = v.InferOutput<typeof HubDocumentPagesSchema>

export const HubItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for this item.'),
      v.metadata({ examples: ['12345678'] }),
    ),
    type: v.pipe(
      v.picklist(['file', 'folder', 'web_link']),
      v.description('The type of the item.'),
      v.metadata({ examples: ['file'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the item.'),
      v.metadata({ examples: ['My File'] }),
    ),
  }),
  v.description('A Box Hub Item is a Box Item that is referenced in a Box Hub.'),
)

export type HubItem = v.InferOutput<typeof HubItemSchema>

export const WeblinkReferenceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('web_link'),
      v.description('The value will always be `web_link`.'),
      v.metadata({ examples: ['web_link'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('ID of the web link.'),
      v.metadata({ examples: ['42037322'] }),
    ),
  }),
  v.description('Web link reference.'),
)

export type WeblinkReference = v.InferOutput<typeof WeblinkReferenceSchema>

export const HubItemReferenceSchema = v.pipe(
  v.union([FileReferenceSchema, FolderReferenceSchema, WeblinkReferenceSchema]),
  v.description('Reference to an item that can be added to a Box Hub.'),
)

export type HubItemReference = v.InferOutput<typeof HubItemReferenceSchema>

export const HubItemOperationSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.picklist(['add', 'remove']),
      v.description('The action to perform on a Box Hub item.'),
      v.metadata({ examples: ['add'] }),
    ),
    item: HubItemReferenceSchema,
    parent_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The ID of the parent block to add the item to. Must be an Item List block. If not provided, the item will be added to the first page's first Item List block.",
        ),
        v.metadata({ examples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'] }),
      ),
    ),
  }),
  v.description('An operation to perform on a Box Hub item.'),
)

export type HubItemOperation = v.InferOutput<typeof HubItemOperationSchema>

export const HubItemOperationResultSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description('The action performed on the item.'),
        v.metadata({ examples: ['add'] }),
      ),
      item: HubItemReferenceSchema,
      parent_id: v.pipe(
        v.string(),
        v.description('The ID of the parent block the item was added to.'),
        v.metadata({ examples: ['721d97d7-ac8a-4e5e-adb6-ef11af4e6d9e'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code of the operation.'),
        v.metadata({ examples: [200] }),
      ),
      error: v.pipe(
        v.string(),
        v.description('Error message if the operation failed.'),
        v.metadata({ examples: ['Item not found'] }),
      ),
    }),
  ),
  v.description('Result of a Box Hub item operation.'),
)

export type HubItemOperationResult = v.InferOutput<typeof HubItemOperationResultSchema>

export const HubItemsSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entries: v.pipe(v.array(HubItemSchema), v.description('A list of Box Hub items.')),
      }),
    ),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A list of Box Hub items.'),
)

export type HubItems = v.InferOutput<typeof HubItemsSchema>

export const HubItemsManageRequestSchema = v.pipe(
  v.partial(
    v.object({
      operations: v.pipe(
        v.array(HubItemOperationSchema),
        v.description('List of operations to perform on Box Hub items.'),
      ),
    }),
  ),
  v.description('Request schema for managing Box Hub items.'),
)

export type HubItemsManageRequest = v.InferOutput<typeof HubItemsManageRequestSchema>

export const HubItemsManageResponseSchema = v.pipe(
  v.object({
    operations: v.pipe(
      v.array(HubItemOperationResultSchema),
      v.description('List of operations performed on Box Hub items.'),
    ),
  }),
  v.description('Response schema for the status of Box Hub items management operations.'),
)

export type HubItemsManageResponse = v.InferOutput<typeof HubItemsManageResponseSchema>

export const HubsSchema = v.pipe(
  v.intersect([
    v.partial(v.object({ entries: v.pipe(v.array(HubSchema), v.description('A list of hubs.')) })),
    v.pipe(
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of hubs.'),
)

export type Hubs = v.InferOutput<typeof HubsSchema>

export const HubUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        ),
        v.metadata({ examples: ['Hub Title'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the Box Hub.'),
        v.metadata({ examples: ['This is a description of the Box Hub.'] }),
      ),
      is_ai_enabled: v.pipe(
        v.boolean(),
        v.description('Indicates if AI features are enabled for the Box Hub.'),
        v.metadata({ examples: [true] }),
      ),
      is_collaboration_restricted_to_enterprise: v.pipe(
        v.boolean(),
        v.description('Indicates if collaboration is restricted to the enterprise.'),
        v.metadata({ examples: [true] }),
      ),
      can_non_owners_invite: v.pipe(
        v.boolean(),
        v.description('Indicates if non-owners can invite others to the Box Hub.'),
        v.metadata({ examples: [true] }),
      ),
      can_shared_link_be_created: v.pipe(
        v.boolean(),
        v.description('Indicates if a shared link can be created for the Box Hub.'),
        v.metadata({ examples: [true] }),
      ),
      can_public_shared_link_be_created: v.pipe(
        v.boolean(),
        v.description('Indicates if a public shared link can be created for the Box Hub.'),
        v.metadata({ examples: [true] }),
      ),
      copy_hub_access: v.pipe(
        v.picklist(['all', 'company', 'none']),
        v.description(
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
        ),
        v.metadata({ examples: ['company'] }),
      ),
    }),
  ),
  v.description('Request schema for updating an existing Box Hub.'),
)

export type HubUpdateRequest = v.InferOutput<typeof HubUpdateRequestSchema>

export const ShieldListContentCountrySchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('country'),
      v.description('The type of content in the shield list.'),
      v.metadata({ examples: ['country'] }),
    ),
    country_codes: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of country codes values.'),
      v.metadata({ examples: [['US', 'PL']] }),
    ),
  }),
  v.description('Representation of content of a Shield List that contains countries data.'),
)

export type ShieldListContentCountry = v.InferOutput<typeof ShieldListContentCountrySchema>

export const ShieldListContentDomainSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('domain'),
      v.description('The type of content in the shield list.'),
      v.metadata({ examples: ['domain'] }),
    ),
    domains: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of domain.'),
      v.metadata({ examples: [['box.com', 'example.com']] }),
    ),
  }),
  v.description('Representation of content of a Shield List that contains domains data.'),
)

export type ShieldListContentDomain = v.InferOutput<typeof ShieldListContentDomainSchema>

export const ShieldListContentEmailSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('email'),
      v.description('The type of content in the shield list.'),
      v.metadata({ examples: ['email'] }),
    ),
    email_addresses: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of emails.'),
      v.metadata({ examples: [['example1@box.com', 'example2@gmail.com']] }),
    ),
  }),
  v.description('Representation of content of a Shield List that contains email addresses data.'),
)

export type ShieldListContentEmail = v.InferOutput<typeof ShieldListContentEmailSchema>

export const ShieldListContentIpSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('ip'),
      v.description('The type of content in the shield list.'),
      v.metadata({ examples: ['ip'] }),
    ),
    ip_addresses: v.pipe(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of ip addresses and CIDRs.'),
      v.metadata({ examples: [['127.0.0.1', '80.12.12.12/24']] }),
    ),
  }),
  v.description('Representation of content of a Shield List that contains ip addresses data.'),
)

export type ShieldListContentIp = v.InferOutput<typeof ShieldListContentIpSchema>

export const ShieldListContentIntegrationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('integration'),
      v.description('The type of content in the shield list.'),
      v.metadata({ examples: ['integration'] }),
    ),
    integrations: v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the integration.'),
                v.metadata({ examples: ['505e40b5-5d04-446a-9268-72a0ccc13669'] }),
              ),
            }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('List of integration.'),
    ),
  }),
  v.description('Representation of content of a Shield List that contains integrations data.'),
)

export type ShieldListContentIntegration = v.InferOutput<typeof ShieldListContentIntegrationSchema>

export const ShieldListContentSchema = v.pipe(
  v.union([
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
    ShieldListContentIntegrationSchema,
  ]),
  v.description('Representation of content of a Shield List.'),
)

export type ShieldListContent = v.InferOutput<typeof ShieldListContentSchema>

export const ShieldListSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the shield list.'),
      v.metadata({ examples: ['90fb0e17-c332-40ed-b4f9-fa8908fbbb24'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of the object.'),
      v.metadata({ examples: ['shield_list'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the shield list.'),
      v.metadata({ examples: ['Shield List Name'] }),
    ),
    enterprise: v.intersect([
      EnterpriseReferenceSchema,
      v.pipe(v.any(), v.description('Enterprise for which this list belongs to.')),
    ]),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of Shield List.'),
        v.metadata({ examples: ['A list of things that are shielded'] }),
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO date time string when this shield list object was created.'),
      v.metadata({ examples: ['2025-01-13T15:31:01.896Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO date time string when this shield list object was updated.'),
      v.metadata({ examples: ['2025-01-13T15:31:01.896Z'] }),
    ),
    content: v.intersect([
      ShieldListContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of elements in this Shield List and includes the elements themselves.',
        ),
      ),
    ]),
  }),
  v.description('A standard representation of a Shield List.'),
)

export type ShieldList = v.InferOutput<typeof ShieldListSchema>

export const ShieldListMiniSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique global identifier for this list.'),
      v.metadata({ examples: ['12345678-1234-1234-1234-123456789012'] }),
    ),
    type: v.pipe(
      v.literal('shield_list'),
      v.description('The type of object.'),
      v.metadata({ examples: ['shield_list'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of Shield List.'),
      v.metadata({ examples: ['My Shield List'] }),
    ),
    content: v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The type of content in the shield list.'),
          v.metadata({ examples: ['country_code'] }),
        ),
      }),
    ),
  }),
  v.description('A mini representation of a Shield List.'),
)

export type ShieldListMini = v.InferOutput<typeof ShieldListMiniSchema>

export const ShieldListContentRequestSchema = v.pipe(
  v.union([
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
  ]),
  v.description('Representation of content of a Shield List.'),
)

export type ShieldListContentRequest = v.InferOutput<typeof ShieldListContentRequestSchema>

export const ShieldListsSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(ShieldListMiniSchema),
        v.description('A list of shield list objects.'),
      ),
    }),
  ),
  v.description('List of Shield List objects.'),
)

export type ShieldLists = v.InferOutput<typeof ShieldListsSchema>

export const ShieldListsCreateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the shield list.'),
      v.metadata({ examples: ['My Shield List'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of Shield List.'),
        v.metadata({ examples: ['A list of things that are shielded'] }),
      ),
    ),
    content: v.intersect([
      ShieldListContentRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
        ),
      ),
    ]),
  }),
  v.description('The schema for Shield List create request.'),
)

export type ShieldListsCreate = v.InferOutput<typeof ShieldListsCreateSchema>

export const ShieldListsUpdateSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the shield list.'),
      v.metadata({ examples: ['My Shield List'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of Shield List.'),
        v.metadata({ examples: ['A list of things that are shielded'] }),
      ),
    ),
    content: v.intersect([
      ShieldListContentRequestSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
        ),
      ),
    ]),
  }),
  v.description('The schema for Shield List update request.'),
)

export type ShieldListsUpdate = v.InferOutput<typeof ShieldListsUpdateSchema>

export const BoxVersionHeaderParamsSchema = v.literal('2025.0')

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

export const getDocgenTemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: DocGenTemplatesSchema,
})

export const postDocgenTemplatesHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: DocGenTemplateCreateRequestSchema,
  response: DocGenTemplateBaseSchema,
})

export const getDocgenTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: DocGenTemplateSchema,
})

export const deleteDocgenTemplatesTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
})

export const getDocgenTemplatesTemplateIdTagsHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  query: v.partial(
    v.object({
      template_version_id: v.string(),
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: v.union([DocGenTagsSchema, DocGenTagsProcessingMessageSchema]),
})

export const getDocgenJobsJobIdHandler = defineHandler({
  param: v.object({ job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: DocGenJobSchema,
})

export const getDocgenJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: DocGenJobsFullSchema,
})

export const getDocgenTemplateJobsTemplateIdHandler = defineHandler({
  param: v.object({ template_id: v.string() }),
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: DocGenJobsSchema,
})

export const getDocgenBatchJobsBatchIdHandler = defineHandler({
  param: v.object({ batch_id: v.string() }),
  query: v.partial(
    v.object({
      marker: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    }),
  ),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: DocGenJobsSchema,
})

export const postDocgenBatchesHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: DocGenBatchCreateRequestSchema,
  response: DocGenBatchBaseSchema,
})

export const getEnterpriseConfigurationsEnterpriseIdHandler = defineHandler({
  param: v.object({ enterprise_id: v.string() }),
  query: v.object({
    categories: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: EnterpriseConfigurationSchema,
})

export const getHubsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    scope: v.optional(v.string(), 'all'),
    sort: v.optional(v.string(), 'relevance'),
    direction: v.optional(v.picklist(['ASC', 'DESC'])),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubsSchema,
})

export const postHubsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: HubCreateRequestSchema,
  response: HubSchema,
})

export const getHubsHubIdHandler = defineHandler({
  param: v.object({ hub_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubSchema,
})

export const putHubsHubIdHandler = defineHandler({
  param: v.object({ hub_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: HubUpdateRequestSchema,
  response: HubSchema,
})

export const deleteHubsHubIdHandler = defineHandler({
  param: v.object({ hub_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
})

export const postHubsHubIdCopyHandler = defineHandler({
  param: v.object({ hub_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: HubCopyRequestSchema,
  response: HubSchema,
})

export const postHubsHubIdManageItemsHandler = defineHandler({
  param: v.object({ hub_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: HubItemsManageRequestSchema,
  response: HubItemsManageResponseSchema,
})

export const getEnterpriseHubsHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    sort: v.optional(v.string(), 'relevance'),
    direction: v.optional(v.picklist(['ASC', 'DESC'])),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubsSchema,
})

export const getHubCollaborationsHandler = defineHandler({
  query: v.object({
    hub_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubCollaborationsSchema,
})

export const postHubCollaborationsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: HubCollaborationCreateRequestSchema,
  response: HubCollaborationSchema,
})

export const getHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: v.object({ hub_collaboration_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubCollaborationSchema,
})

export const putHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: v.object({ hub_collaboration_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: HubCollaborationUpdateRequestSchema,
  response: HubCollaborationSchema,
})

export const deleteHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: v.object({ hub_collaboration_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
})

export const getHubItemsHandler = defineHandler({
  query: v.object({
    hub_id: v.string(),
    parent_id: v.optional(v.string()),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubItemsSchema,
})

export const getHubDocumentPagesHandler = defineHandler({
  query: v.object({
    hub_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubDocumentPagesSchema,
})

export const getHubDocumentBlocksHandler = defineHandler({
  query: v.object({
    hub_id: v.string(),
    page_id: v.string(),
    marker: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: HubDocumentBlocksSchema,
})

export const getShieldListsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: ShieldListsSchema,
})

export const postShieldListsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: ShieldListsCreateSchema,
  response: ShieldListSchema,
})

export const getShieldListsShieldListIdHandler = defineHandler({
  param: v.object({ shield_list_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: ShieldListSchema,
})

export const putShieldListsShieldListIdHandler = defineHandler({
  param: v.object({ shield_list_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: ShieldListsUpdateSchema,
  response: ShieldListSchema,
})

export const deleteShieldListsShieldListIdHandler = defineHandler({
  param: v.object({ shield_list_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
})

export const getArchivesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.maxValue(1000n),
      ),
      marker: v.string(),
    }),
  ),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  response: ArchivesSchema,
})

export const postArchivesHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the archive.'),
      v.metadata({ examples: ['Some Archive'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the archive.'),
        v.metadata({ examples: ['This is an archive for important documents.'] }),
      ),
    ),
    storage_policy_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the storage policy that the archive is assigned to.'),
        v.metadata({ examples: ['100001'] }),
      ),
    ),
  }),
  response: ArchiveSchema,
})

export const putArchivesArchiveIdHandler = defineHandler({
  param: v.object({ archive_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the archive.'),
        v.metadata({ examples: ['Some Archive'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the archive.'),
        v.metadata({ examples: ['This is an archive for important documents.'] }),
      ),
    }),
  ),
  response: ArchiveSchema,
})

export const deleteArchivesArchiveIdHandler = defineHandler({
  param: v.object({ archive_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2025.0') }),
})

export const postExternalUsersSubmitDeleteJobHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2025.0') }),
  json: ExternalUsersSubmitDeleteJobRequestSchema,
  response: ExternalUsersSubmitDeleteJobResponseSchema,
})
