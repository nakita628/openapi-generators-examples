import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArchiveSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represents an archive.',
        examples: ['12345'],
      }),
    type: z
      .literal('archive')
      .meta({ description: 'The value is always `archive`.', examples: ['archive'] }),
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description:
          'The name of the archive.\n\nThe following restrictions to the archive name apply: names containing\nnon-printable ASCII characters, forward and backward slashes\n(`/`, `\\`), names with trailing spaces, and names `.` and `..` are\nnot allowed.',
        examples: ['Archive'],
      }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the archive in bytes.', examples: [123456789] }),
    description: z
      .string()
      .min(0)
      .max(255)
      .nullable()
      .meta({
        description: 'The description of the archive.',
        examples: ['This is an archive for important documents.'],
      }),
    owned_by: z
      .object({
        id: z
          .string()
          .meta({
            description: 'The unique identifier that represents a user who owns the archive.',
            examples: ['12345'],
          }),
        type: z.string().meta({ description: 'The value is always `user`.', examples: ['user'] }),
      })
      .meta({
        description:
          'The part of an archive API response that describes the user who owns the archive.',
        examples: [{ id: '12345', type: 'user' }],
      }),
  })
  .meta({
    description:
      'An archive is a folder dedicated to storing content that is\nredundant, outdated, or trivial. Content in an archive is not accessible to its\nowner and collaborators.\nTo use this feature, you must request GCM scope for your Box application.',
  })

export type Archive = z.infer<typeof ArchiveSchema>

export const ArchivesSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ArchiveSchema)
        .meta({ description: 'A list in which each entry represents an archive object.' })
        .exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of archives.' })

export type Archives = z.infer<typeof ArchivesSchema>

export const ClientErrorSchema = z
  .object({
    type: z
      .literal('error')
      .meta({ description: 'The value will always be `error`.', examples: ['error'] })
      .exactOptional(),
    status: z
      .int32()
      .meta({ description: 'The HTTP status of the response.', examples: [400] })
      .exactOptional(),
    code: z
      .enum([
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
      ])
      .meta({ description: 'A Box-specific error code.', examples: ['item_name_invalid'] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A short message describing the error.',
        examples: ['Method Not Allowed'],
      })
      .exactOptional(),
    context_info: z
      .record(z.string(), z.any())
      .nullable()
      .meta({
        description:
          'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
        examples: [{ message: 'Something went wrong' }],
      })
      .exactOptional(),
    help_url: z
      .string()
      .meta({
        description: 'A URL that links to more information about why this error occurred.',
        examples: [
          'https://developer.box.com/guides/api-calls/permissions-and-errors/common-errors/',
        ],
      })
      .exactOptional(),
    request_id: z
      .string()
      .meta({
        description:
          'A unique identifier for this response, which can be used\nwhen contacting Box support.',
        examples: ['abcdef123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A generic error.' })

export type ClientError = z.infer<typeof ClientErrorSchema>

export const CollaborationPermissionsSchema = z
  .object({
    is_co_owner_role_enabled: z
      .boolean()
      .meta({ description: 'The co-owner role is enabled for collaboration.', examples: [true] })
      .exactOptional(),
    is_editor_role_enabled: z
      .boolean()
      .meta({ description: 'The editor role is enabled for collaboration.', examples: [true] })
      .exactOptional(),
    is_previewer_role_enabled: z
      .boolean()
      .meta({ description: 'The previewer role is enabled for collaboration.', examples: [true] })
      .exactOptional(),
    is_previewer_uploader_role_enabled: z
      .boolean()
      .meta({
        description: 'The previewer uploader role is enabled for collaboration.',
        examples: [true],
      })
      .exactOptional(),
    is_uploader_role_enabled: z
      .boolean()
      .meta({ description: 'The uploader role is enabled for collaboration.', examples: [true] })
      .exactOptional(),
    is_viewer_role_enabled: z
      .boolean()
      .meta({ description: 'The viewer role is enabled for collaboration.', examples: [true] })
      .exactOptional(),
    is_viewer_uploader_role_enabled: z
      .boolean()
      .meta({
        description: 'The viewer uploader role is enabled for collaboration.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'The collaboration permissions.' })

export type CollaborationPermissions = z.infer<typeof CollaborationPermissionsSchema>

export const CustomSessionDurationGroupItemSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Group ID (numerical).', examples: ['1234'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Group Name.', examples: ['Group Name'] })
      .exactOptional(),
  })
  .meta({ description: 'A custom session duration group item.' })

export type CustomSessionDurationGroupItem = z.infer<typeof CustomSessionDurationGroupItemSchema>

export const DocGenBatchBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represents a Box Doc Gen batch.',
        examples: ['12345'],
      }),
    type: z
      .literal('docgen_batch')
      .meta({
        description: 'The value will always be `docgen_batch`.',
        examples: ['docgen_batch'],
      }),
  })
  .meta({
    description:
      'The basic representation of a Box Doc Gen batch object. A Box Doc Gen batch contains one or more Box Doc Gen jobs.',
  })

export type DocGenBatchBase = z.infer<typeof DocGenBatchBaseSchema>

export const FileReferenceSchema = z
  .object({
    type: z
      .literal('file')
      .meta({ description: 'The value will always be `file`.', examples: ['file'] }),
    id: z.string().meta({ description: 'ID of the object.', examples: ['42037322'] }),
  })
  .meta({ description: 'File reference.' })

export type FileReference = z.infer<typeof FileReferenceSchema>

export const FileVersionBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represent a file version.',
        examples: ['12345'],
      }),
    type: z
      .literal('file_version')
      .meta({
        description: 'The value will always be `file_version`.',
        examples: ['file_version'],
      }),
  })
  .meta({
    description:
      'The bare basic representation of a file version, the minimal\namount of fields returned when using the `fields` query\nparameter.',
  })

export type FileVersionBase = z.infer<typeof FileVersionBaseSchema>

export const DocGenDocumentGenerationDataSchema = z
  .object({
    generated_file_name: z
      .string()
      .meta({ description: 'File name of the output file.', examples: ['New_Template'] }),
    user_input: z.record(z.string(), z.any()).meta({ examples: [{ name: 'Aaron Levie' }] }),
    external_id: z
      .string()
      .max(36)
      .meta({
        description:
          'An optional identifier supplied by the caller for this Box Doc Gen job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        examples: ['111222_externalID'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The schema for for creating a Box Doc Gen job request.' })

export type DocGenDocumentGenerationData = z.infer<typeof DocGenDocumentGenerationDataSchema>

export const DocGenBatchCreateRequestSchema = z
  .object({
    file: z.intersection(
      FileReferenceSchema,
      z
        .any()
        .meta({ description: 'A Box Doc Gen template that is used to generate the document.' }),
    ),
    file_version: z
      .intersection(
        FileVersionBaseSchema,
        z.any().meta({ description: 'File version of a template.' }),
      )
      .exactOptional(),
    input_source: z
      .string()
      .meta({
        description:
          'Source of input. The value has to be `api` for all the API-based document generation requests.',
        examples: ['api'],
      }),
    destination_folder: z.intersection(
      z
        .object({
          type: z
            .literal('folder')
            .meta({ description: 'The value will always be `folder`.', examples: ['folder'] }),
          id: z.string().meta({ description: 'ID of the folder.', examples: ['42037322'] }),
        })
        .meta({ description: 'Folder reference.' }),
      z.any().meta({ description: 'Destination folder for the generated files.' }),
    ),
    output_type: z.string().meta({ description: 'Type of the output file.', examples: ['docx'] }),
    document_generation_data: z.array(DocGenDocumentGenerationDataSchema),
  })
  .meta({ description: 'The schema for creating a Box Doc Gen job batch request.' })

export type DocGenBatchCreateRequest = z.infer<typeof DocGenBatchCreateRequestSchema>

export const DocGenJobBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier that represent a Box Doc Gen job.',
        examples: ['12345'],
      }),
    type: z
      .literal('docgen_job')
      .meta({ description: 'The value will always be `docgen_job`.', examples: ['docgen_job'] }),
  })
  .meta({ description: 'The basic representation of a Box Doc Gen job.' })

export type DocGenJobBase = z.infer<typeof DocGenJobBaseSchema>

export const DocGenJobSchema = z
  .intersection(
    DocGenJobBaseSchema,
    z.object({
      external_id: z
        .string()
        .max(36)
        .meta({
          description:
            'An optional identifier supplied by the caller when the Box Doc Gen\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
          examples: ['111222_externalID'],
        })
        .exactOptional(),
      batch: z
        .intersection(
          DocGenBatchBaseSchema,
          z.any().meta({ description: 'Box Doc Gen batch that the job belongs to.' }),
        )
        .exactOptional(),
      template_file: z
        .intersection(
          FileReferenceSchema,
          z.any().meta({ description: 'Box Doc Gen template used in the job.' }),
        )
        .exactOptional(),
      template_file_version: z
        .intersection(
          FileVersionBaseSchema,
          z.any().meta({ description: 'File version of a template.' }),
        )
        .exactOptional(),
      output_file: z
        .intersection(
          z.xor([
            FileReferenceSchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ]),
          z
            .any()
            .meta({
              description:
                'The output file of the job. This property is `null` until the job is completed.',
            }),
        )
        .exactOptional(),
      output_file_version: z
        .intersection(
          z.xor([
            FileVersionBaseSchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ]),
          z
            .any()
            .meta({
              description:
                'File version of the output file. This property is `null` until the job is completed.',
            }),
        )
        .exactOptional(),
      status: z
        .enum(['submitted', 'completed', 'failed', 'completed_with_error', 'pending'])
        .meta({ description: 'Status of the job.', examples: ['completed'] })
        .exactOptional(),
      output_type: z
        .string()
        .meta({ description: 'Type of the generated file.', examples: ['docx'] })
        .exactOptional(),
      failures: z
        .object({
          errors: z
            .array(z.string())
            .meta({
              description: 'A list of errors that occurred during document generation.',
              examples: [["The tag 'customer_name' was not provided in the input data."]],
            }),
          warnings: z
            .array(z.string())
            .meta({
              description: 'A list of warnings that occurred during document generation.',
              examples: [["The tag 'optional_field' was provided but not used in the template."]],
            }),
        })
        .nullable()
        .meta({ description: 'Errors and warnings that occurred during document generation.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A standard representation of a Box Doc Gen job.' })

export type DocGenJob = z.infer<typeof DocGenJobSchema>

export const UserBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this user.', examples: ['11446498'] }),
    type: z
      .literal('user')
      .meta({ description: 'The value will always be `user`.', examples: ['user'] }),
  })
  .meta({
    description: 'A mini representation of a user, used when\nnested within another resource.',
  })

export type UserBase = z.infer<typeof UserBaseSchema>

export const EnterpriseReferenceSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this enterprise.', examples: ['1910967'] })
      .exactOptional(),
    type: z
      .literal('enterprise')
      .meta({ description: 'The value will always be `enterprise`.', examples: ['enterprise'] })
      .exactOptional(),
  })
  .meta({ description: 'A reference to an enterprise, used when\nnested within another resource.' })

