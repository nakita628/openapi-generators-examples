import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const AiSessionSchema = z
  .object({
    type: z
      .literal('ai_session')
      .meta({ description: 'The value is always `ai_session`.', examples: ['ai_session'] }),
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the AI session. This is also the A2A\n`contextId` for the conversation. Treat the value as opaque.',
        examples: ['23489723'],
      }),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The display name of the AI session. Sessions created through the A2A API\nare named automatically. The value is `null` only when no name was\nrecorded.',
        examples: ['a2a-126bda90-ae78-4c81-b55f-c7ed9b678a8f'],
      }),
    source: z
      .literal('api')
      .meta({
        description:
          'The origin of the AI session. Currently always `api`. New values\nmay be added, so clients must tolerate values they do not recognize.',
        examples: ['api'],
      }),
    client_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The OAuth client ID of the application that created the AI session, as\nshown in the Developer Console. The value is `null` if the application is\nnot known.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
    created_by: z.intersection(
      UserBaseSchema,
      z.any().meta({ description: 'The user who created the AI session.' }),
    ),
    updated_by: z.intersection(
      UserBaseSchema,
      z.any().meta({ description: 'The user whose action last updated the AI session.' }),
    ),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the AI session was created.',
        examples: ['2026-09-01T10:30:00Z'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the AI session was last updated. It advances on\neach turn of session activity, so it also serves as the most recently\nused ordering.',
        examples: ['2026-09-18T14:22:00Z'],
      }),
  })
  .meta({
    description:
      'A standard representation of an AI session. An AI session holds the\nconversation state for a series of interactions with a Box AI agent. Its `id`\nis the A2A context identifier for that conversation.',
  })

export type AiSession = z.infer<typeof AiSessionSchema>

export const AiSessionsSchema = z
  .intersection(
    z
      .looseObject({
        entries: z
          .array(AiSessionSchema)
          .meta({
            description: 'A list of AI sessions. The list is empty when there are no results.',
          }),
      })
      .refine((val) => ['limit', 'next_marker'].every((key) => key in val)),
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
  .meta({ description: 'A paginated list of AI sessions.' })

export type AiSessions = z.infer<typeof AiSessionsSchema>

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

export const AutomateWorkflowReferenceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The identifier for the Automate workflow instance.',
        examples: ['545'],
      }),
    type: z.literal('workflow').meta({ description: 'The object type.', examples: ['workflow'] }),
    name: z
      .string()
      .meta({
        description: 'The display name for the Automate workflow.',
        examples: ['Contract approval workflow'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A reference to an Automate workflow.' })

export type AutomateWorkflowReference = z.infer<typeof AutomateWorkflowReferenceSchema>

export const AutomateWorkflowActionSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The identifier for the Automate action.', examples: ['981'] }),
    type: z
      .literal('workflow_action')
      .meta({
        description: 'The object type for this workflow action wrapper.',
        examples: ['workflow_action'],
      }),
    action_type: z
      .literal('run_workflow')
      .meta({
        description: 'The type that defines the behavior of this action.',
        examples: ['run_workflow'],
      }),
    description: z
      .string()
      .meta({
        description: 'A human-readable description of the workflow action.',
        examples: ['Runs workflow execution for selected files'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the action was created.',
        examples: ['2026-04-01T10:00:00.000Z'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the action was last updated.',
        examples: ['2026-04-02T11:00:00.000Z'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that created the action.' }),
      )
      .exactOptional(),
    updated_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user that last updated the action.' }),
      )
      .exactOptional(),
    workflow: AutomateWorkflowReferenceSchema,
  })
  .meta({ description: 'An Automate action that can start a workflow.' })

export type AutomateWorkflowAction = z.infer<typeof AutomateWorkflowActionSchema>

export const AutomateWorkflowsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(AutomateWorkflowActionSchema)
        .meta({ description: 'Workflow actions available for manual start.' })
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
  .meta({ description: 'A list of Automate workflow actions.' })

export type AutomateWorkflows = z.infer<typeof AutomateWorkflowsSchema>

export const AutomateWorkflowStartRequestSchema = z
  .object({
    workflow_action_id: z
      .string()
      .meta({
        description: 'The callable action ID used to trigger the selected workflow.',
        examples: ['981'],
      }),
    file_ids: z
      .array(z.string().meta({ examples: ['123'] }))
      .min(1)
      .meta({
        description: 'The files to process with the selected workflow.',
        examples: [['123']],
      }),
  })
  .meta({ description: 'Request body to start an Automate workflow.' })

export type AutomateWorkflowStartRequest = z.infer<typeof AutomateWorkflowStartRequestSchema>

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

export const DocumentFailuresSchema = z
  .object({
    errors: z
      .array(z.string())
      .meta({
        description: 'A list of errors that occurred during the document job.',
        examples: [['The source file could not be processed.']],
      }),
    warnings: z
      .array(z.string())
      .meta({
        description: 'A list of warnings that occurred during the document job.',
        examples: [['Some pages were skipped because they were blank.']],
      }),
  })
  .meta({ description: 'Errors and warnings that occurred during a document job.' })

export type DocumentFailures = z.infer<typeof DocumentFailuresSchema>

export const FileReferenceSchema = z
  .object({
    type: z
      .literal('file')
      .meta({ description: 'The value will always be `file`.', examples: ['file'] }),
    id: z.string().meta({ description: 'ID of the file.', examples: ['42037322'] }),
  })
  .meta({ description: 'File reference.' })

export type FileReference = z.infer<typeof FileReferenceSchema>

export const DocumentSplitPageRangeSchema = z
  .strictObject({
    start: z
      .int32()
      .min(1)
      .meta({ description: 'The first page (inclusive) included in this slice.', examples: [1] }),
    end: z
      .int32()
      .min(1)
      .meta({ description: 'The last page (inclusive) included in this slice.', examples: [10] }),
  })
  .meta({
    description: 'An inclusive page range used to define one slice of a manual Document Split job.',
  })

export type DocumentSplitPageRange = z.infer<typeof DocumentSplitPageRangeSchema>

export const DocumentSplitCreateRequestManualSchema = z
  .object({
    split_type: z
      .literal('manual')
      .meta({
        description: 'Discriminator. Must be `manual` for this variant.',
        examples: ['manual'],
      }),
    version: z
      .literal('v_1')
      .meta({
        description:
          'The version of the manual split input format. Omitted or `v_1` is the\nlegacy `split_definition` format. Existing clients may omit this field.',
        examples: ['v_1'],
      })
      .exactOptional(),
    split_definition: z
      .array(DocumentSplitPageRangeSchema)
      .min(1)
      .meta({
        description:
          'Page ranges that define the split. Each entry produces one output file\ncontaining the inclusive page range `[start, end]`.',
        examples: [
          [
            { start: 1, end: 5 },
            { start: 6, end: 14 },
          ],
        ],
      }),
  })
  .meta({
    description:
      'Validation rules for creating a Document Split job using caller-supplied page\nranges.',
  })
  .refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success)

export type DocumentSplitCreateRequestManual = z.infer<
  typeof DocumentSplitCreateRequestManualSchema
>

export const DocumentSplitPageSelectionSinglePageSchema = z
  .strictObject({
    type: z
      .literal('single_page')
      .meta({
        description: 'Discriminator. Must be `single_page` for this variant.',
        examples: ['single_page'],
      }),
    page: z
      .int32()
      .min(1)
      .meta({ description: 'A single page number to include.', examples: [4] }),
  })
  .meta({
    description: 'A page selection segment that includes a single page from the source\ndocument.',
  })

export type DocumentSplitPageSelectionSinglePage = z.infer<
  typeof DocumentSplitPageSelectionSinglePageSchema
>

export const DocumentSplitPageSelectionPageRangeSchema = z
  .strictObject({
    type: z
      .literal('page_range')
      .meta({
        description: 'Discriminator. Must be `page_range` for this variant.',
        examples: ['page_range'],
      }),
    start: z
      .int32()
      .min(1)
      .meta({ description: 'The first page (inclusive) included in this segment.', examples: [6] }),
    end: z
      .int32()
      .min(1)
      .meta({ description: 'The last page (inclusive) included in this segment.', examples: [8] }),
  })
  .meta({
    description:
      'A page selection segment that includes an inclusive page range from the\nsource document.',
  })

export type DocumentSplitPageSelectionPageRange = z.infer<
  typeof DocumentSplitPageSelectionPageRangeSchema
>

export const DocumentSplitPageSelectionSegmentSchema = z
  .xor([DocumentSplitPageSelectionSinglePageSchema, DocumentSplitPageSelectionPageRangeSchema])
  .meta({
    description:
      'A single page segment within a page selection item. The `type` field\nidentifies whether the segment is a single page or an inclusive page range.',
  })

export type DocumentSplitPageSelectionSegment = z.infer<
  typeof DocumentSplitPageSelectionSegmentSchema
>

export const DocumentSplitPageSelectionItemSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .meta({
        description:
          'Optional name for the output file (without extension). When omitted the\nsystem generates a sequential name based on the source file name.',
        examples: ['exhibits'],
      })
      .exactOptional(),
    segments: z
      .array(DocumentSplitPageSelectionSegmentSchema)
      .min(1)
      .meta({
        description:
          'An ordered list of page segments to include in this output file. Each\nsegment specifies either a single page or a contiguous page range.',
        examples: [
          [
            { type: 'single_page', page: 4 },
            { type: 'page_range', start: 6, end: 8 },
          ],
        ],
      }),
  })
  .meta({
    description:
      'A single output file definition within a page selection request. Each item\nproduces one PDF containing the pages specified by its segments array.',
  })

export type DocumentSplitPageSelectionItem = z.infer<typeof DocumentSplitPageSelectionItemSchema>

export const DocumentSplitPageSelectionSchema = z
  .array(DocumentSplitPageSelectionItemSchema)
  .min(1)
  .meta({
    description:
      'Defines a non-sequential page selection for a Document Split job. Each item\nin the array produces one output PDF assembled from the declared page\nsegments.',
    examples: [
      [
        {
          name: 'exhibits',
          segments: [
            { type: 'single_page', page: 4 },
            { type: 'single_page', page: 8 },
            { type: 'page_range', start: 6, end: 8 },
          ],
        },
      ],
    ],
  })

export type DocumentSplitPageSelection = z.infer<typeof DocumentSplitPageSelectionSchema>

export const DocumentSplitCreateRequestPageSelectionSchema = z
  .object({
    split_type: z
      .literal('page_selection')
      .meta({
        description: 'Discriminator. Must be `page_selection` for this variant.',
        examples: ['page_selection'],
      }),
    version: z
      .literal('v_2')
      .meta({
        description:
          'The version of the page selection input format. Optional. When provided\nmust be `v_2`.',
        examples: ['v_2'],
      })
      .exactOptional(),
    page_selection: DocumentSplitPageSelectionSchema,
  })
  .meta({
    description:
      'Validation rules for creating a Document Split job using non-linear page\nselections. Each item produces one output file from the declared page\nsegments.',
  })
  .refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success)

export type DocumentSplitCreateRequestPageSelection = z.infer<
  typeof DocumentSplitCreateRequestPageSelectionSchema
>

export const DocumentSplitCreateRequestSmartSchema = z
  .object({
    split_type: z
      .literal('smart')
      .meta({
        description: 'Discriminator. Must be `smart` for this variant.',
        examples: ['smart'],
      }),
    prompt: z
      .string()
      .min(1)
      .meta({
        description: 'A natural language prompt that guides automatic page range detection.',
        examples: ['Split this contract into one file per signed section.'],
      }),
  })
  .meta({
    description:
      'Validation rules for creating a Document Split job using Box-generated page\nranges guided by a caller-supplied prompt.',
  })
  .refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success)