export type EnterpriseReference = z.infer<typeof EnterpriseReferenceSchema>

export const DocGenJobFullSchema = z
  .intersection(
    DocGenJobSchema,
    z.object({
      created_at: z
        .string()
        .meta({
          description: 'Time of job creation.',
          examples: ['2022-05-11T10:56:11-07:00'],
          readOnly: true,
        })
        .exactOptional(),
      created_by: z
        .intersection(UserBaseSchema, z.any().meta({ description: 'User who created the job.' }))
        .exactOptional(),
      enterprise: z
        .intersection(
          EnterpriseReferenceSchema,
          z.any().meta({ description: 'ID of the enterprise.' }),
        )
        .exactOptional(),
      source: z
        .string()
        .meta({ description: 'Source of the request.', examples: ['api'], readOnly: true })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A full representation of a Box Doc Gen job.' })

export type DocGenJobFull = z.infer<typeof DocGenJobFullSchema>

export const DocGenJobsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z.array(DocGenJobSchema).meta({ description: 'List of jobs.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of Box Doc Gen jobs with a standard set of parameters.' })

export type DocGenJobs = z.infer<typeof DocGenJobsSchema>

export const DocGenJobsFullSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z.array(DocGenJobFullSchema).meta({ description: 'List of jobs.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of Box Doc Gen jobs with a full set of parameters.' })

export type DocGenJobsFull = z.infer<typeof DocGenJobsFullSchema>

export const DocGenTagSchema = z
  .object({
    tag_content: z
      .string()
      .meta({
        description: 'The content of the tag.',
        examples: ['{{item.name}}'],
        readOnly: true,
      }),
    tag_type: z
      .enum(['text', 'arithmetic', 'conditional', 'for-loop', 'table-loop', 'image'])
      .meta({ description: 'Type of the tag.', examples: ['text'], readOnly: true }),
    json_paths: z
      .array(z.string().meta({ examples: ['products.name'], readOnly: true }))
      .meta({
        description: 'List of the paths.',
        examples: [['products', 'products.name']],
        readOnly: true,
      }),
  })
  .meta({ description: 'A Box Doc Gen template tag object.' })

export type DocGenTag = z.infer<typeof DocGenTagSchema>

export const DocGenTagsSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z.array(DocGenTagSchema).meta({ description: 'List of tags.' }).exactOptional(),
    }),
  )
  .meta({ description: 'A list of Box Doc Gen tags.' })

export type DocGenTags = z.infer<typeof DocGenTagsSchema>

export const DocGenTagsProcessingMessageSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'A message informing the user that document tags are still being processed.',
        examples: ['Processing tags for this file.'],
        readOnly: true,
      }),
  })
  .meta({
    description: 'A message informing the user that document tags are still being processed.',
  })

export type DocGenTagsProcessingMessage = z.infer<typeof DocGenTagsProcessingMessageSchema>

export const DocGenTemplateBaseSchema = z
  .object({
    file: z
      .intersection(
        FileReferenceSchema,
        z.any().meta({ description: 'Enable the file to generate a document from.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A base representation of a Box Doc Gen template, used when\nnested within another resource.',
  })

export type DocGenTemplateBase = z.infer<typeof DocGenTemplateBaseSchema>

export const DocGenTemplateSchema = z
  .intersection(
    DocGenTemplateBaseSchema,
    z.object({
      file_name: z
        .string()
        .nullable()
        .meta({ description: 'The name of the template.', examples: ['Official contract'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A Box Doc Gen template object.' })

export type DocGenTemplate = z.infer<typeof DocGenTemplateSchema>

export const DocGenTemplateCreateRequestSchema = z
  .object({
    file: z.intersection(
      FileReferenceSchema,
      z
        .any()
        .meta({
          description: 'Marks the file as a Box Doc Gen template to generate the document from.',
        }),
    ),
  })
  .meta({ description: 'The schema for marking document as Box Doc Gen template.' })

export type DocGenTemplateCreateRequest = z.infer<typeof DocGenTemplateCreateRequestSchema>

export const DocGenTemplatesSchema = z
  .intersection(
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
        prev_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the previous page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
    z.object({
      entries: z
        .array(DocGenTemplateSchema)
        .meta({ description: 'A list of templates.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Box Doc Gen templates.' })

export type DocGenTemplates = z.infer<typeof DocGenTemplatesSchema>

export const EnterpriseConfigurationItemSchema = z
  .object({
    is_used: z
      .boolean()
      .meta({
        description: 'Indicates whether a configuration is used for a given enterprise.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description: 'The basic data included in each enterprise configuration response object.',
  })

export type EnterpriseConfigurationItem = z.infer<typeof EnterpriseConfigurationItemSchema>

export const EnterpriseConfigurationItemBooleanSchema = z
  .intersection(
    EnterpriseConfigurationItemSchema,
    z.object({
      value: z
        .boolean()
        .nullable()
        .meta({
          description: 'The value of the enterprise configuration as a boolean.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'An enterprise configuration item with a boolean type value.' })

export type EnterpriseConfigurationItemBoolean = z.infer<
  typeof EnterpriseConfigurationItemBooleanSchema
>

export const EnterpriseConfigurationItemStringSchema = z
  .intersection(
    EnterpriseConfigurationItemSchema,
    z.object({
      value: z
        .string()
        .nullable()
        .meta({
          description: 'The value of the enterprise configuration as a string.',
          examples: ['value of configuration'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'An enterprise configuration item with a string type value.' })

export type EnterpriseConfigurationItemString = z.infer<
  typeof EnterpriseConfigurationItemStringSchema
>

export const EnterpriseConfigurationItemIntegerSchema = z
  .intersection(
    EnterpriseConfigurationItemSchema,
    z.object({
      value: z
        .int()
        .nullable()
        .meta({
          description: 'The value of the enterprise configuration as an integer.',
          examples: [1234],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'An enterprise configuration item with a integer type value.' })

export type EnterpriseConfigurationItemInteger = z.infer<
  typeof EnterpriseConfigurationItemIntegerSchema
>

export const ExternalCollabSecuritySettingsSchema = z
  .object({
    denylist_domains: z
      .array(z.string().meta({ examples: ['example.com'] }))
      .meta({
        description:
          'List of domains that are not allowed for external collaboration. Applies if state is `denylist`.',
        examples: [['example.com']],
      })
      .exactOptional(),
    denylist_emails: z
      .array(z.string().meta({ examples: ['spam@example.com'] }))
      .meta({
        description:
          'List of email addresses that are not allowed for external collaboration. Applies if state is `denylist`.',
        examples: [['spam@example.com']],
      })
      .exactOptional(),
    allowlist_domains: z
      .array(z.string().meta({ examples: ['example.com'] }))
      .meta({
        description:
          'List of domains that are allowed for external collaboration. Applies if state is `allowlist`.',
        examples: [['example.com']],
      })
      .exactOptional(),
    allowlist_emails: z
      .array(z.string().meta({ examples: ['mail@example.com'] }))
      .meta({
        description:
          'List of email addresses that are allowed for external collaboration. Applies if state is `allowlist`.',
        examples: [['mail@example.com']],
      })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({
        description:
          'The state of the external collaboration security settings. Possible values include `enabled`, `disabled`, `allowlist`, and `denylist`.',
        examples: ['enabled'],
      })
      .exactOptional(),
    scheduled_status: z
      .string()
      .nullable()
      .meta({
        description:
          'The status of the scheduling to apply external collaboration security settings. Possible values include `in_progress`, `scheduled`, `completed`, `failed`, and `scheduled_immediate`.',
        examples: ['inprogress'],
      })
      .exactOptional(),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Scheduled at.', examples: ['2012-12-12T10:53:43-08:00'] })
      .exactOptional(),
    factor_type_settings: z
      .string()
      .nullable()
      .meta({
        description:
          'Factor type for the external collaborators authentication. Possible values include `totp`, `any`, or `unknown`.',
        examples: ['totp'],
      })
      .exactOptional(),
  })
  .meta({ description: 'External collaboration security settings.' })

export type ExternalCollabSecuritySettings = z.infer<typeof ExternalCollabSecuritySettingsSchema>

export const KeysafeSettingsSchema = z
  .object({
    keysafe_enabled: z
      .boolean()
      .meta({
        description: 'Whether KeySafe addon is enabled for the enterprise.',
        examples: [true],
      })
      .exactOptional(),
    cloud_provider: z
      .string()
      .nullable()
      .meta({ description: 'The cloud provider.', examples: [''] })
      .exactOptional(),
    key_id: z
      .string()
      .nullable()
      .meta({ description: 'The key ID.', examples: ['1234'] })
      .exactOptional(),
    account_id: z
      .string()
      .nullable()
      .meta({ description: 'The account ID.', examples: ['1234'] })
      .exactOptional(),
    location_id: z
      .string()
      .nullable()
      .meta({ description: 'The location ID.', examples: ['1234'] })
      .exactOptional(),
    project_id: z
      .string()
      .nullable()
      .meta({ description: 'The project ID.', examples: ['1234'] })
      .exactOptional(),
    keyring_id: z
      .string()
      .nullable()
      .meta({ description: 'The key ring ID.', examples: ['1234'] })
      .exactOptional(),
  })
  .meta({ description: 'The KeySafe settings.' })

export type KeysafeSettings = z.infer<typeof KeysafeSettingsSchema>

export const EnterpriseConfigurationSecuritySchema = z
  .object({
    is_managed_user_signup_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Determines if users are allowed to sign up on their own.' }),
      )
      .exactOptional(),
    is_managed_user_signup_notification_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({ description: 'Determines if users must sign up with your corporate email.' }),
      )
      .exactOptional(),
    is_managed_user_signup_corporate_email_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'When enabled, admin are emailed when new users are added.' }),
      )
      .exactOptional(),
    is_new_user_notification_daily_digest_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Depends on `is_managed_user_signup_corporate_email_enabled`. A true value represents `In daily summary emails`. A false value represents `Immediately`.',
          }),
      )
      .exactOptional(),
    is_managed_user_email_change_disabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description: 'When enabled, prevents users from changing their primary email address.',
          }),
      )
      .exactOptional(),
    is_multi_factor_auth_required: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if multi-factor authentication is required for all managed users.',
          }),
      )
      .exactOptional(),
    is_weak_password_prevention_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'When enabled, prevents common words / email address to be used in a password.',
          }),
      )
      .exactOptional(),
    is_password_leak_detection_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables exposed password detection.' }),
      )
      .exactOptional(),
    last_password_reset_at: z
      .intersection(
        EnterpriseConfigurationItemSchema,
        z.object({
          value: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description: 'When an enterprise password reset was last applied.',
              examples: ['2012-12-12T10:53:43-08:00'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    is_password_request_notification_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'When enabled, admins are notified when users request a forget password email.',
          }),
      )
      .exactOptional(),
    is_password_change_notification_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'When enabled, admins are notified when users change passwords in Settings.',
          }),
      )
      .exactOptional(),
    is_strong_password_for_ext_collab_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Requires strong passwords for External Collaborators.' }),
      )
      .exactOptional(),
    is_managed_user_migration_disabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({ description: 'Disables users from being migrated in or out of the enterprise.' }),
      )
      .exactOptional(),
    join_link: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description:
              'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_url` is not used.',
          }),
      )
      .exactOptional(),
    join_url: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description:
              'Join url for self sign up. Depends on `is_managed_user_signup_enabled`. Applies if `join_link` is not used.',
          }),
      )
      .exactOptional(),
    failed_login_attempts_to_trigger_admin_notification: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z
          .any()
          .meta({
            description: 'Number of failed login attempts before the primary admin is notified.',
          }),
      )
      .exactOptional(),
    password_min_length: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'Minimum number of characters required for passwords.' }),
      )
      .exactOptional(),
    password_min_uppercase_characters: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z
          .any()
          .meta({ description: 'Minimum number of upper case characters required in passwords.' }),
      )
      .exactOptional(),
    password_min_numeric_characters: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'Minimum number of numbers required in passwords.' }),
      )
      .exactOptional(),
    password_min_special_characters: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'Minimum number of symbols required in passwords.' }),
      )
      .exactOptional(),
    password_reset_frequency: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description:
              'Determines if users must reset their passwords every specified time period.',
          }),
      )
      .exactOptional(),
    previous_password_reuse_limit: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({ description: 'Number of previous passwords users are prevented from using.' }),
      )
      .exactOptional(),
    session_duration: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description:
              'Value indicating time from the last activity a user can remain logged in without activity before being logged out.',
          }),
      )
      .exactOptional(),
    external_collab_multi_factor_auth_settings: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z
            .any()
            .meta({ description: 'External Collaborators multi-factor authentication settings.' }),
        ),
        z.object({
          value: z
            .intersection(
              z.xor([
                ExternalCollabSecuritySettingsSchema,
                z
                  .strictObject({})
                  .nullable()
                  .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
              ]),
              z.any().meta({ description: 'External collab security settings.' }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    keysafe: z
      .intersection(
        EnterpriseConfigurationItemSchema,
        z.object({
          value: z
            .intersection(
              z.xor([
                KeysafeSettingsSchema,
                z
                  .strictObject({})
                  .nullable()
                  .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
              ]),
              z.any().meta({ description: 'Keysafe settings.' }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    is_custom_session_duration_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables custom session duration for select users.' }),
      )
      .exactOptional(),
    custom_session_duration_value: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description:
              'Value indicating duration users from specified groups can remain logged in without activity before being logged out.',
          }),
      )
      .exactOptional(),
    custom_session_duration_groups: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z.any().meta({ description: 'Groups for custom session duration.' }),
        ),
        z.object({ value: z.array(CustomSessionDurationGroupItemSchema).exactOptional() }),
      )
      .exactOptional(),
    multi_factor_auth_type: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description: 'Managed Users multi-factor authentication requirement method type.',
          }),
      )
      .exactOptional(),
    enforced_mfa_frequency: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z
            .any()
            .meta({
              description:
                'Managed Users multi-factor authentication frequency. The default authentication frequency is set to 30 days, with authentication time calculated from the most recent successful MFA login.',
            }),
        ),
        z.object({
          value: z
            .object({
              days: z
                .int()
                .nullable()
                .meta({
                  description: 'Number of days before the user is required to authenticate again.',
                  examples: [30],
                })
                .exactOptional(),
              hours: z
                .int()
                .nullable()
                .meta({
                  description: 'Number of hours before the user is required to authenticate again.',
                  examples: [24],
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The enterprise configuration for the security category.' })

export type EnterpriseConfigurationSecurity = z.infer<typeof EnterpriseConfigurationSecuritySchema>

export const UserOrGroupReferenceSchema = z
  .object({
    type: z
      .enum(['user', 'group'])
      .meta({ description: 'The type `user` or `group`.', examples: ['user'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The identifier of the user or group.', examples: ['12345'] })
      .exactOptional(),
  })
  .meta({ description: 'A reference to a user or group.' })

export type UserOrGroupReference = z.infer<typeof UserOrGroupReferenceSchema>

export const EnterpriseFeatureSettingSchema = z
  .object({
    id: z
      .string()
      .nullable()
      .meta({
        description: 'The identifier of the enterprise feature setting.',
        examples: ['eyJlbnRlcnByaXNlSWQiOiIxMTExNDQyNzY3IiwiZmVhdHVyZUlkIjoiY2FudmFzIn0='],
      })
      .exactOptional(),
    feature: z
      .object({
        id: z
          .string()
          .nullable()
          .meta({ description: 'The identifier of the feature.', examples: ['canvas'] })
          .exactOptional(),
      })
      .meta({ description: 'The feature.' })
      .exactOptional(),
    state: z
      .string()
      .nullable()
      .meta({ description: 'The state of the feature.', examples: ['enabled'] })
      .exactOptional(),
    can_configure: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the feature can be configured.', examples: [true] })
      .exactOptional(),
    is_configured: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether the feature is configured.', examples: [true] })
      .exactOptional(),
    allowlist: z
      .array(UserOrGroupReferenceSchema)
      .nullable()
      .meta({
        description: 'Enterprise feature setting is enabled for only this set of users and groups.',
      })
      .exactOptional(),
    denylist: z
      .array(UserOrGroupReferenceSchema)
      .nullable()
      .meta({
        description:
          'Enterprise feature setting is enabled for everyone except this set of users and groups.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An enterprise feature setting.' })

export type EnterpriseFeatureSetting = z.infer<typeof EnterpriseFeatureSettingSchema>

export const EnterpriseFeatureSettingsItemSchema = z
  .intersection(
    z.intersection(
      EnterpriseConfigurationItemSchema,
      z.any().meta({ description: 'The enterprise feature settings.' }),
    ),
    z.object({ value: EnterpriseFeatureSettingSchema.exactOptional() }),
  )
  .meta({ description: 'An enterprise feature settings item.' })

export type EnterpriseFeatureSettingsItem = z.infer<typeof EnterpriseFeatureSettingsItemSchema>

export const SharedLinkPermissionsSchema = z
  .object({
    shared_links_option: z
      .string()
      .nullable()
      .meta({
        description: 'The selected option for shared links permissions.',
        examples: ['settings_shared_link_preview'],
      })
      .exactOptional(),
    default_shared_link_type: z
      .string()
      .nullable()
      .meta({
        description: 'The default shared link type.',
        examples: ['settings_default_shared_link_preview'],
      })
      .exactOptional(),
    notes_shared_link_option: z
      .string()
      .nullable()
      .meta({
        description: 'The selected option for notes shared links permissions.',
        examples: ['settings_notes_option_to_edit'],
      })
      .exactOptional(),
    default_notes_shared_link_type: z
      .string()
      .nullable()
      .meta({
        description: 'The default notes shared link type.',
        examples: ['settings_default_notes_shared_link_to_edit'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The shared link permissions for the enterprise.' })

export type SharedLinkPermissions = z.infer<typeof SharedLinkPermissionsSchema>

export const ListUserSchema = z
  .object({
    id: z
      .int()
      .nullable()
      .meta({ description: 'The ID of the user.', examples: [1234] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the user.', examples: ['John Doe'] })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'The email of the user.', examples: ['johndoe@box.com'] })
      .exactOptional(),
  })
  .meta({ description: 'A user in allowlist or denylist.' })

export type ListUser = z.infer<typeof ListUserSchema>

export const EnterpriseConfigurationContentAndSharingSchema = z
  .object({
    enterprise_feature_settings: z.array(EnterpriseFeatureSettingsItemSchema).exactOptional(),
    sharing_item_type: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description: 'The selected option for the type of items that sharing is enable for.',
          }),
      )
      .exactOptional(),
    shared_link_company_definition: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description:
              'The definition of the company for shared links (such as `enterprise_id`, `users_with_email_domain`).',
          }),
      )
      .exactOptional(),
    shared_link_access: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z.any().meta({ description: 'The selected option for who has access to shared links.' }),
      )
      .exactOptional(),
    shared_link_default_access: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z.any().meta({ description: 'The selected option for the access level of shared links.' }),
      )
      .exactOptional(),
    shared_link_default_permissions_selected: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z.any().meta({ description: 'The permissions selected for shared links for each type.' }),
        ),
        z.object({ value: SharedLinkPermissionsSchema.exactOptional() }),
      )
      .exactOptional(),
    is_open_custom_urls_disabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Disables custom shared link URLs for public access.' }),
      )
      .exactOptional(),
    is_custom_domain_hidden_in_shared_link: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Hides the custom domain in shared links.' }),
      )
      .exactOptional(),
    collaboration_permissions: z
      .intersection(
        EnterpriseConfigurationItemSchema,
        z.object({ value: CollaborationPermissionsSchema.exactOptional() }),
      )
      .exactOptional(),
    default_collaboration_role: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z.any().meta({ description: 'The current default collaboration role.' }),
      )
      .exactOptional(),
    is_invite_privilege_restricted: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({ description: 'Restrict invites to only admin, folder owners, and co-owners.' }),
      )
      .exactOptional(),
    collaboration_restrictions: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z.any().meta({ description: 'The collaboration restrictions for the enterprise.' }),
        ),
        z.object({
          value: z
            .array(
              z
                .string()
                .meta({
                  description:
                    'The collaboration restriction. Possible values: `internal`, `external`.',
                  examples: ['internal'],
                }),
            )
            .meta({ examples: [['internal']] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    is_collaborator_invite_links_disabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Disables users to invite collaborators using invite links.' }),
      )
      .exactOptional(),
    is_invite_group_collaborator_disabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Disables users to invite group collaborators.' }),
      )
      .exactOptional(),
    is_ownership_transfer_restricted: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Prevents ownership transfer to external users.' }),
      )
      .exactOptional(),
    external_collaboration_status: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z
            .any()
            .meta({
              description:
                'The external collaboration status.\nPossible values: `enable_external_collaboration`, `limit_collaboration_to_allowlisted_domains`, `limit_collaboration_to_users_within_enterprise`.',
            }),
        ),
        z.object({
          value: z
            .string()
            .nullable()
            .meta({
              description: 'The external collaboration status.',
              examples: ['enable_external_collaboration'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    external_collaboration_allowlist_users: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z.any().meta({ description: 'The external collaboration allowlist users.' }),
        ),
        z.object({ value: z.array(ListUserSchema).exactOptional() }),
      )
      .exactOptional(),
    is_watermarking_enterprise_feature_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables watermarking enterprise feature.' }),
      )
      .exactOptional(),
    is_root_content_creation_restricted: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Only admins can create and delete first-level folders, files, and bookmarks.',
          }),
      )
      .exactOptional(),
    is_tag_creation_restricted: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Only selected users can create tags.' }),
      )
      .exactOptional(),
    tag_creation_restriction: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z.any().meta({ description: 'The selected option for tag creation restriction.' }),
      )
      .exactOptional(),
    is_email_uploads_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables email uploads.' }),
      )
      .exactOptional(),
    is_custom_settings_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables custom settings.' }),
      )
      .exactOptional(),
    is_forms_login_required: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Require uploaders to log in with a Box account for Forms.' }),
      )
      .exactOptional(),
    is_forms_branding_default_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Company brand color and logo defaults to Logo for use on Brand Color for Forms.',
          }),
      )
      .exactOptional(),
    is_cc_free_trial_active: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Indicates if the enterprise is on a free trial.' }),
      )
      .exactOptional(),
    is_file_request_editors_allowed: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({ description: 'Indicates if editors are allowed for file requests feature.' }),
      )
      .exactOptional(),
    is_file_request_branding_default_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Company brand color and logo defaults to Logo for use on Brand Color for File Requests.',
          }),
      )
      .exactOptional(),
    is_file_request_login_required: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description: 'Require uploaders to log in with a Box account for File Requests.',
          }),
      )
      .exactOptional(),
    is_shared_links_expiration_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables shared links expiration.' }),
      )
      .exactOptional(),
    shared_links_expiration_days: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'The expiration time for shared links.' }),
      )
      .exactOptional(),
    is_public_shared_links_expiration_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables public shared links expiration.' }),
      )
      .exactOptional(),
    public_shared_links_expiration_days: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'The expiration time for public shared links.' }),
      )
      .exactOptional(),
    shared_expiration_target: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description: 'The selected option of types for applying shared link expiration.',
          }),
      )
      .exactOptional(),
    is_shared_links_expiration_notification_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables shared links expiration notification.' }),
      )
      .exactOptional(),
    shared_links_expiration_notification_days: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'The number of days before expiration to notify users.' }),
      )
      .exactOptional(),
    is_shared_links_expiration_notification_prevented: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description: 'Prevents users from disabling shared links expiration notification.',
          }),
      )
      .exactOptional(),
    is_auto_delete_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables auto delete.' }),
      )
      .exactOptional(),
    auto_delete_days: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'The number of days before auto delete.' }),
      )
      .exactOptional(),
    is_auto_delete_expiration_modification_prevented: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Prevents users from modifying auto delete expiration.' }),
      )
      .exactOptional(),
    auto_delete_target: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z.any().meta({ description: 'The selected option of types for applying auto delete.' }),
      )
      .exactOptional(),
    is_collaboration_expiration_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables collaboration expiration.' }),
      )
      .exactOptional(),
    collaboration_expiration_days: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z.any().meta({ description: 'The number of days before collaboration expiration.' }),
      )
      .exactOptional(),
    is_collaboration_expiration_modification_prevented: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Prevents users from modifying collaboration expiration.' }),
      )
      .exactOptional(),
    is_collaboration_expiration_notification_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Enables collaboration expiration notification.' }),
      )
      .exactOptional(),
    collaboration_expiration_target: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({
            description: 'The selected option of types for applying collaboration expiration.',
          }),
      )
      .exactOptional(),
    trash_auto_clear_time: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z
          .any()
          .meta({
            description: 'The time before items are permanently deleted from the trash in seconds.',
          }),
      )
      .exactOptional(),
    permanent_deletion_access: z
      .intersection(
        EnterpriseConfigurationItemStringSchema,
        z
          .any()
          .meta({ description: 'The selected option for who can delete items from the trash.' }),
      )
      .exactOptional(),
    permanent_deletion_allowlist_users: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z
            .any()
            .meta({
              description: 'The allowlist users for permanently deleting items from the trash.',
            }),
        ),
        z.object({ value: z.array(ListUserSchema).exactOptional() }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The enterprise configuration for the content and sharing category.' })

export type EnterpriseConfigurationContentAndSharing = z.infer<
  typeof EnterpriseConfigurationContentAndSharingSchema
>

export const UserTrackingCodeSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({ description: 'The ID of the user tracking code.', examples: [1234] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the user tracking code.', examples: ['Employee ID'] })
      .exactOptional(),
  })
  .meta({ description: 'A user tracking code.' })

export type UserTrackingCode = z.infer<typeof UserTrackingCodeSchema>

export const EnterpriseConfigurationUserSettingsSchema = z
  .object({
    enterprise_feature_settings: z.array(EnterpriseFeatureSettingsItemSchema).exactOptional(),
    user_invites_expiration_time_frame: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemStringSchema,
          z
            .any()
            .meta({
              description:
                'Determines the time frame for any unaccepted invitation to your Box enterprise account to expire.',
            }),
        ),
        z.any().meta({ examples: [{ is_used: true, value: '7 days' }] }),
      )
      .exactOptional(),
    is_username_change_restricted: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if users are restricted from changing their username in Account Settings.',
          }),
      )
      .exactOptional(),
    is_box_sync_restricted_for_new_users: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Determines if Box Sync is restricted for new users.' }),
      )
      .exactOptional(),
    is_view_all_users_enabled_for_new_users: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if new users can see all managed users in their contacts when inviting collaborators.',
          }),
      )
      .exactOptional(),
    is_device_limit_exemption_enabled_for_new_users: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if new users are exempt from the maximum number of devices specified in the Device Protection settings.',
          }),
      )
      .exactOptional(),
    is_external_collaboration_restricted_for_new_users: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if new users will not be allowed to create folders that can have external collaborators.',
          }),
      )
      .exactOptional(),
    is_unlimited_storage_enabled_for_new_users: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Determines if new users are given unlimited storage.' }),
      )
      .exactOptional(),
    new_user_default_storage_limit: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z
          .any()
          .meta({
            description:
              'Determines the default storage limit for new users. Does not apply if `is_unlimited_storage_enabled_for_new_users` is true.',
          }),
      )
      .exactOptional(),
    new_user_default_timezone: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemStringSchema,
          z.any().meta({ description: 'Determines the default timezone for new users.' }),
        ),
        z.any().meta({ examples: [{ is_used: true, value: 'GMT-05:00 America\\/Chicago CDT' }] }),
      )
      .exactOptional(),
    new_user_default_language: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemStringSchema,
          z.any().meta({ description: 'Determines the default language for new users.' }),
        ),
        z.any().meta({ examples: [{ is_used: true, value: 'English (US)' }] }),
      )
      .exactOptional(),
    is_enterprise_sso_required: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Value indicating if SSO is required for all users.' }),
      )
      .exactOptional(),
    is_enterprise_sso_in_testing: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z.any().meta({ description: 'Value indicating if SSO is in testing mode for all users.' }),
      )
      .exactOptional(),
    is_sso_auto_add_groups_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if any new groups received for a user upon login through SSO but not present in the enterprise will be auto added to the enterprise.',
          }),
      )
      .exactOptional(),
    is_sso_auto_add_user_to_groups_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if a user will be added to enterprise groups received upon user login through SSO.',
          }),
      )
      .exactOptional(),
    is_sso_auto_remove_user_from_groups_enabled: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if a user will be removed from enterprise groups upon user login through SSO.',
          }),
      )
      .exactOptional(),
    user_tracking_codes: z
      .intersection(
        z.intersection(
          EnterpriseConfigurationItemSchema,
          z
            .any()
            .meta({
              description:
                'Properties that are assigned as additional values to users, like employee ID or region.',
            }),
        ),
        z.object({ value: z.array(UserTrackingCodeSchema).exactOptional() }),
      )
      .exactOptional(),
    number_of_user_tracking_codes_remaining: z
      .intersection(
        EnterpriseConfigurationItemIntegerSchema,
        z
          .any()
          .meta({
            description: 'The remaining number of `user_tracking_codes` that can be created.',
          }),
      )
      .exactOptional(),
    is_instant_login_restricted: z
      .intersection(
        EnterpriseConfigurationItemBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines if users are restricted from granting (limited) access for Box Support for troubleshooting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The enterprise configuration for the user settings category.' })

export type EnterpriseConfigurationUserSettings = z.infer<
  typeof EnterpriseConfigurationUserSettingsSchema
>

export const ShieldRuleItemSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The identifier of the shield rule.', examples: ['1234567890'] })
      .exactOptional(),
    type: z
      .literal('shield_rule')
      .meta({ description: 'The value will always be `shield_rule`.', examples: ['shield_rule'] })
      .exactOptional(),
    rule_category: z
      .string()
      .meta({ description: 'The category of the shield rule.', examples: ['Malicious Content'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the shield rule.', examples: ['Block malicious files'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the shield rule.',
        examples: ['Blocks files identified as malicious content'],
      })
      .exactOptional(),
    priority: z
      .enum(['informational', 'low', 'medium', 'high', 'critical'])
      .meta({ description: 'The priority level of the shield rule.', examples: ['high'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the shield rule was created.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
    modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the shield rule was last modified.',
        examples: ['2012-12-12T10:53:43-08:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A Shield rule item.' })

export type ShieldRuleItem = z.infer<typeof ShieldRuleItemSchema>

export const EnterpriseConfigurationShieldSchema = z
  .object({
    shield_rules: z
      .array(ShieldRuleItemSchema)
      .meta({ description: 'The shield rules configuration for the enterprise.' })
      .exactOptional(),
  })
  .meta({ description: 'The enterprise configuration for the shield category.' })

export type EnterpriseConfigurationShield = z.infer<typeof EnterpriseConfigurationShieldSchema>

export const EnterpriseConfigurationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The identifier of the enterprise configuration which is the ID of the enterprise.',
        examples: ['11446498'],
      })
      .exactOptional(),
    type: z
      .literal('enterprise_configuration')
      .meta({
        description: 'The value will always be `enterprise_configuration`.',
        examples: ['enterprise_configuration'],
      })
      .exactOptional(),
    security: z
      .intersection(
        z.xor([
          EnterpriseConfigurationSecuritySchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ]),
        z.any().meta({ description: 'The enterprise configurations for the security category.' }),
      )
      .exactOptional(),
    content_and_sharing: z
      .intersection(
        z.xor([
          EnterpriseConfigurationContentAndSharingSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ]),
        z
          .any()
          .meta({
            description: 'The enterprise configurations for the content and sharing category.',
          }),
      )
      .exactOptional(),
    user_settings: z
      .intersection(
        z.xor([
          EnterpriseConfigurationUserSettingsSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ]),
        z
          .any()
          .meta({ description: 'The enterprise configurations for the user settings category.' }),
      )
      .exactOptional(),
    shield: z
      .intersection(
        z.xor([
          EnterpriseConfigurationShieldSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ]),
        z
          .any()
          .meta({
            description:
              'The enterprise configurations for the shield category. If shield is turned off for given enterprise, the response will be 404.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The enterprise configuration for a given enterprise.' })

export type EnterpriseConfiguration = z.infer<typeof EnterpriseConfigurationSchema>

export const ExternalUserDeletionResultSchema = z
  .object({
    user_id: z.string().meta({ description: 'The ID of the external user.', examples: ['12345'] }),
    status: z
      .int()
      .meta({
        description: "HTTP status code for a specific user's deletion request.",
        examples: [202],
      }),
    detail: z
      .string()
      .meta({
        description:
          'Deletion request status details. This property is only present when the deletion request is not successful.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Result of a single external user deletion request.' })

export type ExternalUserDeletionResult = z.infer<typeof ExternalUserDeletionResultSchema>

export const UserReferenceSchema = z
  .object({
    type: z
      .literal('user')
      .meta({ description: 'The value is always `user`.', examples: ['user'] }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the user.', examples: ['12345'] }),
  })
  .meta({ description: 'User reference.' })

export type UserReference = z.infer<typeof UserReferenceSchema>

export const ExternalUsersSubmitDeleteJobRequestSchema = z
  .object({
    external_users: z
      .array(UserReferenceSchema)
      .meta({ description: 'List of external users to delete.' }),
  })
  .meta({
    description: 'Request to submit a job to delete external users from the current enterprise.',
  })

export type ExternalUsersSubmitDeleteJobRequest = z.infer<
  typeof ExternalUsersSubmitDeleteJobRequestSchema
>

export const ExternalUsersSubmitDeleteJobResponseSchema = z
  .object({
    entries: z
      .array(ExternalUserDeletionResultSchema)
      .meta({ description: 'Array of results of each external user deletion request.' }),
  })
  .meta({
    description:
      'Multi-status response containing the result for each external user deletion request.',
  })

export type ExternalUsersSubmitDeleteJobResponse = z.infer<
  typeof ExternalUsersSubmitDeleteJobResponseSchema
>

export const FolderReferenceSchema = z
  .object({
    type: z
      .literal('folder')
      .meta({ description: 'The value will always be `folder`.', examples: ['folder'] }),
    id: z.string().meta({ description: 'ID of the folder.', examples: ['42037322'] }),
  })
  .meta({ description: 'Folder reference.' })

export type FolderReference = z.infer<typeof FolderReferenceSchema>

export const GroupBaseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this object.', examples: ['11446498'] }),
    type: z
      .literal('group')
      .meta({ description: 'The value will always be `group`.', examples: ['group'] }),
  })
  .meta({ description: 'A base representation of a group.' })

export type GroupBase = z.infer<typeof GroupBaseSchema>

export const GroupMiniSchema = z
  .intersection(
    GroupBaseSchema,
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the group.', examples: ['Support'] })
        .exactOptional(),
      group_type: z
        .enum(['managed_group', 'all_users_group'])
        .meta({ description: 'The type of the group.', examples: ['managed_group'] })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Mini representation of a group, including id and name of\ngroup.' })

export type GroupMini = z.infer<typeof GroupMiniSchema>

export const HubBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier that represent a Box Hub.\n\nThe ID for any Box Hub can be determined\nby visiting a Box Hub in the web application\nand copying the ID from the URL. For example,\nfor the URL `https://*.app.box.com/hubs/123`\nthe `hub_id` is `123`.',
        examples: ['12345'],
      }),
    type: z
      .literal('hubs')
      .meta({ description: 'The value will always be `hubs`.', examples: ['hubs'] }),
  })
  .meta({ description: 'The bare basic representation of a Box Hub.' })

export type HubBase = z.infer<typeof HubBaseSchema>

export const UserMiniSchema = z
  .intersection(
    UserBaseSchema,
    z.object({
      name: z
        .string()
        .max(50)
        .meta({ description: 'The display name of this user.', examples: ['Aaron Levie'] })
        .exactOptional(),
      login: z
        .email()
        .meta({
          description: 'The primary email address of this user.',
          examples: ['ceo@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a user, as can be returned when nested within other\nresources.',
  })

export type UserMini = z.infer<typeof UserMiniSchema>

export const HubSchema = z
  .intersection(
    HubBaseSchema,
    z.object({
      title: z
        .string()
        .meta({ description: 'The title given to the Box Hub.', examples: ['Contracts'] })
        .exactOptional(),
      description: z
        .string()
        .meta({
          description: 'The description of the Box Hub. First 200 characters are returned.',
          examples: ['All the contracts for the company.'],
        })
        .exactOptional(),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date and time when the folder was created. This value may\nbe `null` for some folders such as the root folder or the trash\nfolder.',
          examples: ['2012-12-12T10:53:43Z'],
        })
        .exactOptional(),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the Box Hub was last updated.',
          examples: ['2012-12-12T10:53:43Z'],
        })
        .exactOptional(),
      created_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who created this Box Hub.' }),
        )
        .exactOptional(),
      updated_by: z
        .intersection(
          UserMiniSchema,
          z.any().meta({ description: 'The user who last modified this Box Hub.' }),
        )
        .exactOptional(),
      view_count: z
        .int32()
        .meta({ description: 'The number of views for the Box Hub.', examples: [506] })
        .exactOptional(),
      is_ai_enabled: z
        .boolean()
        .meta({
          description: 'Indicates if AI features are enabled for the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      is_collaboration_restricted_to_enterprise: z
        .boolean()
        .meta({
          description: 'Indicates if collaboration is restricted to the enterprise.',
          examples: [true],
        })
        .exactOptional(),
      can_non_owners_invite: z
        .boolean()
        .meta({
          description: 'Indicates if non-owners can invite others to the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      can_shared_link_be_created: z
        .boolean()
        .meta({
          description: 'Indicates if a shared link can be created for the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      can_public_shared_link_be_created: z
        .boolean()
        .meta({
          description: 'Indicates if a public shared link can be created for the Box Hub.',
          examples: [true],
        })
        .exactOptional(),
      copy_hub_access: z
        .enum(['all', 'company', 'none'])
        .meta({
          description:
            'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
          examples: ['company'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A standard representation of a Box Hub, as returned from any\nBox Hubs API endpoints by default.',
  })

export type Hub = z.infer<typeof HubSchema>

export const HubCollaborationUserSchema = z
  .intersection(
    UserBaseSchema,
    z.object({
      name: z
        .string()
        .max(50)
        .meta({
          description:
            'The display name of this user. If the collaboration status is `pending`, an empty string is returned.',
          examples: ['Aaron Levie'],
        })
        .exactOptional(),
      login: z
        .email()
        .meta({
          description:
            'The primary email address of this user. If the collaboration status is `pending`, an empty string is returned.',
          examples: ['ceo@example.com'],
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A mini representation of a user, can be returned only when\nthe status is `pending`.',
  })

export type HubCollaborationUser = z.infer<typeof HubCollaborationUserSchema>

export const HubAccessGranteeSchema = z
  .xor([HubCollaborationUserSchema, GroupMiniSchema])
  .meta({ description: 'The user or group that is granted access.' })

export type HubAccessGrantee = z.infer<typeof HubAccessGranteeSchema>

export const HubDocumentBlockSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this block.',
        examples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'],
      }),
    parent_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier of the parent block. Null for direct children of the page.',
        examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Base block in the Box Hub Document.' })

export type HubDocumentBlock = z.infer<typeof HubDocumentBlockSchema>

export const HubCalloutBoxTextBlockSchema = z
  .intersection(
    HubDocumentBlockSchema,
    z.object({
      type: z
        .literal('callout_box')
        .meta({
          description: 'The type of this block. The value is always `callout_box`.',
          examples: ['callout_box'],
        })
        .exactOptional(),
      fragment: z
        .string()
        .meta({
          description: 'Text content of the block. Includes rich text formatting.',
          examples: ['This is the callout box'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A callout box block in the Box Hub Document.' })

export type HubCalloutBoxTextBlock = z.infer<typeof HubCalloutBoxTextBlockSchema>

export const TermsOfServiceBaseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this terms of service.',
        examples: ['11446498'],
      }),
    type: z
      .literal('terms_of_service')
      .meta({
        description: 'The value will always be `terms_of_service`.',
        examples: ['terms_of_service'],
      }),
  })
  .meta({
    description: 'The root-level record that is supposed to represent a\nsingle Terms of Service.',
  })

export type TermsOfServiceBase = z.infer<typeof TermsOfServiceBaseSchema>

export const HubCollaborationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this collaboration.',
        examples: ['12345678'],
      }),
    type: z
      .literal('hub_collaboration')
      .meta({
        description: 'The value will always be `hub_collaboration`.',
        examples: ['hub_collaboration'],
      }),
    hub: HubBaseSchema.exactOptional(),
    accessible_by: HubAccessGranteeSchema.exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        examples: ['editor'],
      })
      .exactOptional(),
    status: z
      .enum(['accepted', 'pending', 'rejected'])
      .meta({
        description:
          'The status of the collaboration invitation. If the status\nis `pending`, `login` and `name` return an empty string.',
        examples: ['accepted'],
      })
      .exactOptional(),
    acceptance_requirements_status: z
      .object({
        terms_of_service_requirement: z
          .object({
            is_accepted: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the terms of service have been accepted.  The\nfield is `null` when there is no terms of service required.',
                examples: [true],
              })
              .exactOptional(),
            terms_of_service: z
              .intersection(
                TermsOfServiceBaseSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The terms of service that must be accepted before the\ncollaboration can be accepted. The field is `null` when\nthere is no terms of service required.',
                  }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        strong_password_requirement: z
          .object({
            enterprise_has_strong_password_required_for_external_users: z
              .boolean()
              .meta({
                description:
                  'Whether or not the enterprise that owns the content requires\na strong password to collaborate on the content, or enforces\nan exposed password detection for the external collaborators.',
                examples: [true],
              })
              .exactOptional(),
            user_has_strong_password: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the user has a strong and not exposed password set\nfor their account. The field is `null` when a strong password is\nnot required.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
        two_factor_authentication_requirement: z
          .object({
            enterprise_has_two_factor_auth_enabled: z
              .boolean()
              .meta({
                description:
                  'Whether or not the enterprise that owns the content requires\ntwo-factor authentication to be enabled in order to\ncollaborate on the content.',
                examples: [true],
              })
              .exactOptional(),
            user_has_two_factor_authentication_enabled: z
              .boolean()
              .nullable()
              .meta({
                description:
                  'Whether or not the user has two-factor authentication\nenabled. The field is `null` when two-factor\nauthentication is not required.',
                examples: [true],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Box Hub collaboration object grants a user or group access \nto a Box Hub with permissions defined by a specific role.',
  })

export type HubCollaboration = z.infer<typeof HubCollaborationSchema>

export const HubCollaborationCreateRequestSchema = z
  .object({
    hub: z
      .object({
        type: z
          .literal('hubs')
          .meta({ description: 'The value will always be `hubs`.', examples: ['hubs'] }),
        id: z.string().meta({ description: 'ID of the object.', examples: ['42037322'] }),
      })
      .meta({ description: 'Box Hubs reference.' }),
    accessible_by: z
      .object({
        type: z
          .string()
          .meta({
            description:
              'The type of collaborator to invite.\nPossible values are `user` or `group`.',
            examples: ['user'],
          }),
        id: z
          .string()
          .meta({
            description:
              'The ID of the user or group.\n\nAlternatively, use `login` to specify a user by email\naddress.',
            examples: ['23522323'],
          })
          .exactOptional(),
        login: z
          .string()
          .meta({
            description:
              'The email address of the user who gets access to the item.\n\nAlternatively, use `id` to specify a user by user ID.',
            examples: ['john@example.com'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The user or group who gets access to the item.' }),
    role: z
      .string()
      .meta({
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        examples: ['editor'],
      }),
  })
  .meta({ description: 'Request body for creating a new Box Hub collaboration.' })

export type HubCollaborationCreateRequest = z.infer<typeof HubCollaborationCreateRequestSchema>

export const HubCollaborationsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(HubCollaborationSchema)
        .meta({ description: 'A list of Box Hub collaborations.' })
        .exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of Box Hub collaborations.' })

export type HubCollaborations = z.infer<typeof HubCollaborationsSchema>

export const HubCollaborationUpdateRequestSchema = z
  .object({
    role: z
      .string()
      .meta({
        description:
          'The level of access granted to a Box Hub.\nPossible values are `editor`, `viewer`, and `co-owner`.',
        examples: ['editor'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for updating an existing Box Hub collaboration.' })

export type HubCollaborationUpdateRequest = z.infer<typeof HubCollaborationUpdateRequestSchema>

export const HubCopyRequestSchema = z
  .object({
    title: z
      .string()
      .max(50)
      .meta({
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        examples: ['Hub Title'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of the Box Hub.',
        examples: ['This is a description of the Box Hub.'],
      })
      .exactOptional(),
    include_items: z
      .boolean()
      .meta({
        description:
          'If true, the items which the user has Editor or Owner access to in the original Box Hub will be copied to the new Box Hub.\nDefaults to false.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request schema for copying a Box Hub.' })

export type HubCopyRequest = z.infer<typeof HubCopyRequestSchema>

export const HubCreateRequestSchema = z
  .object({
    title: z
      .string()
      .max(50)
      .meta({
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        examples: ['Hub Title'],
      }),
    description: z
      .string()
      .meta({
        description: 'Description of the Box Hub.',
        examples: ['This is a description of the Box Hub.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request schema for creating a new Box Hub.' })

export type HubCreateRequest = z.infer<typeof HubCreateRequestSchema>

export const HubDividerBlockSchema = z
  .intersection(
    HubDocumentBlockSchema,
    z.object({
      type: z
        .literal('divider')
        .meta({
          description: 'The type of this block. The value is always `divider`.',
          examples: ['divider'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A divider block in the Box Hub Document.' })

export type HubDividerBlock = z.infer<typeof HubDividerBlockSchema>

export const HubParagraphTextBlockSchema = z
  .intersection(
    HubDocumentBlockSchema,
    z.object({
      type: z
        .literal('paragraph')
        .meta({
          description: 'The type of this block. The value is always `paragraph`.',
          examples: ['paragraph'],
        })
        .exactOptional(),
      fragment: z
        .string()
        .meta({
          description: 'Text content of the block. Includes rich text formatting.',
          examples: ['This is the paragraph'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A paragraph block in the Box Hub Document.' })

export type HubParagraphTextBlock = z.infer<typeof HubParagraphTextBlockSchema>

export const HubSectionTitleTextBlockSchema = z
  .intersection(
    HubDocumentBlockSchema,
    z.object({
      type: z
        .literal('section_title')
        .meta({
          description: 'The type of this block. The value is always `section_title`.',
          examples: ['section_title'],
        })
        .exactOptional(),
      fragment: z
        .string()
        .meta({
          description: 'Text content of the block. Includes rich text formatting.',
          examples: ['This is the section title'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'A section title block in the Box Hub Document.' })

export type HubSectionTitleTextBlock = z.infer<typeof HubSectionTitleTextBlockSchema>

export const HubItemListBlockSchema = z
  .intersection(
    HubDocumentBlockSchema,
    z.object({
      type: z
        .literal('item_list')
        .meta({
          description: 'The type of this block. The value is always `item_list`.',
          examples: ['item_list'],
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'An item list block in the Box Hub Document.' })

export type HubItemListBlock = z.infer<typeof HubItemListBlockSchema>

export const HubDocumentBlockEntrySchema = z
  .xor([
    HubParagraphTextBlockSchema,
    HubSectionTitleTextBlockSchema,
    HubCalloutBoxTextBlockSchema,
    HubItemListBlockSchema,
    HubDividerBlockSchema,
  ])
  .meta({
    description:
      'A single block in a Hub Document Blocks list.\nText-bearing block types (`paragraph`, `section_title`, `callout_box`)\ninclude a `fragment` property with rich text content.',
  })

export type HubDocumentBlockEntry = z.infer<typeof HubDocumentBlockEntrySchema>

export const HubDocumentBlocksSchema = z
  .intersection(
    z.object({
      entries: z
        .array(HubDocumentBlockEntrySchema)
        .meta({ description: 'Ordered list of blocks.' }),
      type: z
        .literal('document_blocks')
        .meta({
          description: 'The value will always be `document_blocks`.',
          examples: ['document_blocks'],
        }),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of Hub Document blocks.' })

export type HubDocumentBlocks = z.infer<typeof HubDocumentBlocksSchema>

export const HubDocumentPageSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this page.',
        examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
      }),
    type: z
      .string()
      .meta({
        description: 'The type of this resource. The value is always `page`.',
        examples: ['page'],
      }),
    parent_id: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier of the parent page. Null for root-level pages.',
        examples: ['d97f7c26-0d9b-42a1-a00d-6e6db9619e0f'],
      })
      .exactOptional(),
    title_fragment: z
      .string()
      .meta({
        description: 'The title text of the page. Includes rich text formatting.',
        examples: ['This is the home page title'],
      }),
  })
  .meta({ description: 'A Page in the Box Hub Document.' })

export type HubDocumentPage = z.infer<typeof HubDocumentPageSchema>

export const HubDocumentPagesSchema = z
  .intersection(
    z.object({
      entries: z.array(HubDocumentPageSchema).meta({ description: 'Ordered list of pages.' }),
      type: z
        .literal('document_pages')
        .meta({
          description: 'The value will always be `document_pages`.',
          examples: ['document_pages'],
        }),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of Hub Document Pages.' })

export type HubDocumentPages = z.infer<typeof HubDocumentPagesSchema>

export const HubItemSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this item.', examples: ['12345678'] }),
    type: z
      .enum(['file', 'folder', 'web_link'])
      .meta({ description: 'The type of the item.', examples: ['file'] }),
    name: z.string().meta({ description: 'The name of the item.', examples: ['My File'] }),
  })
  .meta({ description: 'A Box Hub Item is a Box Item that is referenced in a Box Hub.' })

export type HubItem = z.infer<typeof HubItemSchema>

export const WeblinkReferenceSchema = z
  .object({
    type: z
      .literal('web_link')
      .meta({ description: 'The value will always be `web_link`.', examples: ['web_link'] }),
    id: z.string().meta({ description: 'ID of the web link.', examples: ['42037322'] }),
  })
  .meta({ description: 'Web link reference.' })

export type WeblinkReference = z.infer<typeof WeblinkReferenceSchema>

export const HubItemReferenceSchema = z
  .xor([FileReferenceSchema, FolderReferenceSchema, WeblinkReferenceSchema])
  .meta({ description: 'Reference to an item that can be added to a Box Hub.' })

export type HubItemReference = z.infer<typeof HubItemReferenceSchema>

export const HubItemOperationSchema = z
  .object({
    action: z
      .enum(['add', 'remove'])
      .meta({ description: 'The action to perform on a Box Hub item.', examples: ['add'] }),
    item: HubItemReferenceSchema,
    parent_id: z
      .string()
      .meta({
        description:
          "The ID of the parent block to add the item to. Must be an Item List block. If not provided, the item will be added to the first page's first Item List block.",
        examples: ['c9588f08-22d7-4d17-8ca9-f1e61c98c0bd'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An operation to perform on a Box Hub item.' })

export type HubItemOperation = z.infer<typeof HubItemOperationSchema>

export const HubItemOperationResultSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'The action performed on the item.', examples: ['add'] })
      .exactOptional(),
    item: HubItemReferenceSchema.exactOptional(),
    parent_id: z
      .string()
      .meta({
        description: 'The ID of the parent block the item was added to.',
        examples: ['721d97d7-ac8a-4e5e-adb6-ef11af4e6d9e'],
      })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP status code of the operation.', examples: [200] })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message if the operation failed.', examples: ['Item not found'] })
      .exactOptional(),
  })
  .meta({ description: 'Result of a Box Hub item operation.' })

export type HubItemOperationResult = z.infer<typeof HubItemOperationResultSchema>

export const HubItemsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(HubItemSchema)
        .meta({ description: 'A list of Box Hub items.' })
        .exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A list of Box Hub items.' })

export type HubItems = z.infer<typeof HubItemsSchema>

export const HubItemsManageRequestSchema = z
  .object({
    operations: z
      .array(HubItemOperationSchema)
      .meta({ description: 'List of operations to perform on Box Hub items.' })
      .exactOptional(),
  })
  .meta({ description: 'Request schema for managing Box Hub items.' })

export type HubItemsManageRequest = z.infer<typeof HubItemsManageRequestSchema>

export const HubItemsManageResponseSchema = z
  .object({
    operations: z
      .array(HubItemOperationResultSchema)
      .meta({ description: 'List of operations performed on Box Hub items.' }),
  })
  .meta({ description: 'Response schema for the status of Box Hub items management operations.' })

export type HubItemsManageResponse = z.infer<typeof HubItemsManageResponseSchema>

export const HubsSchema = z
  .intersection(
    z.object({
      entries: z.array(HubSchema).meta({ description: 'A list of hubs.' }).exactOptional(),
    }),
    z
      .object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .nullable()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'The part of an API response that describes marker\nbased pagination.',
      }),
  )
  .meta({ description: 'A paginated list of hubs.' })

export type Hubs = z.infer<typeof HubsSchema>

export const HubUpdateRequestSchema = z
  .object({
    title: z
      .string()
      .max(50)
      .meta({
        description:
          'Title of the Box Hub. It cannot be empty and should be less than 50 characters.',
        examples: ['Hub Title'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Description of the Box Hub.',
        examples: ['This is a description of the Box Hub.'],
      })
      .exactOptional(),
    is_ai_enabled: z
      .boolean()
      .meta({
        description: 'Indicates if AI features are enabled for the Box Hub.',
        examples: [true],
      })
      .exactOptional(),
    is_collaboration_restricted_to_enterprise: z
      .boolean()
      .meta({
        description: 'Indicates if collaboration is restricted to the enterprise.',
        examples: [true],
      })
      .exactOptional(),
    can_non_owners_invite: z
      .boolean()
      .meta({
        description: 'Indicates if non-owners can invite others to the Box Hub.',
        examples: [true],
      })
      .exactOptional(),
    can_shared_link_be_created: z
      .boolean()
      .meta({
        description: 'Indicates if a shared link can be created for the Box Hub.',
        examples: [true],
      })
      .exactOptional(),
    can_public_shared_link_be_created: z
      .boolean()
      .meta({
        description: 'Indicates if a public shared link can be created for the Box Hub.',
        examples: [true],
      })
      .exactOptional(),
    copy_hub_access: z
      .enum(['all', 'company', 'none'])
      .meta({
        description:
          'Specifies who is allowed to copy the Box Hub.\n\n* `all` - Any user with access to the Hub can copy it.\n* `company` - Only users within the same enterprise as the Hub can copy it.\n* `none` - No one can copy the Hub.',
        examples: ['company'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request schema for updating an existing Box Hub.' })

export type HubUpdateRequest = z.infer<typeof HubUpdateRequestSchema>

export const ShieldListContentCountrySchema = z
  .object({
    type: z
      .literal('country')
      .meta({ description: 'The type of content in the shield list.', examples: ['country'] }),
    country_codes: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of country codes values.', examples: [['US', 'PL']] }),
  })
  .meta({ description: 'Representation of content of a Shield List that contains countries data.' })

export type ShieldListContentCountry = z.infer<typeof ShieldListContentCountrySchema>

export const ShieldListContentDomainSchema = z
  .object({
    type: z
      .literal('domain')
      .meta({ description: 'The type of content in the shield list.', examples: ['domain'] }),
    domains: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of domain.', examples: [['box.com', 'example.com']] }),
  })
  .meta({ description: 'Representation of content of a Shield List that contains domains data.' })

export type ShieldListContentDomain = z.infer<typeof ShieldListContentDomainSchema>

export const ShieldListContentEmailSchema = z
  .object({
    type: z
      .literal('email')
      .meta({ description: 'The type of content in the shield list.', examples: ['email'] }),
    email_addresses: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'List of emails.',
        examples: [['example1@box.com', 'example2@gmail.com']],
      }),
  })
  .meta({
    description: 'Representation of content of a Shield List that contains email addresses data.',
  })

export type ShieldListContentEmail = z.infer<typeof ShieldListContentEmailSchema>

export const ShieldListContentIpSchema = z
  .object({
    type: z
      .literal('ip')
      .meta({ description: 'The type of content in the shield list.', examples: ['ip'] }),
    ip_addresses: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'List of ip addresses and CIDRs.',
        examples: [['127.0.0.1', '80.12.12.12/24']],
      }),
  })
  .meta({
    description: 'Representation of content of a Shield List that contains ip addresses data.',
  })

export type ShieldListContentIp = z.infer<typeof ShieldListContentIpSchema>

export const ShieldListContentIntegrationSchema = z
  .object({
    type: z
      .literal('integration')
      .meta({ description: 'The type of content in the shield list.', examples: ['integration'] }),
    integrations: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'The ID of the integration.',
              examples: ['505e40b5-5d04-446a-9268-72a0ccc13669'],
            })
            .exactOptional(),
        }),
      )
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'List of integration.' }),
  })
  .meta({
    description: 'Representation of content of a Shield List that contains integrations data.',
  })

export type ShieldListContentIntegration = z.infer<typeof ShieldListContentIntegrationSchema>

export const ShieldListContentSchema = z
  .xor([
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
    ShieldListContentIntegrationSchema,
  ])
  .meta({ description: 'Representation of content of a Shield List.' })

export type ShieldListContent = z.infer<typeof ShieldListContentSchema>

export const ShieldListSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the shield list.',
        examples: ['90fb0e17-c332-40ed-b4f9-fa8908fbbb24'],
      }),
    type: z.string().meta({ description: 'Type of the object.', examples: ['shield_list'] }),
    name: z
      .string()
      .meta({ description: 'Name of the shield list.', examples: ['Shield List Name'] }),
    enterprise: z.intersection(
      EnterpriseReferenceSchema,
      z.any().meta({ description: 'Enterprise for which this list belongs to.' }),
    ),
    description: z
      .string()
      .meta({
        description: 'Description of Shield List.',
        examples: ['A list of things that are shielded'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO date time string when this shield list object was created.',
        examples: ['2025-01-13T15:31:01.896Z'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO date time string when this shield list object was updated.',
        examples: ['2025-01-13T15:31:01.896Z'],
      }),
    content: z.intersection(
      ShieldListContentSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of elements in this Shield List and includes the elements themselves.',
        }),
    ),
  })
  .meta({ description: 'A standard representation of a Shield List.' })

export type ShieldList = z.infer<typeof ShieldListSchema>

export const ShieldListMiniSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique global identifier for this list.',
        examples: ['12345678-1234-1234-1234-123456789012'],
      }),
    type: z
      .literal('shield_list')
      .meta({ description: 'The type of object.', examples: ['shield_list'] }),
    name: z.string().meta({ description: 'Name of Shield List.', examples: ['My Shield List'] }),
    content: z.object({
      type: z
        .string()
        .meta({
          description: 'The type of content in the shield list.',
          examples: ['country_code'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'A mini representation of a Shield List.' })

export type ShieldListMini = z.infer<typeof ShieldListMiniSchema>

export const ShieldListContentRequestSchema = z
  .xor([
    ShieldListContentCountrySchema,
    ShieldListContentDomainSchema,
    ShieldListContentEmailSchema,
    ShieldListContentIpSchema,
  ])
  .meta({ description: 'Representation of content of a Shield List.' })

export type ShieldListContentRequest = z.infer<typeof ShieldListContentRequestSchema>

export const ShieldListsSchema = z
  .object({
    entries: z
      .array(ShieldListMiniSchema)
      .meta({ description: 'A list of shield list objects.' })
      .exactOptional(),
  })
  .meta({ description: 'List of Shield List objects.' })

export type ShieldLists = z.infer<typeof ShieldListsSchema>

export const ShieldListsCreateSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the shield list.', examples: ['My Shield List'] }),
    description: z
      .string()
      .meta({
        description: 'Optional description of Shield List.',
        examples: ['A list of things that are shielded'],
      })
      .exactOptional(),
    content: z.intersection(
      ShieldListContentRequestSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
        }),
    ),
  })
  .meta({ description: 'The schema for Shield List create request.' })

export type ShieldListsCreate = z.infer<typeof ShieldListsCreateSchema>

export const ShieldListsUpdateSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the shield list.', examples: ['My Shield List'] }),
    description: z
      .string()
      .meta({
        description: 'Optional description of Shield List.',
        examples: ['A list of things that are shielded'],
      })
      .exactOptional(),
    content: z.intersection(
      ShieldListContentRequestSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
        }),
    ),
  })
  .meta({ description: 'The schema for Shield List update request.' })

export type ShieldListsUpdate = z.infer<typeof ShieldListsUpdateSchema>

export const BoxVersionHeaderParamsSchema = z.literal('2025.0')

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
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: DocGenTemplatesSchema,
})

export const postDocgenTemplatesHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: DocGenTemplateCreateRequestSchema,
  response: DocGenTemplateBaseSchema,
})

export const getDocgenTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: DocGenTemplateSchema,
})

export const deleteDocgenTemplatesTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
})

export const getDocgenTemplatesTemplateIdTagsHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  query: z.object({
    template_version_id: z.string().exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: z.union([DocGenTagsSchema, DocGenTagsProcessingMessageSchema]),
})

export const getDocgenJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: DocGenJobSchema,
})

export const getDocgenJobsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: DocGenJobsFullSchema,
})

export const getDocgenTemplateJobsTemplateIdHandler = defineHandler({
  param: z.object({ template_id: z.string() }),
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: DocGenJobsSchema,
})

export const getDocgenBatchJobsBatchIdHandler = defineHandler({
  param: z.object({ batch_id: z.string() }),
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: DocGenJobsSchema,
})

export const postDocgenBatchesHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: DocGenBatchCreateRequestSchema,
  response: DocGenBatchBaseSchema,
})

export const getEnterpriseConfigurationsEnterpriseIdHandler = defineHandler({
  param: z.object({ enterprise_id: z.string() }),
  query: z.object({
    categories: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: EnterpriseConfigurationSchema,
})

export const getHubsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    scope: z.string().default('all').exactOptional(),
    sort: z.string().default('relevance').exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubsSchema,
})

export const postHubsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: HubCreateRequestSchema,
  response: HubSchema,
})

export const getHubsHubIdHandler = defineHandler({
  param: z.object({ hub_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubSchema,
})

export const putHubsHubIdHandler = defineHandler({
  param: z.object({ hub_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: HubUpdateRequestSchema,
  response: HubSchema,
})

export const deleteHubsHubIdHandler = defineHandler({
  param: z.object({ hub_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
})

export const postHubsHubIdCopyHandler = defineHandler({
  param: z.object({ hub_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: HubCopyRequestSchema,
  response: HubSchema,
})

export const postHubsHubIdManageItemsHandler = defineHandler({
  param: z.object({ hub_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: HubItemsManageRequestSchema,
  response: HubItemsManageResponseSchema,
})

export const getEnterpriseHubsHandler = defineHandler({
  query: z.object({
    query: z.string().exactOptional(),
    sort: z.string().default('relevance').exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubsSchema,
})

export const getHubCollaborationsHandler = defineHandler({
  query: z.object({
    hub_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubCollaborationsSchema,
})

export const postHubCollaborationsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: HubCollaborationCreateRequestSchema,
  response: HubCollaborationSchema,
})

export const getHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: z.object({ hub_collaboration_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubCollaborationSchema,
})

export const putHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: z.object({ hub_collaboration_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: HubCollaborationUpdateRequestSchema,
  response: HubCollaborationSchema,
})

export const deleteHubCollaborationsHubCollaborationIdHandler = defineHandler({
  param: z.object({ hub_collaboration_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
})

export const getHubItemsHandler = defineHandler({
  query: z.object({
    hub_id: z.string(),
    parent_id: z.string().exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubItemsSchema,
})

export const getHubDocumentPagesHandler = defineHandler({
  query: z.object({
    hub_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubDocumentPagesSchema,
})

export const getHubDocumentBlocksHandler = defineHandler({
  query: z.object({
    hub_id: z.string(),
    page_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: HubDocumentBlocksSchema,
})

export const getShieldListsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: ShieldListsSchema,
})

export const postShieldListsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: ShieldListsCreateSchema,
  response: ShieldListSchema,
})

export const getShieldListsShieldListIdHandler = defineHandler({
  param: z.object({ shield_list_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: ShieldListSchema,
})

export const putShieldListsShieldListIdHandler = defineHandler({
  param: z.object({ shield_list_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: ShieldListsUpdateSchema,
  response: ShieldListSchema,
})

export const deleteShieldListsShieldListIdHandler = defineHandler({
  param: z.object({ shield_list_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
})

export const getArchivesHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  response: ArchivesSchema,
})

export const postArchivesHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: z.object({
    name: z.string().meta({ description: 'The name of the archive.', examples: ['Some Archive'] }),
    description: z
      .string()
      .meta({
        description: 'The description of the archive.',
        examples: ['This is an archive for important documents.'],
      })
      .exactOptional(),
    storage_policy_id: z
      .string()
      .meta({
        description: 'The ID of the storage policy that the archive is assigned to.',
        examples: ['100001'],
      })
      .exactOptional(),
  }),
  response: ArchiveSchema,
})

export const putArchivesArchiveIdHandler = defineHandler({
  param: z.object({ archive_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'The name of the archive.', examples: ['Some Archive'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the archive.',
        examples: ['This is an archive for important documents.'],
      })
      .exactOptional(),
  }),
  response: ArchiveSchema,
})

export const deleteArchivesArchiveIdHandler = defineHandler({
  param: z.object({ archive_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2025.0') }),
})

export const postExternalUsersSubmitDeleteJobHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2025.0') }),
  json: ExternalUsersSubmitDeleteJobRequestSchema,
  response: ExternalUsersSubmitDeleteJobResponseSchema,
})