export type DocumentSplitCreateRequestSmart = z.infer<typeof DocumentSplitCreateRequestSmartSchema>

export const DocumentSplitCreateRequestTypeSchema = z
  .xor([
    DocumentSplitCreateRequestManualSchema,
    DocumentSplitCreateRequestPageSelectionSchema,
    DocumentSplitCreateRequestSmartSchema,
  ])
  .meta({ description: 'Validation rules for the supported Document Split create request types.' })

export type DocumentSplitCreateRequestType = z.infer<typeof DocumentSplitCreateRequestTypeSchema>

export const DocumentSplitOutputSchema = z
  .object({
    generated_files: z
      .array(FileReferenceSchema)
      .meta({ description: 'References to the files that were created by the split.' })
      .exactOptional(),
    split_definition: z
      .array(DocumentSplitPageRangeSchema)
      .nullable()
      .meta({
        description:
          'The page ranges that Box produced for a `smart` split. Each entry\ncorresponds to one generated file with the inclusive page range\n`[start, end]`. Omitted or `null` for `manual` splits, where the\ncaller-supplied ranges are available in `split_input.split_definition`.\nOmitted for `page_selection` splits, where the caller-supplied page\nlayout is available in `split_input.page_selection`.',
        examples: [
          [
            { start: 1, end: 10 },
            { start: 11, end: 25 },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'The set of files produced by a completed Document Split job.' })

export type DocumentSplitOutput = z.infer<typeof DocumentSplitOutputSchema>

export const FolderReferenceSchema = z
  .object({
    type: z
      .literal('folder')
      .meta({ description: 'The value will always be `folder`.', examples: ['folder'] }),
    id: z.string().meta({ description: 'ID of the folder.', examples: ['42037322'] }),
  })
  .meta({ description: 'Folder reference.' })

export type FolderReference = z.infer<typeof FolderReferenceSchema>

export const EnterpriseReferenceSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier for this enterprise.', examples: ['1910967'] }),
    type: z
      .literal('enterprise')
      .meta({ description: 'The value will always be `enterprise`.', examples: ['enterprise'] }),
  })
  .meta({ description: 'A reference to an enterprise, used when\nnested within another resource.' })

export type EnterpriseReference = z.infer<typeof EnterpriseReferenceSchema>

export const DocumentSplitFailuresSchema = DocumentFailuresSchema.meta({
  description: 'Errors and warnings that occurred during a Document Split job.',
})

export type DocumentSplitFailures = z.infer<typeof DocumentSplitFailuresSchema>

export const DocumentSplitSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the Document Split job.',
        examples: ['1748426'],
      }),
    type: z
      .literal('document_split')
      .meta({
        description: 'The value will always be `document_split`.',
        examples: ['document_split'],
      }),
    source_file: z.intersection(
      FileReferenceSchema,
      z.any().meta({ description: 'The file to split.' }),
    ),
    status: z
      .enum(['submitted', 'completed', 'failed', 'completed_with_error'])
      .meta({
        description: 'The current state of the Document Split job.',
        examples: ['submitted'],
      }),
    split_input: z.intersection(
      DocumentSplitCreateRequestTypeSchema,
      z
        .any()
        .meta({
          description:
            'The caller-supplied input that was used to perform the split. The\nshape mirrors the request: for a `manual` split, `split_input`\ncontains `split_type` and `split_definition`; for a `page_selection`\nsplit, `split_input` contains `split_type` and `page_selection`; for\na `smart` split, `split_input` contains `split_type` and the\ncaller-supplied `prompt`. For smart splits, the page ranges that Box\nproduced are exposed under `output.split_definition`.',
        }),
    ),
    output: z
      .xor([
        DocumentSplitOutputSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The result of the Document Split job. `null` until the job has produced\noutput.',
      })
      .exactOptional(),
    destination_folder: z.intersection(
      FolderReferenceSchema,
      z.any().meta({ description: 'The folder that received the generated files.' }),
    ),
    input_source: z
      .enum(['api', 'box', 'relay', 'salesforce'])
      .meta({
        description: 'The system that initiated the request, used for analytics and\ntraceability.',
        examples: ['api'],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the Document Split job was created.',
        examples: ['2023-10-26T15:30:00Z'],
      })
      .exactOptional(),
    created_by: z
      .intersection(
        UserMiniSchema,
        z.any().meta({ description: 'The user who created the Document Split job.' }),
      )
      .exactOptional(),
    enterprise: z
      .intersection(
        EnterpriseReferenceSchema,
        z.any().meta({ description: 'The enterprise that owns the Document Split job.' }),
      )
      .exactOptional(),
    failures: z
      .xor([
        DocumentSplitFailuresSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'Errors and warnings that occurred during the document split. `null` when\nno failures were recorded.',
      })
      .exactOptional(),
    external_id: z
      .string()
      .max(255)
      .meta({
        description:
          'An optional identifier supplied by the caller when the Document Split\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        examples: ['invoice-48291'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A standard representation of a Document Split job. The job represents a\nrequest to split a paginated source document into multiple files based on\neither a manual set of page ranges, a non-linear page selection, or a\nsmart prompt-driven analysis.',
  })

export type DocumentSplit = z.infer<typeof DocumentSplitSchema>

export const DocumentSplitCreateRequestSchema = z
  .object({
    source_file_id: z
      .string()
      .meta({ description: 'The ID of the source file to split.', examples: ['12345'] }),
    destination_folder_id: z
      .string()
      .meta({
        description: 'The ID of the folder where the resulting files will be uploaded.',
        examples: ['14047816008'],
      }),
    input_source: z
      .enum(['api', 'box', 'relay', 'salesforce'])
      .meta({
        description: 'The system that initiated the request, used for analytics and\ntraceability.',
        examples: ['api'],
      }),
    split_input: DocumentSplitCreateRequestTypeSchema,
    external_id: z
      .string()
      .max(255)
      .meta({
        description:
          'An optional identifier supplied by the caller for this Document Split job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        examples: ['invoice-48291'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request body for creating a Document Split job. The `split_input`\nproperty carries the caller-supplied input that determines how the split\nis performed.',
  })

export type DocumentSplitCreateRequest = z.infer<typeof DocumentSplitCreateRequestSchema>

export const DocumentSplitCreateResponseSchema = z
  .object({
    type: z
      .literal('document_split')
      .meta({
        description: 'The value will always be `document_split`.',
        examples: ['document_split'],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the created Document Split job.',
        examples: ['1748426'],
      }),
  })
  .meta({
    description:
      'A reference to a newly created Document Split job. Returned when a Document\nSplit job is accepted for asynchronous processing. Clients can poll the\nfull job representation using this ID.',
  })

export type DocumentSplitCreateResponse = z.infer<typeof DocumentSplitCreateResponseSchema>

export const DocumentSplitsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(DocumentSplitSchema)
        .meta({ description: 'A list of Document Split jobs.' })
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
  .meta({ description: 'A paginated list of Document Split jobs.' })

export type DocumentSplits = z.infer<typeof DocumentSplitsSchema>

export const NotesConvertRequestBodySchema = z
  .strictObject({
    content: z
      .string()
      .max(1048576)
      .meta({
        description:
          'The content to convert to a note. See the `content_format` field for supported formats.',
        examples: ['# My note\\n\\nHello from Markdown.'],
      }),
    content_format: z
      .literal('markdown')
      .meta({ description: 'Format of the content to convert.', examples: ['markdown'] }),
    parent: FolderReferenceSchema,
    name: z
      .string()
      .min(1)
      .max(247)
      .meta({
        description:
          'The name for the created note. The `.boxnote` extension is appended automatically.',
        examples: ['Quarterly plan'],
      }),
  })
  .meta({ description: 'Request body for converting source content into a Box Note file.' })

export type NotesConvertRequestBody = z.infer<typeof NotesConvertRequestBodySchema>

export const NotesConvertResponseSchema = z
  .strictObject({
    type: z
      .literal('file')
      .meta({
        description: 'The Box resource type; always `file` for a Box file.',
        examples: ['file'],
      }),
    id: z
      .string()
      .meta({
        description: 'Box file ID of the created `.boxnote` file.',
        examples: ['1234567890'],
      }),
  })
  .meta({ description: 'Identifies the created Box Note file.' })

export type NotesConvertResponse = z.infer<typeof NotesConvertResponseSchema>

export const QueryAncestorReferenceSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the ancestor entity.', examples: ['789'] }),
    type: z
      .string()
      .meta({
        description: 'The type of the ancestor entity. Possible value: folder.',
        examples: ['folder'],
      }),
  })
  .meta({
    description:
      'A reference to an ancestor entity used to restrict query results to that\nentity and its recursive descendants.',
  })

export type QueryAncestorReference = z.infer<typeof QueryAncestorReferenceSchema>

export const QueryInsightMetricResultSchema = z
  .strictObject({
    type: z.string().meta({ description: 'The metric type that was computed.', examples: ['sum'] }),
    values: z
      .record(z.string(), z.number())
      .meta({
        description:
          'The computed metric result(s), keyed by the metric function (for example\n`sum`, `avg`, `min`, `max`, or `count`).',
        examples: [{ sum: 50 }],
      }),
  })
  .meta({
    description:
      'The computed result for a single metric, including the metric type and its\ncomputed value(s).',
  })

export type QueryInsightMetricResult = z.infer<typeof QueryInsightMetricResultSchema>

export const QueryInsightEntrySchema = z
  .strictObject({
    key: z
      .array(z.string().meta({ examples: ['ContractType1'] }))
      .meta({
        description:
          'The grouping key values associated with the entry. Contains one value per\n`group_by` field for `group` entries, and is empty for `overall` and\n`other` entries.',
        examples: [['ContractType1']],
      }),
    type: z
      .enum(['group', 'overall', 'other'])
      .meta({
        description:
          'The type of insight entry, indicating how the associated metrics are\naggregated.',
        examples: ['group'],
      }),
    metrics: z
      .record(z.string(), QueryInsightMetricResultSchema)
      .meta({
        description:
          'A map of metric aliases to their computed results. For `other` entries, the\ncount is reported under the `totalCountBeyondTopGroups` key.',
        examples: [
          {
            totalContractValue: { type: 'sum', values: { sum: 180000 } },
            countContractType: { type: 'count', values: { count: 245 } },
          },
        ],
      }),
  })
  .meta({
    description:
      'A single computed insight entry, containing its grouping keys (if applicable)\nand the computed metrics.',
  })

export type QueryInsightEntry = z.infer<typeof QueryInsightEntrySchema>

export const QueryInsightsSchema = z
  .strictObject({
    insights: z
      .array(QueryInsightEntrySchema)
      .meta({
        description:
          'The list of computed insight entries. Each entry corresponds to a group,\nthe overall dataset, or the aggregate of groups outside the top results.',
      }),
  })
  .meta({
    description: 'The computed results of an insights request, as a list of insight entries.',
    examples: [
      {
        insights: [
          {
            key: ['ContractType1'],
            type: 'group',
            metrics: {
              totalContractValue: { type: 'sum', values: { sum: 180000 } },
              countContractType: { type: 'count', values: { count: 245 } },
            },
          },
          {
            key: ['ContractType4'],
            type: 'group',
            metrics: {
              totalContractValue: { type: 'sum', values: { sum: 100000 } },
              countContractType: { type: 'count', values: { count: 185 } },
            },
          },
          {
            key: ['ContractType2'],
            type: 'group',
            metrics: {
              totalContractValue: { type: 'sum', values: { sum: 200000 } },
              countContractType: { type: 'count', values: { count: 150 } },
            },
          },
          {
            key: [],
            type: 'other',
            metrics: { totalCountBeyondTopGroups: { type: 'count', values: { count: 165 } } },
          },
        ],
      },
    ],
  })

export type QueryInsights = z.infer<typeof QueryInsightsSchema>

export const QueryInsightsGroupBySchema = z
  .strictObject({
    field: z
      .string()
      .meta({
        description:
          'The fully qualified field name to group by. Supports metadata and item\nproperties.',
        examples: ['enterprise_12345678:sales:contractType'],
      }),
    bucket_limit: z
      .int32()
      .min(1)
      .max(10)
      .default(5)
      .meta({
        description: 'The maximum number of buckets to return for the grouping. Defaults to `5`.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines a single grouping criterion for an insights request. Currently only a\nsingle grouping field is supported.',
  })

export type QueryInsightsGroupBy = z.infer<typeof QueryInsightsGroupBySchema>

export const QueryInsightsMetricDefinitionSchema = z
  .strictObject({
    type: z
      .enum(['sum', 'avg', 'min', 'max', 'count'])
      .meta({ description: 'The aggregation function to apply.', examples: ['sum'] }),
    field: z
      .string()
      .meta({
        description: 'The fully qualified field name on which the metric is computed.',
        examples: ['enterprise_12345678:sales:contractValue'],
      }),
  })
  .meta({
    description:
      'Defines a single metric to compute, including the aggregation function and the\nfield it is applied to.',
  })

export type QueryInsightsMetricDefinition = z.infer<typeof QueryInsightsMetricDefinitionSchema>

export const QueryInsightsRequestBodySchema = z
  .strictObject({
    query: z
      .strictObject({
        predicate: z
          .string()
          .meta({
            description:
              'A logical expression used to filter the dataset prior to metric\ncomputation, similar to an SQL `WHERE` clause. May include\nnamed parameters referenced as `:placeholder`.',
            examples: [
              'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
            ],
          }),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            examples: [
              {
                templateArg: 'enterprise_12345678:sales',
                dateArg1: '2025-06-01T00:00:00-07:00',
                dateArg2: '2025-07-01T00:00:00-07:00',
              },
            ],
          })
          .exactOptional(),
        ancestors: z
          .array(QueryAncestorReferenceSchema)
          .meta({
            description:
              'Restricts results to items contained within any of the specified\nancestors. The user must have access to every listed ancestor. When\nomitted, insights are computed across all accessible items.',
          })
          .exactOptional(),
        group_by: z
          .array(QueryInsightsGroupBySchema)
          .meta({
            description:
              'Defines how data is grouped for insights computation. Currently only a\nsingle grouping field is supported.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The filtering and grouping definition. Filters are applied first, followed\nby grouping, before metrics are computed.',
      }),
    metrics: z
      .record(z.string(), QueryInsightsMetricDefinitionSchema)
      .meta({
        description:
          'A map of user-defined metric aliases to their definitions. A maximum of 10\nmetrics may be defined. Each alias must be a unique, non-empty string of up\nto 256 characters, containing only letters, digits, `_`, `-`, or `.`, and\nmust not start with a digit, `_`, `-`, or `.`. May be empty to request\nonly a total count.',
        examples: [
          {
            totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
            countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
          },
        ],
      }),
  })
  .meta({
    description:
      'Request body describing the filtering, grouping, and metrics for an insights\ncomputation.',
    examples: [
      {
        query: {
          predicate:
            'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
          params: {
            templateArg: 'enterprise_12345678:sales',
            dateArg1: '2025-06-01T00:00:00-07:00',
            dateArg2: '2025-07-01T00:00:00-07:00',
          },
          ancestors: [{ id: '123', type: 'folder' }],
          group_by: [{ field: 'enterprise_12345678:sales:contractType', bucket_limit: 3 }],
        },
        metrics: {
          totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
          countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
        },
      },
    ],
  })

export type QueryInsightsRequestBody = z.infer<typeof QueryInsightsRequestBodySchema>

export const QueryOrderBySchema = z
  .strictObject({
    field_key: z
      .string()
      .meta({
        description: 'The fully qualified field key to sort by.',
        examples: ['enterprise_12345678:book:purchasePrice'],
      }),
    direction: z
      .enum(['asc', 'desc'])
      .meta({ description: 'The direction in which results are ordered.', examples: ['asc'] }),
  })
  .meta({
    description:
      'A single sorting criterion applied to the query result set. Multiple criteria\nare applied sequentially in the order specified.',
  })

export type QueryOrderBy = z.infer<typeof QueryOrderBySchema>

export const QueryRequestBodySchema = z
  .strictObject({
    query: z
      .strictObject({
        predicate: z
          .string()
          .meta({
            description:
              'A logical expression used to filter the dataset, similar to an SQL\n`WHERE` clause. May include named parameters referenced as\n`:placeholder`.',
            examples: [
              'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
            ],
          }),
        params: z
          .record(z.string(), z.any())
          .meta({
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            examples: [{ price: 100, name: 'The Hobbit' }],
          })
          .exactOptional(),
        ancestors: z
          .array(QueryAncestorReferenceSchema)
          .meta({
            description:
              'Restricts results to the specified ancestor entities and their\nrecursive descendants. The user must have read access to every listed\nancestor.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The query definition, including the filtering predicate and its optional\nparameters and ancestor restrictions.',
      }),
    order_by: z
      .array(QueryOrderBySchema)
      .meta({
        description:
          'The sorting criteria for the result set. Entries are applied sequentially\nto define multi-level sorting.',
      })
      .exactOptional(),
    limit: z
      .int32()
      .min(0)
      .max(100)
      .default(50)
      .meta({
        description:
          'The maximum number of results to return. Defaults to `50` when not\nprovided.',
        examples: [1],
      })
      .exactOptional(),
    fields: z
      .array(z.string().meta({ examples: ['box:item:name'] }))
      .meta({
        description:
          'Controls which additional fields are included in each result entry. Each\nvalue must be one of: a fully qualified item field key (for example\n`box:item:name`), a metadata template key to hydrate the full template (for\nexample `enterprise_12345678:project`), or a specific metadata template\nfield key to hydrate a single field from the template (for example\n`enterprise_12345678:project:name`). When omitted, entries include only the\nitem type and identifier.',
        examples: [['box:item:name', 'enterprise_12345678:book']],
      })
      .exactOptional(),
    marker: z
      .string()
      .meta({
        description:
          'An opaque token returned from a previous response, used to continue\nretrieval. When provided, all other request parameters must exactly match\nthose of the original request.',
        examples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request body describing the query to run, including the filtering predicate,\noptional sorting, pagination, and the fields to return for each result.',
    examples: [
      {
        query: {
          predicate: 'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
          params: { price: 100, name: 'The Hobbit' },
          ancestors: [{ id: '789', type: 'folder' }],
        },
        order_by: [{ field_key: 'enterprise_12345678:book:purchasePrice', direction: 'asc' }],
        limit: 1,
        fields: ['box:item:name', 'enterprise_12345678:book'],
      },
    ],
  })

export type QueryRequestBody = z.infer<typeof QueryRequestBodySchema>

export const QueryResultEntrySchema = z
  .looseObject({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the matching item.', examples: ['12345'] }),
    type: z.string().meta({ description: 'The type of the matching item.', examples: ['file'] }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['id', 'type'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    description:
      'A single item matching the query. Always includes the item `type` and `id`.\nIf a `fields` parameter was specified in the request, then additional item\nand/or metadata fields will be provided.',
  })

export type QueryResultEntry = z.infer<typeof QueryResultEntrySchema>

export const QueryResultsSchema = z
  .strictObject({
    entries: z
      .array(QueryResultEntrySchema)
      .meta({ description: 'The list of items matching the query predicate.' }),
    next_marker: z
      .string()
      .nullable()
      .meta({
        description:
          'The marker for the start of the next page of results. When `null`, there\nare no further results available.',
        examples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='],
      }),
    limit: z
      .int32()
      .meta({
        description:
          'The limit that was used for this request. This will be the same as the limit query \nparameter unless that value exceeded the maximum value allowed.',
        examples: [50],
      }),
  })
  .meta({
    description:
      'A paginated list of items matching the query, using milestone-based marker\npagination.',
    examples: [
      {
        entries: [
          {
            id: '12345',
            type: 'file',
            box: { item: { name: 'My Form' } },
            enterprise_12345678: {
              book: {
                $parent: 'file_12345',
                $scope: 'enterprise_12345678',
                $template: 'book',
                $version: 4,
                isbn: '1871263670',
                purchasePrice: 234.57,
                publicationYear: '1937',
              },
            },
          },
        ],
        next_marker: 'xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA=',
        limit: 1,
      },
    ],
  })

export type QueryResults = z.infer<typeof QueryResultsSchema>

export const ShuttleAgentCredentialsSchema = z
  .object({
    registration_token: z
      .string()
      .meta({
        description:
          'The installation token to paste into the Windows agent installer to\nregister the agent.',
        examples: ['eyJhbGciOi...'],
      }),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the registration token expires and can no longer be used.',
        examples: ['2026-03-16T12:00:00Z'],
      }),
  })
  .meta({
    description:
      'The installation credentials issued for a Windows shuttle system. The\nregistration token is pasted into the Windows agent installer to register\nthe agent with its system.',
  })

export type ShuttleAgentCredentials = z.infer<typeof ShuttleAgentCredentialsSchema>

export const ShuttleSubjectRoleSchema = z
  .enum(['owner', 'creator', 'updater', 'namespace_account', 'sharee', 'account_holder', 'unknown'])
  .meta({ description: 'A role a source subject holds on the source system.', examples: ['owner'] })

export type ShuttleSubjectRole = z.infer<typeof ShuttleSubjectRoleSchema>

export const ShuttleSubjectSchema = z
  .object({
    type: z
      .enum(['user', 'group'])
      .meta({ description: 'Whether this subject is a user or a group.', examples: ['user'] }),
    id: z
      .string()
      .nullable()
      .meta({
        description:
          'The platform-native identifier of the subject. `null` when the system\ndoes not provide one.',
        examples: ['sp-user-001'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description: 'The email address of the subject. `null` when unknown.',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The display name of the subject. `null` when unknown.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
    roles: z
      .array(ShuttleSubjectRoleSchema)
      .nullable()
      .meta({
        description: 'Roles this subject holds on the source. `null` when no roles are known.',
        examples: [['owner']],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A subject discovered on the source migration system, such as a user or\ngroup.',
  })

export type ShuttleSubject = z.infer<typeof ShuttleSubjectSchema>

export const ShuttleTargetSubjectSchema = z
  .object({
    type: z
      .enum(['user', 'group'])
      .meta({ description: 'Whether the Box target is a user or a group.', examples: ['user'] }),
    id: z
      .string()
      .nullable()
      .meta({
        description:
          'The Box user or group ID. `null` when the mapping was not created\nthrough this API and is identified by email (user) or name (group)\ninstead. Skip is represented by `target: null`, not a missing `id`.\nCreate and update always send `id`.',
        examples: ['12345678'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description: 'The email address of the target. `null` when unknown.',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The display name of the target. `null` when unknown.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A Box user or group that a source subject is mapped to.' })

export type ShuttleTargetSubject = z.infer<typeof ShuttleTargetSubjectSchema>

export const ShuttleDiscoveredSubjectSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the discovered subject.',
        examples: ['6a315c0754833bfc5df067bf'],
      }),
    type: z
      .literal('shuttle_discovered_subject')
      .meta({
        description: 'The value will always be `shuttle_discovered_subject`.',
        examples: ['shuttle_discovered_subject'],
      }),
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this subject belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    revision: z
      .int32()
      .meta({
        description: 'The scan revision this discovered subject belongs to.',
        examples: [3],
      }),
    source: z.intersection(
      ShuttleSubjectSchema,
      z.any().meta({ description: 'The source subject as discovered.' }),
    ),
    suggested_target: z
      .xor([
        ShuttleTargetSubjectSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'A suggested Box target inferred during the scan. `null` when no\nsuggestion was made.',
        examples: [{ type: 'user', id: '12345678', email: 'user@example.com', name: 'Jane Doe' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A subject discovered on the source system during a scan, with an optional\nsuggested Box target.',
  })

export type ShuttleDiscoveredSubject = z.infer<typeof ShuttleDiscoveredSubjectSchema>

export const ShuttleDiscoveredSubjectsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ShuttleDiscoveredSubjectSchema)
        .meta({ description: 'A list of discovered subjects.' }),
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
  )
  .meta({ description: 'A paginated list of subjects discovered on the source system.' })

export type ShuttleDiscoveredSubjects = z.infer<typeof ShuttleDiscoveredSubjectsSchema>

export const ShuttleJobPermissionConflictStrategySchema = z
  .enum([
    'preserve_structure_restrict_sharing',
    'preserve_structure_expand_sharing',
    'preserve_sharing_modify_structure',
    'warn_permissions_conflicts',
  ])
  .meta({
    description: 'The strategy used to resolve permission conflicts.',
    examples: ['preserve_structure_restrict_sharing'],
  })

export type ShuttleJobPermissionConflictStrategy = z.infer<
  typeof ShuttleJobPermissionConflictStrategySchema
>

export const ShuttleJobSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shuttle job.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    type: z
      .literal('shuttle_job')
      .meta({ description: 'The value will always be `shuttle_job`.', examples: ['shuttle_job'] }),
    name: z
      .string()
      .meta({
        description: 'The human-readable name of the shuttle job.',
        examples: ['Q4 SharePoint to Box'],
      }),
    comment: z
      .string()
      .nullable()
      .meta({
        description: 'An optional free-form comment describing the shuttle job.',
        examples: ['Migrating the finance department archives.'],
      })
      .exactOptional(),
    job_type: z
      .enum(['transfer', 'analysis'])
      .meta({ description: 'The type of work the shuttle job performs.', examples: ['transfer'] }),
    state: z
      .string()
      .meta({
        description:
          'The current state of the shuttle job. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`created`, `started`, `stopped`, `completed`, `failed`, `invalid`, and\n`unknown`. Clients should treat any value they do not recognize as\n`unknown`.',
        examples: ['created'],
      }),
    mapping_state: z
      .string()
      .meta({
        description:
          'The current mapping-preparation state of the job. This is an open string\nwhose set of values is expected to grow; the currently documented values\ninclude `awaiting_path_mapping`, `importing_paths`,\n`paths_import_rejected`, `paths_invalid`, `paths_ready`,\n`scanning_source`, `source_scan_failed`, `source_scan_out_of_date`,\n`awaiting_subject_mapping`, `importing_subjects`,\n`subjects_import_rejected`, `mapping_complete`, `building_map`,\n`map_build_failed`, `map_out_of_date`, and `ready`.\n`paths_import_rejected` means the last path-mapping spreadsheet was\nrejected or failed and the path mappings have not been changed since;\nit clears on the next import or the next manual path-mapping change.\n`subjects_import_rejected` means the last subject-mapping spreadsheet\nwas rejected or failed and the subject mappings have not been changed\nsince; it clears on the next import or the next manual subject-mapping\nchange.',
        examples: ['awaiting_path_mapping'],
      }),
    source_system: z
      .object({
        type: z
          .literal('shuttle_system')
          .meta({
            description: 'The value will always be `shuttle_system`.',
            examples: ['shuttle_system'],
          }),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the source system.',
            examples: ['6a3ba68e810d9156194530a1'],
          }),
        name: z
          .string()
          .meta({
            description: 'The human-readable name of the source system.',
            examples: ['SharePoint'],
          }),
      })
      .meta({ description: 'The source system the shuttle job migrates content from.' }),
    account_mapping: z
      .object({
        is_enabled: z
          .boolean()
          .meta({
            description: 'Whether account mapping is enabled for the shuttle job.',
            examples: [true],
          }),
        permission_conflict_strategy: z
          .xor([
            ShuttleJobPermissionConflictStrategySchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ])
          .meta({
            description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
            examples: ['preserve_structure_restrict_sharing'],
          })
          .exactOptional(),
        are_external_shares_mapped: z
          .boolean()
          .meta({
            description: 'Whether external shares are mapped during the migration.',
            examples: [false],
          })
          .exactOptional(),
        are_permissions_mapped: z
          .boolean()
          .meta({
            description: 'Whether permissions are mapped during the migration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
      })
      .exactOptional(),
    tags: z
      .array(
        z
          .string()
          .meta({ description: 'A single tag associated with the shuttle job.', examples: ['q4'] }),
      )
      .meta({
        description: 'A list of free-form tags associated with the shuttle job.',
        examples: [['q4', 'hr']],
      })
      .exactOptional(),
    settings: z
      .object({
        bandwidth_limit_bytes_per_sec: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
            examples: [10485760],
          })
          .exactOptional(),
        are_deletions_mirrored: z
          .boolean()
          .meta({
            description: 'Whether deletions in the source system are mirrored in Box.',
            examples: [false],
          })
          .exactOptional(),
        are_file_versions_synced: z
          .boolean()
          .meta({
            description: 'Whether prior file versions are synced during the migration.',
            examples: [true],
          })
          .exactOptional(),
        max_file_versions: z
          .int32()
          .nullable()
          .meta({
            description: 'The maximum number of file versions to sync. `null` when unlimited.',
            examples: [10],
          })
          .exactOptional(),
        is_overwrite_enabled: z
          .boolean()
          .meta({
            description: 'Whether existing files in Box are overwritten.',
            examples: [false],
          })
          .exactOptional(),
        are_completed_mappings_skipped_on_rerun: z
          .boolean()
          .meta({
            description:
              'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            examples: [true],
          })
          .exactOptional(),
        is_content_scanning_enabled: z
          .boolean()
          .meta({
            description:
              'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            examples: [false],
          })
          .exactOptional(),
        include_shared_source_folders: z
          .boolean()
          .meta({
            description:
              'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            examples: [true],
          })
          .exactOptional(),
        include_shared_destination_folders: z
          .boolean()
          .meta({
            description:
              'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'The tunable settings that control how the shuttle job runs.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A standard representation of a shuttle job. A shuttle job describes a\nmigration of content from a source system into Box, including its current\nstate, mapping-preparation state, and mapping configuration.',
  })

export type ShuttleJob = z.infer<typeof ShuttleJobSchema>

export const ShuttleJobCreateRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .meta({
        description: 'The human-readable name of the shuttle job.',
        examples: ['Q4 SharePoint to Box'],
      }),
    job_type: z
      .enum(['transfer', 'analysis'])
      .meta({ description: 'The type of work the shuttle job performs.', examples: ['transfer'] }),
    source_system_id: z
      .string()
      .meta({
        description: 'The unique identifier of the source system to migrate from.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    comment: z
      .string()
      .meta({
        description: 'An optional free-form comment describing the shuttle job.',
        examples: ['Migrating the finance department archives.'],
      })
      .exactOptional(),
    tags: z
      .array(
        z
          .string()
          .meta({ description: 'A single tag associated with the shuttle job.', examples: ['q4'] }),
      )
      .meta({
        description: 'A list of free-form tags associated with the shuttle job.',
        examples: [['q4', 'hr']],
      })
      .exactOptional(),
    account_mapping: z
      .object({
        is_enabled: z
          .boolean()
          .meta({
            description:
              'Whether account mapping is enabled for the shuttle job. Defaults to\n`false` when `account_mapping` is omitted on create.',
            examples: [true],
          })
          .exactOptional(),
        permission_conflict_strategy: z
          .xor([
            ShuttleJobPermissionConflictStrategySchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ])
          .meta({
            description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
            examples: ['preserve_structure_restrict_sharing'],
          })
          .exactOptional(),
        are_external_shares_mapped: z
          .boolean()
          .meta({
            description: 'Whether external shares are mapped during the migration.',
            examples: [false],
          })
          .exactOptional(),
        are_permissions_mapped: z
          .boolean()
          .meta({
            description: 'Whether permissions are mapped during the migration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box. When this object is omitted,\nthe job is created with `is_enabled` set to `false`.',
      })
      .exactOptional(),
    settings: z
      .object({
        bandwidth_limit_bytes_per_sec: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
            examples: [10485760],
          })
          .exactOptional(),
        are_deletions_mirrored: z
          .boolean()
          .meta({
            description: 'Whether deletions in the source system are mirrored in Box.',
            examples: [false],
          })
          .exactOptional(),
        are_file_versions_synced: z
          .boolean()
          .meta({
            description: 'Whether prior file versions are synced during the migration.',
            examples: [true],
          })
          .exactOptional(),
        max_file_versions: z
          .int32()
          .nullable()
          .meta({
            description: 'The maximum number of file versions to sync. `null` when unlimited.',
            examples: [10],
          })
          .exactOptional(),
        is_overwrite_enabled: z
          .boolean()
          .meta({
            description: 'Whether existing files in Box are overwritten.',
            examples: [false],
          })
          .exactOptional(),
        are_completed_mappings_skipped_on_rerun: z
          .boolean()
          .meta({
            description:
              'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            examples: [true],
          })
          .exactOptional(),
        is_content_scanning_enabled: z
          .boolean()
          .meta({
            description:
              'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            examples: [false],
          })
          .exactOptional(),
        include_shared_source_folders: z
          .boolean()
          .meta({
            description:
              'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            examples: [true],
          })
          .exactOptional(),
        include_shared_destination_folders: z
          .boolean()
          .meta({
            description:
              'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'The tunable settings that control how the shuttle job runs.' })
      .exactOptional(),
  })
  .meta({ description: 'The request body used to create a new shuttle job.' })

export type ShuttleJobCreateRequest = z.infer<typeof ShuttleJobCreateRequestSchema>

export const ShuttleJobsSchema = z
  .intersection(
    z.object({
      entries: z.array(ShuttleJobSchema).meta({ description: 'A list of shuttle jobs.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle jobs.' })

export type ShuttleJobs = z.infer<typeof ShuttleJobsSchema>

export const ShuttleJobScheduleTriggerByTimeSchema = z
  .object({
    type: z
      .literal('by_time')
      .meta({ description: 'The value will always be `by_time`.', examples: ['by_time'] }),
    start_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)
      .meta({
        description:
          'The local wall-clock time when the schedule should first start a\nrun, without an offset or `Z` suffix. Combined with `time_zone` to\ndetermine the instant, including DST.',
        examples: ['2026-03-16T09:00:00'],
      }),
    time_zone: z
      .string()
      .meta({
        description:
          'The IANA time zone that gives `start_at` its calendar meaning (for\nexample `America/Los_Angeles`). Recurrence and DST transitions are\nevaluated in this zone.',
        examples: ['America/Los_Angeles'],
      }),
    repeat: z
      .enum(['none', 'daily', 'weekly', 'weekdays', 'weekends'])
      .meta({
        description: 'How often the schedule repeats after `start_at`.',
        examples: ['daily'],
      }),
  })
  .meta({
    description:
      'A time-based trigger that starts the schedule at a wall-clock time and\noptionally repeats.',
  })

export type ShuttleJobScheduleTriggerByTime = z.infer<typeof ShuttleJobScheduleTriggerByTimeSchema>

export const ShuttleJobScheduleTriggerByJobSchema = z
  .object({
    type: z
      .literal('by_job')
      .meta({ description: 'The value will always be `by_job`.', examples: ['by_job'] }),
    triggered_by_job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job whose run starts this\nschedule.',
        examples: ['8d2ca68e810d9156194530c3'],
      }),
    last_run_condition: z
      .enum(['always', 'on_success', 'on_finish'])
      .meta({
        description:
          'When this schedule should start a run relative to the last run of\nthe triggering job.',
        examples: ['on_success'],
      }),
  })
  .meta({
    description:
      "A job-based trigger that starts this schedule after another shuttle\njob's run meets a condition.",
  })

export type ShuttleJobScheduleTriggerByJob = z.infer<typeof ShuttleJobScheduleTriggerByJobSchema>

export const ShuttleJobScheduleTriggerSchema = z
  .xor([ShuttleJobScheduleTriggerByTimeSchema, ShuttleJobScheduleTriggerByJobSchema])
  .meta({
    description:
      'When a shuttle job schedule should start a run. Exactly one trigger\nvariant is present, discriminated by `type`.',
  })

export type ShuttleJobScheduleTrigger = z.infer<typeof ShuttleJobScheduleTriggerSchema>

export const ShuttleJobScheduleSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shuttle job schedule.',
        examples: ['7c1ba68e810d9156194530b2'],
      }),
    type: z
      .literal('shuttle_job_schedule')
      .meta({
        description: 'The value will always be `shuttle_job_schedule`.',
        examples: ['shuttle_job_schedule'],
      }),
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this schedule belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    state: z
      .enum(['enabled', 'paused'])
      .meta({ description: 'Whether the schedule is active.', examples: ['enabled'] }),
    run_mode: z
      .enum(['transfer', 'simulation', 'analysis'])
      .meta({
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        examples: ['transfer'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional human-readable description of the schedule.',
        examples: ['Nightly finance share replay.'],
      })
      .exactOptional(),
    last_attempt_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the schedule last attempted to start a run. `null` when the\nschedule has never started a run.',
        examples: ['2026-03-16T09:00:12Z'],
      })
      .exactOptional(),
    trigger: ShuttleJobScheduleTriggerSchema,
  })
  .meta({
    description:
      "A schedule that starts runs of a shuttle job. A schedule is either\ntime-based or triggered by another job's run. Schedules cannot start a\nrun in `scan` mode.",
  })

export type ShuttleJobSchedule = z.infer<typeof ShuttleJobScheduleSchema>

export const ShuttleJobScheduleCreateRequestSchema = z
  .object({
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this schedule belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    run_mode: z
      .enum(['transfer', 'simulation', 'analysis'])
      .meta({
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        examples: ['transfer'],
      }),
    state: z
      .enum(['enabled', 'paused'])
      .default('enabled')
      .meta({
        description: 'Whether the schedule is active. When omitted, defaults to `enabled`.',
        examples: ['enabled'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional human-readable description of the schedule.',
        examples: ['Nightly finance share replay.'],
      })
      .exactOptional(),
    trigger: ShuttleJobScheduleTriggerSchema,
  })
  .meta({ description: 'The request body used to create a shuttle job schedule.' })

export type ShuttleJobScheduleCreateRequest = z.infer<typeof ShuttleJobScheduleCreateRequestSchema>

export const ShuttleJobSchedulesSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ShuttleJobScheduleSchema)
        .meta({ description: 'A list of shuttle job schedules.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle job schedules.' })

export type ShuttleJobSchedules = z.infer<typeof ShuttleJobSchedulesSchema>

export const ShuttleJobScheduleUpdateRequestSchema = z
  .looseObject({
    state: z
      .enum(['enabled', 'paused'])
      .meta({ description: 'Whether the schedule is active.', examples: ['paused'] })
      .exactOptional(),
    run_mode: z
      .enum(['transfer', 'simulation', 'analysis'])
      .meta({
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        examples: ['simulation'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'An optional human-readable description of the schedule.',
        examples: ['Nightly finance share replay.'],
      })
      .exactOptional(),
    trigger: ShuttleJobScheduleTriggerSchema.exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The request body used to update an existing shuttle job schedule. Only\nthe fields supplied in the request body are changed.',
  })

export type ShuttleJobScheduleUpdateRequest = z.infer<typeof ShuttleJobScheduleUpdateRequestSchema>

export const ShuttleJobStartRequestSchema = z
  .object({
    mode: z
      .enum(['transfer', 'simulation', 'scan', 'analysis'])
      .meta({
        description: 'The run mode. Defaults to simulation when omitted.',
        examples: ['simulation'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The request body used to start a shuttle job.' })

export type ShuttleJobStartRequest = z.infer<typeof ShuttleJobStartRequestSchema>

export const ShuttleJobUpdateRequestSchema = z
  .looseObject({
    name: z
      .string()
      .min(1)
      .meta({
        description: 'The human-readable name of the shuttle job.',
        examples: ['Q4 SharePoint to Box'],
      })
      .exactOptional(),
    comment: z
      .string()
      .nullable()
      .meta({
        description: 'An optional free-form comment describing the shuttle job.',
        examples: ['Migrating the finance department archives.'],
      })
      .exactOptional(),
    tags: z
      .array(
        z
          .string()
          .meta({ description: 'A single tag associated with the shuttle job.', examples: ['q4'] }),
      )
      .meta({
        description: 'A list of free-form tags associated with the shuttle job.',
        examples: [['q4', 'hr']],
      })
      .exactOptional(),
    account_mapping: z
      .object({
        is_enabled: z
          .boolean()
          .meta({
            description: 'Whether account mapping is enabled for the shuttle job.',
            examples: [true],
          })
          .exactOptional(),
        permission_conflict_strategy: z
          .xor([
            ShuttleJobPermissionConflictStrategySchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ])
          .meta({
            description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
            examples: ['preserve_structure_restrict_sharing'],
          })
          .exactOptional(),
        are_external_shares_mapped: z
          .boolean()
          .meta({
            description: 'Whether external shares are mapped during the migration.',
            examples: [false],
          })
          .exactOptional(),
        are_permissions_mapped: z
          .boolean()
          .meta({
            description: 'Whether permissions are mapped during the migration.',
            examples: [true],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
      })
      .exactOptional(),
    settings: z
      .object({
        bandwidth_limit_bytes_per_sec: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
            examples: [10485760],
          })
          .exactOptional(),
        are_deletions_mirrored: z
          .boolean()
          .meta({
            description: 'Whether deletions in the source system are mirrored in Box.',
            examples: [false],
          })
          .exactOptional(),
        are_file_versions_synced: z
          .boolean()
          .meta({
            description: 'Whether prior file versions are synced during the migration.',
            examples: [true],
          })
          .exactOptional(),
        max_file_versions: z
          .int32()
          .nullable()
          .meta({
            description: 'The maximum number of file versions to sync. `null` when unlimited.',
            examples: [10],
          })
          .exactOptional(),
        is_overwrite_enabled: z
          .boolean()
          .meta({
            description: 'Whether existing files in Box are overwritten.',
            examples: [false],
          })
          .exactOptional(),
        are_completed_mappings_skipped_on_rerun: z
          .boolean()
          .meta({
            description:
              'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            examples: [true],
          })
          .exactOptional(),
        is_content_scanning_enabled: z
          .boolean()
          .meta({
            description:
              'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            examples: [false],
          })
          .exactOptional(),
        include_shared_source_folders: z
          .boolean()
          .meta({
            description:
              'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            examples: [true],
          })
          .exactOptional(),
        include_shared_destination_folders: z
          .boolean()
          .meta({
            description:
              'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'The tunable settings that control how the shuttle job runs.' })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The request body used to update an existing shuttle job. Only the fields\nsupplied in the request body are changed.',
  })

export type ShuttleJobUpdateRequest = z.infer<typeof ShuttleJobUpdateRequestSchema>

export const ShuttleMappingErrorSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the mapping error.',
        examples: ['6a3ba7c02ea17bc9461eeacf'],
      }),
    type: z
      .literal('shuttle_mapping_error')
      .meta({
        description: 'The value will always be `shuttle_mapping_error`.',
        examples: ['shuttle_mapping_error'],
      }),
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this error belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    revision: z
      .int32()
      .min(0)
      .meta({ description: 'The mapping revision this error belongs to.', examples: [3] }),
    category: z
      .string()
      .meta({
        description:
          'The category of mapping work that produced the error. This is an open\nstring whose set of values can grow.',
        examples: ['path'],
      }),
    path: z
      .string()
      .meta({
        description: 'The path or subject that the mapping error refers to.',
        examples: ['/Shared Documents/Projects'],
      }),
    messages: z
      .array(z.string().meta({ examples: ['The source path could not be resolved.'] }))
      .min(1)
      .meta({
        description: 'Human-readable messages describing the mapping error.',
        examples: [['The source path could not be resolved.']],
      }),
  })
  .meta({
    description:
      'A problem encountered while preparing path, subject, or permission\nmappings for a shuttle job.',
  })

export type ShuttleMappingError = z.infer<typeof ShuttleMappingErrorSchema>

export const ShuttleMappingErrorsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ShuttleMappingErrorSchema)
        .meta({ description: 'A list of shuttle mapping errors.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle mapping errors.' })

export type ShuttleMappingErrors = z.infer<typeof ShuttleMappingErrorsSchema>

export const ShuttlePathEntryAccountScopeSchema = z
  .object({
    type: z
      .literal('account')
      .meta({ description: 'The value will always be `account`.', examples: ['account'] }),
    id: z
      .string()
      .nullable()
      .meta({
        description:
          'The platform-native identifier of the account that owns this entry.\n`null` when the system does not provide one. This is not the path\nentry `id`. Maps to `account.id` on an account-scoped path mapping\nlocation.',
        examples: ['123456'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description:
          'The email of the account that owns this entry. This is a\nsystem-native identifier and is not always an RFC 5322 address.\n`null` when unknown. Maps to `account.email` on an account-scoped\npath mapping location.',
        examples: ['user@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description:
          'The display name of the account that owns this entry. `null` when\nunknown. Maps to `account.name` on an account-scoped path mapping\nlocation.',
        examples: ['Jane Doe'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The mapping scope of a path entry that lives under a user or service\naccount. `type` is the discriminator. The remaining fields are the\naccount itself, flattened onto this object — they are not a nested\n`account` wrapper. `id` here is the account identifier, not the path\nentry `id`. Copy these fields onto `account` when creating an\naccount-scoped path mapping.',
  })

export type ShuttlePathEntryAccountScope = z.infer<typeof ShuttlePathEntryAccountScopeSchema>

export const ShuttlePathEntrySharedSpaceScopeSchema = z
  .object({
    type: z
      .literal('shared_space')
      .meta({
        description: 'The value will always be `shared_space`.',
        examples: ['shared_space'],
      }),
    space: z
      .string()
      .nullable()
      .meta({
        description:
          'The display name of the shared container this entry belongs to.\n`null` when the system has a single implicit container. Maps to\n`space` on a shared-space path mapping location.',
        examples: ['HR Team Site'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The mapping scope of a path entry that lives under a shared container\nsuch as a site, team drive, bucket, or file share. `type` is the\ndiscriminator. Copy `space` onto a shared-space path mapping location\nwhen creating a mapping from this row.',
  })

export type ShuttlePathEntrySharedSpaceScope = z.infer<
  typeof ShuttlePathEntrySharedSpaceScopeSchema
>

export const ShuttlePathEntryScopeSchema = z
  .xor([ShuttlePathEntryAccountScopeSchema, ShuttlePathEntrySharedSpaceScopeSchema])
  .meta({
    description:
      'Which mapping namespace this path entry belongs to. Discriminated by\n`type`: `account` flattens the owning account onto the object;\n`shared_space` carries the shared container name. File versus folder\nis not part of scope. Use `is_directory` on the path entry.',
  })

export type ShuttlePathEntryScope = z.infer<typeof ShuttlePathEntryScopeSchema>

export const ShuttlePathEntrySchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier of this browse row. This is not the account\nidentifier; when `scope.type` is `account`, the account identifier is\n`scope.id`.',
        examples: ['6a3ba7c02ea17bc9461eeacf'],
      }),
    type: z
      .literal('shuttle_path_entry')
      .meta({
        description: 'The value will always be `shuttle_path_entry`.',
        examples: ['shuttle_path_entry'],
      }),
    name: z
      .string()
      .meta({ description: 'The display name of the path entry.', examples: ['Projects'] }),
    path: z
      .string()
      .meta({
        description: 'The human-readable path of the entry.',
        examples: ['/Shared Documents/Projects'],
      }),
    path_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The system-native identifier of the path. `null` when the selected\nsystem does not provide one. Maps to `path_id` on a path mapping\nlocation.',
        examples: ['01ABCDEF23456789'],
      })
      .exactOptional(),
    parent_path: z
      .string()
      .nullable()
      .meta({
        description: 'The human-readable path of the parent entry, or `null` for a root\nentry.',
        examples: ['/Shared Documents'],
      })
      .exactOptional(),
    scope: z
      .intersection(
        ShuttlePathEntryScopeSchema,
        z
          .any()
          .meta({
            description:
              'The mapping namespace of this entry. Exactly one variant is\npresent, discriminated by `type`. An `account` scope is the\nowning account flattened onto the object. A `shared_space`\nscope carries the container name. Whether the entry is a file\nor a folder is indicated by `is_directory`, not by `scope`.',
          }),
      )
      .meta({ examples: [{ type: 'shared_space', space: 'HR Team Site' }] }),
    is_directory: z
      .boolean()
      .meta({
        description:
          'Whether the entry is a directory (`true`) or a single file\n(`false`). Maps to `is_directory` on a path mapping location.',
        examples: [true],
      }),
    can_map: z
      .boolean()
      .meta({
        description: 'Whether the entry can be selected in a path mapping.',
        examples: [true],
      }),
  })
  .meta({
    description:
      'A browsable entry on the source or target system used to build shuttle\npath mappings. Shared fields describe the node. `scope` is a\ndiscriminated object that identifies the mapping namespace so a path\nmapping can be created from this row without extra browse state.',
  })

export type ShuttlePathEntry = z.infer<typeof ShuttlePathEntrySchema>

export const ShuttlePathEntriesSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ShuttlePathEntrySchema)
        .meta({ description: 'A list of shuttle path entries.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle path entries.' })

export type ShuttlePathEntries = z.infer<typeof ShuttlePathEntriesSchema>

export const ShuttlePathMappingAccountSchema = z
  .object({
    id: z
      .string()
      .nullable()
      .meta({
        description:
          'The platform-native identifier of the account. `null` when the system\ndoes not provide one.',
        examples: ['123456'],
      })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({
        description: 'The email address of the account. `null` when unknown.',
        examples: ['admin@company.box.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'The display name of the account. `null` when unknown.',
        examples: ['Box Admin'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The account that owns an account-scoped path mapping location.' })

export type ShuttlePathMappingAccount = z.infer<typeof ShuttlePathMappingAccountSchema>

export const ShuttlePathMappingAccountLocationSchema = z
  .object({
    type: z
      .literal('account')
      .meta({ description: 'The value will always be `account`.', examples: ['account'] }),
    path: z
      .string()
      .meta({
        description: 'The human-readable path relative to the account root.',
        examples: ['/HR Migration'],
      }),
    path_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The stable identifier of the location. `null` when the system does not\nprovide one.',
        examples: ['1234567890'],
      })
      .exactOptional(),
    account: z
      .intersection(
        ShuttlePathMappingAccountSchema,
        z.any().meta({ description: 'The account that owns this location.' }),
      )
      .exactOptional(),
    is_directory: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the location is a directory. `null` when unknown.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'A path mapping location scoped to a user or service account.' })

export type ShuttlePathMappingAccountLocation = z.infer<
  typeof ShuttlePathMappingAccountLocationSchema
>

export const ShuttlePathMappingSharedSpaceLocationSchema = z
  .object({
    type: z
      .literal('shared_space')
      .meta({
        description: 'The value will always be `shared_space`.',
        examples: ['shared_space'],
      }),
    space: z
      .string()
      .nullable()
      .meta({
        description:
          'The display name of the shared container. `null` when the system has a\nsingle implicit container.',
        examples: ['HR Team Site'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'The human-readable path relative to the shared container.',
        examples: ['/Shared Documents'],
      }),
    path_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The stable identifier of the location. `null` when the system does not\nprovide one.',
        examples: ['sp-folder-001'],
      })
      .exactOptional(),
    is_directory: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the location is a directory. `null` when unknown.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A path mapping location scoped to a shared container such as a site, team\ndrive, bucket, or file share.',
  })

export type ShuttlePathMappingSharedSpaceLocation = z.infer<
  typeof ShuttlePathMappingSharedSpaceLocationSchema
>

export const ShuttlePathMappingLocationSchema = z
  .xor([ShuttlePathMappingAccountLocationSchema, ShuttlePathMappingSharedSpaceLocationSchema])
  .meta({ description: 'One side of a path mapping. The object shape is determined by `type`.' })

export type ShuttlePathMappingLocation = z.infer<typeof ShuttlePathMappingLocationSchema>

export const ShuttlePathMappingSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shuttle path mapping.',
        examples: ['6a3ba7a24ea17bc9461eeacd'],
      }),
    type: z
      .literal('shuttle_path_mapping')
      .meta({
        description: 'The value will always be `shuttle_path_mapping`.',
        examples: ['shuttle_path_mapping'],
      }),
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this mapping belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    is_path_skipped: z
      .boolean()
      .meta({
        description: 'Whether this source path is skipped during the migration.',
        examples: [false],
      }),
    source: z.intersection(
      ShuttlePathMappingLocationSchema,
      z.any().meta({ description: 'The source location being mapped.' }),
    ),
    target: z
      .xor([
        ShuttlePathMappingLocationSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The destination location. `null` when the source path is skipped or\nthe job has no destination, such as an analysis job.',
        examples: [
          {
            type: 'account',
            path: '/HR Migration',
            path_id: '1234567890',
            account: { id: '123456', email: 'admin@company.box.com', name: 'Box Admin' },
            is_directory: true,
          },
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A standard representation of a shuttle path mapping. A path mapping\nconnects a source location on the migrated system to a destination in Box,\nor marks the source path as skipped.',
  })

export type ShuttlePathMapping = z.infer<typeof ShuttlePathMappingSchema>

export const ShuttlePathMappingAccountInputSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The platform-native identifier of the account.', examples: ['123456'] })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email address of the account.',
        examples: ['admin@company.box.com'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The account that owns an account-scoped path mapping location. Provide at\nleast one of `id` or `email`.',
  })

export type ShuttlePathMappingAccountInput = z.infer<typeof ShuttlePathMappingAccountInputSchema>

export const ShuttlePathMappingAccountLocationInputSchema = z
  .object({
    type: z
      .literal('account')
      .meta({ description: 'The value will always be `account`.', examples: ['account'] }),
    path: z
      .string()
      .min(1)
      .meta({
        description: 'The human-readable path relative to the account root.',
        examples: ['/Shared Documents'],
      }),
    path_id: z
      .string()
      .meta({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['sp-folder-001'],
      })
      .exactOptional(),
    account: z.intersection(
      ShuttlePathMappingAccountInputSchema,
      z
        .any()
        .meta({
          description:
            'The account that owns this location. Provide at least one of `id`\nor `email`.',
        }),
    ),
    is_directory: z
      .boolean()
      .meta({
        description:
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An account-scoped source location supplied when creating or updating a path\nmapping.',
  })

export type ShuttlePathMappingAccountLocationInput = z.infer<
  typeof ShuttlePathMappingAccountLocationInputSchema
>

export const ShuttlePathMappingAccountLocationTargetInputSchema = z
  .object({
    type: z
      .literal('account')
      .meta({ description: 'The value will always be `account`.', examples: ['account'] }),
    path: z
      .string()
      .min(1)
      .meta({
        description: 'The human-readable path relative to the account root.',
        examples: ['/HR Migration'],
      }),
    path_id: z
      .string()
      .meta({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['1234567890'],
      })
      .exactOptional(),
    account: z.intersection(
      ShuttlePathMappingAccountInputSchema,
      z
        .any()
        .meta({
          description:
            'The account that owns this location. Provide at least one of `id`\nor `email`.',
        }),
    ),
  })
  .meta({
    description:
      'An account-scoped destination location supplied when creating or updating a\npath mapping.',
  })

export type ShuttlePathMappingAccountLocationTargetInput = z.infer<
  typeof ShuttlePathMappingAccountLocationTargetInputSchema
>

export const ShuttlePathMappingSharedSpaceLocationInputSchema = z
  .object({
    type: z
      .literal('shared_space')
      .meta({
        description: 'The value will always be `shared_space`.',
        examples: ['shared_space'],
      }),
    space: z
      .string()
      .meta({
        description:
          'The display name of the shared container. Required for systems with\nmultiple containers.',
        examples: ['HR Team Site'],
      })
      .exactOptional(),
    path: z
      .string()
      .min(1)
      .meta({
        description: 'The human-readable path relative to the shared container.',
        examples: ['/Shared Documents'],
      }),
    path_id: z
      .string()
      .meta({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['sp-folder-001'],
      })
      .exactOptional(),
    is_directory: z
      .boolean()
      .meta({
        description:
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A shared-container source location supplied when creating or updating a\npath mapping.',
  })

export type ShuttlePathMappingSharedSpaceLocationInput = z.infer<
  typeof ShuttlePathMappingSharedSpaceLocationInputSchema
>

export const ShuttlePathMappingLocationInputSchema = z
  .xor([
    ShuttlePathMappingAccountLocationInputSchema,
    ShuttlePathMappingSharedSpaceLocationInputSchema,
  ])
  .meta({
    description:
      'A source location supplied when creating or updating a path mapping. The\nobject shape is determined by `type`.',
  })

export type ShuttlePathMappingLocationInput = z.infer<typeof ShuttlePathMappingLocationInputSchema>

export const ShuttlePathMappingSharedSpaceLocationTargetInputSchema = z
  .object({
    type: z
      .literal('shared_space')
      .meta({
        description: 'The value will always be `shared_space`.',
        examples: ['shared_space'],
      }),
    space: z
      .string()
      .meta({
        description:
          'The display name of the shared container. Required for systems with\nmultiple containers.',
        examples: ['HR Team Site'],
      })
      .exactOptional(),
    path: z
      .string()
      .min(1)
      .meta({
        description: 'The human-readable path relative to the shared container.',
        examples: ['/HR Migration'],
      }),
    path_id: z
      .string()
      .meta({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['1234567890'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A shared-container destination location supplied when creating or updating\na path mapping.',
  })

export type ShuttlePathMappingSharedSpaceLocationTargetInput = z.infer<
  typeof ShuttlePathMappingSharedSpaceLocationTargetInputSchema
>

export const ShuttlePathMappingTargetLocationInputSchema = z
  .xor([
    ShuttlePathMappingAccountLocationTargetInputSchema,
    ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
  ])
  .meta({
    description:
      'A destination location supplied when creating or updating a path mapping.\nThe object shape is determined by `type`. Destination input does not\ninclude `is_directory`; that flag is taken from the source.',
  })

export type ShuttlePathMappingTargetLocationInput = z.infer<
  typeof ShuttlePathMappingTargetLocationInputSchema
>

export const ShuttlePathMappingCreateRequestSchema = z
  .object({
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this mapping belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    is_path_skipped: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this source path should be skipped during the migration.\nDefaults to `false`.',
        examples: [false],
      })
      .exactOptional(),
    source: z.intersection(
      ShuttlePathMappingLocationInputSchema,
      z.any().meta({ description: 'The source location to migrate from.' }),
    ),
    target: z
      .xor([
        ShuttlePathMappingTargetLocationInputSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The destination location to migrate to. Omit or set to `null` when the\nsource path is skipped.',
        examples: [
          { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'The request body used to create a new shuttle path mapping.' })

export type ShuttlePathMappingCreateRequest = z.infer<typeof ShuttlePathMappingCreateRequestSchema>

export const ShuttlePathMappingImportCreateRequestSchema = z
  .object({
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job whose path mappings are\nreplaced.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    file_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
        examples: ['12345678901'],
      }),
  })
  .meta({
    description:
      "The request body used to import a shuttle job's path mappings from a\nspreadsheet already stored in Box.",
  })

export type ShuttlePathMappingImportCreateRequest = z.infer<
  typeof ShuttlePathMappingImportCreateRequestSchema
>

export const ShuttlePathMappingsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ShuttlePathMappingSchema)
        .meta({ description: 'A list of shuttle path mappings.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle path mappings.' })

export type ShuttlePathMappings = z.infer<typeof ShuttlePathMappingsSchema>

export const ShuttlePathMappingUpdateRequestSchema = z
  .looseObject({
    is_path_skipped: z
      .boolean()
      .meta({
        description: 'Whether this source path should be skipped during the migration.',
        examples: [true],
      })
      .exactOptional(),
    source: z
      .intersection(
        ShuttlePathMappingLocationInputSchema,
        z.any().meta({ description: 'The source location to migrate from.' }),
      )
      .exactOptional(),
    target: z
      .xor([
        ShuttlePathMappingTargetLocationInputSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
        examples: [
          { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
        ],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The request body used to update an existing shuttle path mapping. Only the\nfields supplied in the request body are changed. `job_id`, `id`, and `type`\nare immutable.',
  })

export type ShuttlePathMappingUpdateRequest = z.infer<typeof ShuttlePathMappingUpdateRequestSchema>

export const ShuttleReportOutputSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the generated Box file or folder.',
        examples: ['12345678'],
      }),
    type: z
      .enum(['file', 'folder'])
      .meta({
        description: 'The Box object type of the generated file or folder.',
        examples: ['file'],
      }),
  })
  .meta({ description: 'A reference to the generated Box file or folder.' })

export type ShuttleReportOutput = z.infer<typeof ShuttleReportOutputSchema>

export const ShuttleReportSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shuttle report.',
        examples: ['6a3ba8d14f2c91e8370b4d12'],
      }),
    type: z
      .literal('shuttle_report')
      .meta({
        description: 'The value will always be `shuttle_report`.',
        examples: ['shuttle_report'],
      }),
    run_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle run this report was generated\nfor.',
        examples: ['6a3ba68e810d9156194530a1:42'],
      }),
    status: z
      .string()
      .meta({
        description:
          'The generation status of the report. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`pending`, `processing`, `complete`, `failed`, `canceled`, and\n`unknown`. Keep polling `pending` and `processing`. Stop on\n`complete`, `failed`, `canceled`, and `unknown`. Treat any value that\nis not recognized the same as `unknown`: do not fail parsing, and do\nnot keep polling.',
        examples: ['complete'],
      }),
    format: z
      .enum(['xlsx', 'csv'])
      .meta({ description: 'The output file format of the report.', examples: ['xlsx'] }),
    sections: z
      .array(
        z
          .string()
          .meta({ description: 'A section included in the report.', examples: ['event_log'] }),
      )
      .min(1)
      .meta({
        description:
          'The sections included in the report. Echoes the sections requested on\ncreate. This is an open list whose set of values is expected to grow;\nthe currently documented values include `files_and_folders`,\n`event_log`, `transfer_overview`, `source_users`, `target_users`,\n`source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`. Omitted on\nolder reports that have no stored section list. New reports always\ninclude this field.',
        examples: [['event_log', 'transfer_overview']],
      })
      .exactOptional(),
    users_scope: z
      .enum(['migrated', 'all'])
      .meta({
        description: 'Which users are included in user-related report sections.',
        examples: ['migrated'],
      })
      .exactOptional(),
    output: z
      .xor([
        ShuttleReportOutputSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The generated Box file or folder. Always present; `null` until\n`status` is `complete`.',
        examples: [{ id: '12345678', type: 'file' }],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When report generation was requested.',
        examples: ['2026-03-15T06:35:00Z'],
      })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When report generation finished. Always present; `null` while\ngeneration is still in progress.',
        examples: ['2026-03-15T06:36:12Z'],
      }),
  })
  .meta({
    description:
      'A report generated asynchronously for a shuttle job run. Keep polling\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. The generated Box file\nor folder is `null` until generation finishes.',
  })

export type ShuttleReport = z.infer<typeof ShuttleReportSchema>

export const ShuttleReportCreateRequestSchema = z
  .object({
    run_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle run to generate a report for.',
        examples: ['6a3ba68e810d9156194530a1:42'],
      }),
    format: z
      .enum(['xlsx', 'csv'])
      .meta({ description: 'The output file format of the report.', examples: ['xlsx'] }),
    sections: z
      .array(
        z
          .string()
          .meta({ description: 'A section to include in the report.', examples: ['event_log'] }),
      )
      .min(1)
      .meta({
        description:
          "The sections to include in the report. Must be a non-empty subset of\nthe run's `available_report_sections`. This is an open list whose set\nof values is expected to grow; the currently documented values include\n`files_and_folders`, `event_log`, `transfer_overview`, `source_users`,\n`target_users`, `source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`.",
        examples: [['event_log', 'transfer_overview']],
      }),
    users_scope: z
      .enum(['migrated', 'all'])
      .default('migrated')
      .meta({
        description:
          'Which users to include in user-related report sections. Defaults to\n`migrated` when omitted.',
        examples: ['migrated'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The request body used to generate a report for a shuttle run. Generation\nis asynchronous: the created report is returned immediately in `pending`\nor `processing` status. Poll `GET /shuttle_reports/{shuttle_report_id}`\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. Repeating this request\nwith the same parameters reuses the existing report instead of creating\na duplicate.',
  })

export type ShuttleReportCreateRequest = z.infer<typeof ShuttleReportCreateRequestSchema>

export const ShuttleReportsSchema = z
  .intersection(
    z.object({
      entries: z.array(ShuttleReportSchema).meta({ description: 'A list of shuttle reports.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle reports.' })

export type ShuttleReports = z.infer<typeof ShuttleReportsSchema>

export const ShuttleRunSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the shuttle run, in the form\n`{job_id}:{run_number}`.',
        examples: ['6a3ba68e810d9156194530a1:42'],
      }),
    type: z
      .literal('shuttle_run')
      .meta({ description: 'The value will always be `shuttle_run`.', examples: ['shuttle_run'] }),
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this run belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    run_mode: z
      .string()
      .meta({
        description:
          'The mode the run was started in. This is an open string whose set of\nvalues is expected to grow; the currently documented values include\n`transfer`, `simulation`, `analysis`, `scan`, and `unknown`. Clients\nshould treat any value they do not recognize as `unknown`.',
        examples: ['transfer'],
      }),
    state: z
      .string()
      .meta({
        description:
          'The current state of the shuttle run. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`running`, `stopping`, `completed`, `completed_with_errors`, `stopped`,\n`failed`, `timed_out`, and `unknown`. Clients should treat any value\nthey do not recognize as `unknown`.',
        examples: ['completed'],
      }),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the run started.', examples: ['2026-03-15T02:00:00Z'] })
      .exactOptional(),
    ended_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the run ended. `null` while the run is still in progress.',
        examples: ['2026-03-15T06:30:00Z'],
      })
      .exactOptional(),
    duration_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .meta({
        description:
          'Total duration of the run in seconds. `null` while the run is still in\nprogress.',
        examples: [16200],
      })
      .exactOptional(),
    stats: z
      .object({
        bytes_sent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Bytes transferred during the run.', examples: [1073741824] })
          .exactOptional(),
        files_sent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Files transferred during the run.', examples: [4200] })
          .exactOptional(),
        folders_created: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Folders created on the destination during the run.',
            examples: [350],
          })
          .exactOptional(),
        is_estimated: z
          .boolean()
          .meta({
            description: 'Whether these figures are estimates rather than final counts.',
            examples: [false],
          })
          .exactOptional(),
      })
      .meta({ description: 'Transfer statistics collected during the run.' })
      .exactOptional(),
    created_by: z
      .xor([
        UserBaseSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The user who started the run. `null` for schedule- or system-initiated\nruns.',
        examples: [{ id: '11446498', type: 'user' }],
      })
      .exactOptional(),
    available_report_sections: z
      .array(
        z
          .string()
          .meta({
            description: 'A report section available for this run.',
            examples: ['event_log'],
          }),
      )
      .meta({
        description:
          'Report sections that can be requested for this run. This is an open\nlist whose set of values is expected to grow; the currently documented\nvalues include `files_and_folders`, `event_log`, `transfer_overview`,\n`source_users`, `target_users`, `source_collaborators`,\n`target_collaborators`, `source_collaborations`, and\n`target_collaborations`.',
        examples: [['event_log', 'files_and_folders']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A historical instance of a shuttle job run. A run is created each time\na job is started. Run IDs have the form `{job_id}:{run_number}`.',
  })

export type ShuttleRun = z.infer<typeof ShuttleRunSchema>

export const ShuttleRunsSchema = z
  .intersection(
    z.object({
      entries: z.array(ShuttleRunSchema).meta({ description: 'A list of shuttle runs.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle runs.' })

export type ShuttleRuns = z.infer<typeof ShuttleRunsSchema>

export const ShuttleSubjectMappingSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shuttle subject mapping.',
        examples: ['6a3ba7b12ea17bc9461eeace'],
      }),
    type: z
      .literal('shuttle_subject_mapping')
      .meta({
        description: 'The value will always be `shuttle_subject_mapping`.',
        examples: ['shuttle_subject_mapping'],
      }),
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this mapping belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    discovered_subject_id: z
      .string()
      .nullable()
      .meta({
        description:
          'The unique identifier of the discovered subject this mapping applies to.\n`null` for legacy mappings created before this field was tracked.',
        examples: ['6a3ba7c02ea17bc9461eeacf'],
      })
      .exactOptional(),
    revision: z
      .int32()
      .nullable()
      .meta({
        description:
          'The discovery-requirements revision this mapping was resolved against.\n`null` for legacy mappings.',
        examples: [3],
      })
      .exactOptional(),
    is_subject_skipped: z
      .boolean()
      .meta({
        description: 'Whether this subject is skipped during the migration.',
        examples: [false],
      }),
    source: z.intersection(
      ShuttleSubjectSchema,
      z.any().meta({ description: 'The source subject being mapped.' }),
    ),
    target: z
      .xor([
        ShuttleTargetSubjectSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The Box target subject. `null` when the subject is skipped or not yet\nassigned.',
        examples: [
          { type: 'user', id: '12345678', email: 'jane.doe@company.box.com', name: 'Jane Doe' },
        ],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A standard representation of a shuttle subject mapping. A subject mapping\nconnects a discovered source subject to a Box user or group, or marks the\nsubject as skipped.',
  })

export type ShuttleSubjectMapping = z.infer<typeof ShuttleSubjectMappingSchema>

export const ShuttleTargetSubjectInputSchema = z
  .object({
    type: z
      .enum(['user', 'group'])
      .meta({ description: 'Whether the Box target is a user or a group.', examples: ['user'] }),
    id: z
      .string()
      .meta({ description: 'The identifier of the target Box subject.', examples: ['12345678'] }),
  })
  .meta({ description: 'A Box user or group to map a source subject to.' })

export type ShuttleTargetSubjectInput = z.infer<typeof ShuttleTargetSubjectInputSchema>

export const ShuttleSubjectMappingCreateRequestSchema = z
  .object({
    job_id: z
      .string()
      .meta({
        description: 'The unique identifier of the shuttle job this mapping belongs to.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    discovered_subject_id: z
      .string()
      .meta({
        description: 'The unique identifier of the discovered subject to map.',
        examples: ['6a3ba7c02ea17bc9461eeacf'],
      }),
    revision: z
      .int32()
      .meta({
        description:
          'The discovery-requirements revision to resolve against. Omit to use the\nlatest revision.',
        examples: [3],
      })
      .exactOptional(),
    is_subject_skipped: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this subject should be skipped during the migration. Defaults\nto `false`.',
        examples: [false],
      })
      .exactOptional(),
    target: z
      .xor([
        ShuttleTargetSubjectInputSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The Box target to map to. Omit or set to `null` when the subject is\nskipped.',
        examples: [{ type: 'user', id: '12345678' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'The request body used to create a new shuttle subject mapping.' })

export type ShuttleSubjectMappingCreateRequest = z.infer<
  typeof ShuttleSubjectMappingCreateRequestSchema
>

export const ShuttleSubjectMappingImportCreateRequestSchema = z
  .object({
    job_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the shuttle job whose subject mappings are\nreplaced.',
        examples: ['6a3ba68e810d9156194530a1'],
      }),
    file_id: z
      .string()
      .meta({
        description:
          'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
        examples: ['12345678901'],
      }),
  })
  .meta({
    description:
      "The request body used to import a shuttle job's subject mappings from a\nspreadsheet already stored in Box.",
  })

export type ShuttleSubjectMappingImportCreateRequest = z.infer<
  typeof ShuttleSubjectMappingImportCreateRequestSchema
>

export const ShuttleSubjectMappingsSchema = z
  .intersection(
    z.object({
      entries: z
        .array(ShuttleSubjectMappingSchema)
        .meta({ description: 'A list of shuttle subject mappings.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle subject mappings.' })

export type ShuttleSubjectMappings = z.infer<typeof ShuttleSubjectMappingsSchema>

export const ShuttleSubjectMappingUpdateRequestSchema = z
  .looseObject({
    is_subject_skipped: z
      .boolean()
      .meta({
        description: 'Whether this subject should be skipped during the migration.',
        examples: [true],
      })
      .exactOptional(),
    target: z
      .xor([
        ShuttleTargetSubjectInputSchema,
        z
          .strictObject({})
          .nullable()
          .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
      ])
      .meta({
        description:
          'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
        examples: [{ type: 'user', id: '12345678' }],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The request body used to update an existing shuttle subject mapping. Only\nthe fields supplied in the request body are changed. `job_id`, `id`,\n`type`, `source`, `discovered_subject_id`, and `revision` are immutable.',
  })

export type ShuttleSubjectMappingUpdateRequest = z.infer<
  typeof ShuttleSubjectMappingUpdateRequestSchema
>

export const ShuttleSystemSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the shuttle system.',
        examples: ['6a315c0754833bfc5df067bf'],
      }),
    type: z
      .literal('shuttle_system')
      .meta({
        description: 'The value will always be `shuttle_system`.',
        examples: ['shuttle_system'],
      }),
    name: z
      .string()
      .meta({ description: 'The display name of the shuttle system.', examples: ['BoxProd'] }),
    system_type: z
      .string()
      .meta({
        description:
          'Identifies the kind of source or destination this system represents, for\nexample `box`, `windows`, `sharepoint`, or `amazon_s3`. New system types\nare added over time, so clients must tolerate values they do not\nrecognize rather than treating this as a fixed set.',
        examples: ['box'],
      }),
    label: z
      .string()
      .meta({
        description: 'A server-computed display label for the system.',
        examples: ['Box (Production)'],
      })
      .exactOptional(),
    state: z
      .enum(['connected', 'disconnected', 'unknown'])
      .meta({
        description: 'The current connection state of the shuttle system.',
        examples: ['connected'],
      }),
  })
  .meta({
    description:
      'A standard representation of a shuttle system. A shuttle system describes a\nsource or destination that Shuttle can migrate content to or from, along\nwith its current connection state.',
  })

export type ShuttleSystem = z.infer<typeof ShuttleSystemSchema>

export const ShuttleSystemCreateRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .meta({
        description: 'The display name for the new shuttle system.',
        examples: ['NYC File Server'],
      }),
    system_type: z
      .literal('windows')
      .meta({
        description:
          'The public system type identifier for the new shuttle system. Only\n`windows` is currently supported through the public API.',
        examples: ['windows'],
      }),
  })
  .meta({
    description:
      'The request body for creating a shuttle system. Only Windows agent systems\ncan be created through the public API, so `system_type` must be `windows`.',
  })

export type ShuttleSystemCreateRequest = z.infer<typeof ShuttleSystemCreateRequestSchema>

export const ShuttleSystemsSchema = z
  .intersection(
    z.object({
      entries: z.array(ShuttleSystemSchema).meta({ description: 'A list of shuttle systems.' }),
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
  )
  .meta({ description: 'A paginated list of shuttle systems.' })

export type ShuttleSystems = z.infer<typeof ShuttleSystemsSchema>

export const ShuttleSystemUpdateRequestSchema = z
  .looseObject({
    name: z
      .string()
      .min(1)
      .meta({
        description: 'The updated display name for the shuttle system.',
        examples: ['NYC File Server (Primary)'],
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({
    description:
      'The request body for updating a shuttle system. Only the fields supplied are\nchanged.',
  })

export type ShuttleSystemUpdateRequest = z.infer<typeof ShuttleSystemUpdateRequestSchema>

export const BoxVersionHeaderParamsSchema = z.literal('2026.0')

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

export const getAutomateWorkflowsHandler = defineHandler({
  query: z.object({
    folder_id: z.string(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    marker: z.string().exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: AutomateWorkflowsSchema,
})

export const postAutomateWorkflowsWorkflowIdStartHandler = defineHandler({
  param: z.object({ workflow_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: AutomateWorkflowStartRequestSchema,
})

export const postNotesConvertHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: NotesConvertRequestBodySchema,
  response: NotesConvertResponseSchema,
})

export const getDocumentSplitsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: DocumentSplitsSchema,
})

export const postDocumentSplitsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: DocumentSplitCreateRequestSchema,
  response: DocumentSplitCreateResponseSchema,
})

export const getDocumentSplitsDocumentSplitIdHandler = defineHandler({
  param: z.object({ document_split_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: DocumentSplitSchema,
})

export const postQueryHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: QueryRequestBodySchema,
  response: QueryResultsSchema,
})

export const postQueryInsightsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: QueryInsightsRequestBodySchema,
  response: QueryInsightsSchema,
})

export const getShuttleSystemsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleSystemsSchema,
})

export const postShuttleSystemsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleSystemCreateRequestSchema,
  response: ShuttleSystemSchema,
})

export const getShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: z.object({ shuttle_system_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleSystemSchema,
})

export const putShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: z.object({ shuttle_system_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleSystemUpdateRequestSchema,
  response: ShuttleSystemSchema,
})

export const deleteShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: z.object({ shuttle_system_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const postShuttleSystemsShuttleSystemIdIssueRegistrationTokenHandler = defineHandler({
  param: z.object({ shuttle_system_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleAgentCredentialsSchema,
})

export const getShuttleJobsHandler = defineHandler({
  query: z.object({
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleJobsSchema,
})

export const postShuttleJobsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleJobCreateRequestSchema,
  response: ShuttleJobSchema,
})

export const getShuttleJobsShuttleJobIdHandler = defineHandler({
  param: z.object({ shuttle_job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleJobSchema,
})

export const putShuttleJobsShuttleJobIdHandler = defineHandler({
  param: z.object({ shuttle_job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleJobUpdateRequestSchema,
  response: ShuttleJobSchema,
})

export const deleteShuttleJobsShuttleJobIdHandler = defineHandler({
  param: z.object({ shuttle_job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const postShuttleJobsShuttleJobIdStartHandler = defineHandler({
  param: z.object({ shuttle_job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleJobStartRequestSchema,
})

export const postShuttleJobsShuttleJobIdStopHandler = defineHandler({
  param: z.object({ shuttle_job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const postShuttleJobsShuttleJobIdPrepareMigrationHandler = defineHandler({
  param: z.object({ shuttle_job_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const getShuttleRunsHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleRunsSchema,
})

export const getShuttleRunsShuttleRunIdHandler = defineHandler({
  param: z.object({ shuttle_run_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleRunSchema,
})

export const getShuttleJobSchedulesHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleJobSchedulesSchema,
})

export const postShuttleJobSchedulesHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleJobScheduleCreateRequestSchema,
  response: ShuttleJobScheduleSchema,
})

export const getShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: z.object({ shuttle_job_schedule_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleJobScheduleSchema,
})

export const putShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: z.object({ shuttle_job_schedule_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleJobScheduleUpdateRequestSchema,
  response: ShuttleJobScheduleSchema,
})

export const deleteShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: z.object({ shuttle_job_schedule_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const getShuttlePathMappingsHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttlePathMappingsSchema,
})

export const postShuttlePathMappingsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttlePathMappingCreateRequestSchema,
  response: ShuttlePathMappingSchema,
})

export const getShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: z.object({ shuttle_path_mapping_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttlePathMappingSchema,
})

export const putShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: z.object({ shuttle_path_mapping_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttlePathMappingUpdateRequestSchema,
  response: ShuttlePathMappingSchema,
})

export const deleteShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: z.object({ shuttle_path_mapping_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const postShuttlePathMappingImportsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttlePathMappingImportCreateRequestSchema,
})

export const postShuttleSubjectMappingImportsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleSubjectMappingImportCreateRequestSchema,
})

export const getShuttleSubjectMappingsHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleSubjectMappingsSchema,
})

export const postShuttleSubjectMappingsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleSubjectMappingCreateRequestSchema,
  response: ShuttleSubjectMappingSchema,
})

export const getShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: z.object({ shuttle_subject_mapping_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleSubjectMappingSchema,
})

export const putShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: z.object({ shuttle_subject_mapping_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleSubjectMappingUpdateRequestSchema,
  response: ShuttleSubjectMappingSchema,
})

export const deleteShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: z.object({ shuttle_subject_mapping_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})

export const getShuttleDiscoveredSubjectsHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleDiscoveredSubjectsSchema,
})

export const getShuttlePathEntriesHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    side: z.enum(['source', 'target']),
    path: z.string().min(1).exactOptional(),
    path_id: z.string().exactOptional(),
    account_email: z.string().exactOptional(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttlePathEntriesSchema,
})

export const getShuttleMappingErrorsHandler = defineHandler({
  query: z.object({
    job_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleMappingErrorsSchema,
})

export const getShuttleReportsHandler = defineHandler({
  query: z.object({
    run_id: z.string(),
    marker: z.string().exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleReportsSchema,
})

export const postShuttleReportsHandler = defineHandler({
  header: z.object({ 'box-version': z.literal('2026.0') }),
  json: ShuttleReportCreateRequestSchema,
  response: ShuttleReportSchema,
})

export const getShuttleReportsShuttleReportIdHandler = defineHandler({
  param: z.object({ shuttle_report_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: ShuttleReportSchema,
})

export const getAiSessionsHandler = defineHandler({
  query: z.object({
    source: z.literal('api'),
    marker: z.string().exactOptional(),
    sort: z.enum(['created_at', 'updated_at', 'name']).default('updated_at').exactOptional(),
    direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1),
      )
      .default(100)
      .exactOptional(),
    client_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
  response: AiSessionsSchema,
})

export const deleteAiSessionsAiSessionIdHandler = defineHandler({
  param: z.object({ ai_session_id: z.string() }),
  header: z.object({ 'box-version': z.literal('2026.0') }),
})
