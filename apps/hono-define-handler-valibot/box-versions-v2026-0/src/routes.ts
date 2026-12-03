import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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

export const AiSessionSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('ai_session'),
      v.description('The value is always `ai_session`.'),
      v.metadata({ examples: ['ai_session'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the AI session. This is also the A2A\n`contextId` for the conversation. Treat the value as opaque.',
      ),
      v.metadata({ examples: ['23489723'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The display name of the AI session. Sessions created through the A2A API\nare named automatically. The value is `null` only when no name was\nrecorded.',
      ),
      v.metadata({ examples: ['a2a-126bda90-ae78-4c81-b55f-c7ed9b678a8f'] }),
    ),
    source: v.pipe(
      v.literal('api'),
      v.description(
        'The origin of the AI session. Currently always `api`. New values\nmay be added, so clients must tolerate values they do not recognize.',
      ),
      v.metadata({ examples: ['api'] }),
    ),
    client_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The OAuth client ID of the application that created the AI session, as\nshown in the Developer Console. The value is `null` if the application is\nnot known.',
      ),
      v.metadata({ examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'] }),
    ),
    created_by: v.intersect([
      UserBaseSchema,
      v.pipe(v.any(), v.description('The user who created the AI session.')),
    ]),
    updated_by: v.intersect([
      UserBaseSchema,
      v.pipe(v.any(), v.description('The user whose action last updated the AI session.')),
    ]),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the AI session was created.'),
      v.metadata({ examples: ['2026-09-01T10:30:00Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the AI session was last updated. It advances on\neach turn of session activity, so it also serves as the most recently\nused ordering.',
      ),
      v.metadata({ examples: ['2026-09-18T14:22:00Z'] }),
    ),
  }),
  v.description(
    'A standard representation of an AI session. An AI session holds the\nconversation state for a series of interactions with a Box AI agent. Its `id`\nis the A2A context identifier for that conversation.',
  ),
)

export type AiSession = v.InferOutput<typeof AiSessionSchema>

export const AiSessionsSchema = v.pipe(
  v.intersect([
    v.pipe(
      v.looseObject({
        entries: v.pipe(
          v.array(AiSessionSchema),
          v.description('A list of AI sessions. The list is empty when there are no results.'),
        ),
      }),
      v.check((input) => ['limit', 'next_marker'].every((key) => key in input)),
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
  v.description('A paginated list of AI sessions.'),
)

export type AiSessions = v.InferOutput<typeof AiSessionsSchema>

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

export const AutomateWorkflowReferenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The identifier for the Automate workflow instance.'),
      v.metadata({ examples: ['545'] }),
    ),
    type: v.pipe(
      v.literal('workflow'),
      v.description('The object type.'),
      v.metadata({ examples: ['workflow'] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The display name for the Automate workflow.'),
        v.metadata({ examples: ['Contract approval workflow'] }),
      ),
    ),
  }),
  v.description('A reference to an Automate workflow.'),
)

export type AutomateWorkflowReference = v.InferOutput<typeof AutomateWorkflowReferenceSchema>

export const AutomateWorkflowActionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The identifier for the Automate action.'),
      v.metadata({ examples: ['981'] }),
    ),
    type: v.pipe(
      v.literal('workflow_action'),
      v.description('The object type for this workflow action wrapper.'),
      v.metadata({ examples: ['workflow_action'] }),
    ),
    action_type: v.pipe(
      v.literal('run_workflow'),
      v.description('The type that defines the behavior of this action.'),
      v.metadata({ examples: ['run_workflow'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable description of the workflow action.'),
        v.metadata({ examples: ['Runs workflow execution for selected files'] }),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the action was created.'),
        v.metadata({ examples: ['2026-04-01T10:00:00.000Z'] }),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the action was last updated.'),
        v.metadata({ examples: ['2026-04-02T11:00:00.000Z'] }),
      ),
    ),
    created_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user that created the action.')),
      ]),
    ),
    updated_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user that last updated the action.')),
      ]),
    ),
    workflow: AutomateWorkflowReferenceSchema,
  }),
  v.description('An Automate action that can start a workflow.'),
)

export type AutomateWorkflowAction = v.InferOutput<typeof AutomateWorkflowActionSchema>

export const AutomateWorkflowsSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(AutomateWorkflowActionSchema),
          v.description('Workflow actions available for manual start.'),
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
  v.description('A list of Automate workflow actions.'),
)

export type AutomateWorkflows = v.InferOutput<typeof AutomateWorkflowsSchema>

export const AutomateWorkflowStartRequestSchema = v.pipe(
  v.object({
    workflow_action_id: v.pipe(
      v.string(),
      v.description('The callable action ID used to trigger the selected workflow.'),
      v.metadata({ examples: ['981'] }),
    ),
    file_ids: v.pipe(
      v.pipe(v.array(v.pipe(v.string(), v.metadata({ examples: ['123'] }))), v.minLength(1)),
      v.description('The files to process with the selected workflow.'),
      v.metadata({ examples: [['123']] }),
    ),
  }),
  v.description('Request body to start an Automate workflow.'),
)

export type AutomateWorkflowStartRequest = v.InferOutput<typeof AutomateWorkflowStartRequestSchema>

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

export const DocumentFailuresSchema = v.pipe(
  v.object({
    errors: v.pipe(
      v.array(v.string()),
      v.description('A list of errors that occurred during the document job.'),
      v.metadata({ examples: [['The source file could not be processed.']] }),
    ),
    warnings: v.pipe(
      v.array(v.string()),
      v.description('A list of warnings that occurred during the document job.'),
      v.metadata({ examples: [['Some pages were skipped because they were blank.']] }),
    ),
  }),
  v.description('Errors and warnings that occurred during a document job.'),
)

export type DocumentFailures = v.InferOutput<typeof DocumentFailuresSchema>

export const FileReferenceSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('file'),
      v.description('The value will always be `file`.'),
      v.metadata({ examples: ['file'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('ID of the file.'),
      v.metadata({ examples: ['42037322'] }),
    ),
  }),
  v.description('File reference.'),
)

export type FileReference = v.InferOutput<typeof FileReferenceSchema>

export const DocumentSplitPageRangeSchema = v.pipe(
  v.strictObject({
    start: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The first page (inclusive) included in this slice.'),
      v.metadata({ examples: [1] }),
    ),
    end: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The last page (inclusive) included in this slice.'),
      v.metadata({ examples: [10] }),
    ),
  }),
  v.description('An inclusive page range used to define one slice of a manual Document Split job.'),
)

export type DocumentSplitPageRange = v.InferOutput<typeof DocumentSplitPageRangeSchema>

export const DocumentSplitCreateRequestManualSchema = v.pipe(
  v.object({
    split_type: v.pipe(
      v.literal('manual'),
      v.description('Discriminator. Must be `manual` for this variant.'),
      v.metadata({ examples: ['manual'] }),
    ),
    version: v.optional(
      v.pipe(
        v.literal('v_1'),
        v.description(
          'The version of the manual split input format. Omitted or `v_1` is the\nlegacy `split_definition` format. Existing clients may omit this field.',
        ),
        v.metadata({ examples: ['v_1'] }),
      ),
    ),
    split_definition: v.pipe(
      v.pipe(v.array(DocumentSplitPageRangeSchema), v.minLength(1)),
      v.description(
        'Page ranges that define the split. Each entry produces one output file\ncontaining the inclusive page range `[start, end]`.',
      ),
      v.metadata({
        examples: [
          [
            { start: 1, end: 5 },
            { start: 6, end: 14 },
          ],
        ],
      }),
    ),
  }),
  v.description(
    'Validation rules for creating a Document Split job using caller-supplied page\nranges.',
  ),
  v.check((input) => !v.safeParse(v.union([v.any(), v.any()]), input).success),
)

export type DocumentSplitCreateRequestManual = v.InferOutput<
  typeof DocumentSplitCreateRequestManualSchema
>

export const DocumentSplitPageSelectionSinglePageSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('single_page'),
      v.description('Discriminator. Must be `single_page` for this variant.'),
      v.metadata({ examples: ['single_page'] }),
    ),
    page: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('A single page number to include.'),
      v.metadata({ examples: [4] }),
    ),
  }),
  v.description('A page selection segment that includes a single page from the source\ndocument.'),
)

export type DocumentSplitPageSelectionSinglePage = v.InferOutput<
  typeof DocumentSplitPageSelectionSinglePageSchema
>

export const DocumentSplitPageSelectionPageRangeSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('page_range'),
      v.description('Discriminator. Must be `page_range` for this variant.'),
      v.metadata({ examples: ['page_range'] }),
    ),
    start: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The first page (inclusive) included in this segment.'),
      v.metadata({ examples: [6] }),
    ),
    end: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      v.description('The last page (inclusive) included in this segment.'),
      v.metadata({ examples: [8] }),
    ),
  }),
  v.description(
    'A page selection segment that includes an inclusive page range from the\nsource document.',
  ),
)

export type DocumentSplitPageSelectionPageRange = v.InferOutput<
  typeof DocumentSplitPageSelectionPageRangeSchema
>

export const DocumentSplitPageSelectionSegmentSchema = v.pipe(
  v.union([DocumentSplitPageSelectionSinglePageSchema, DocumentSplitPageSelectionPageRangeSchema]),
  v.description(
    'A single page segment within a page selection item. The `type` field\nidentifies whether the segment is a single page or an inclusive page range.',
  ),
)

export type DocumentSplitPageSelectionSegment = v.InferOutput<
  typeof DocumentSplitPageSelectionSegmentSchema
>

export const DocumentSplitPageSelectionItemSchema = v.pipe(
  v.object({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Optional name for the output file (without extension). When omitted the\nsystem generates a sequential name based on the source file name.',
        ),
        v.metadata({ examples: ['exhibits'] }),
      ),
    ),
    segments: v.pipe(
      v.pipe(v.array(DocumentSplitPageSelectionSegmentSchema), v.minLength(1)),
      v.description(
        'An ordered list of page segments to include in this output file. Each\nsegment specifies either a single page or a contiguous page range.',
      ),
      v.metadata({
        examples: [
          [
            { type: 'single_page', page: 4 },
            { type: 'page_range', start: 6, end: 8 },
          ],
        ],
      }),
    ),
  }),
  v.description(
    'A single output file definition within a page selection request. Each item\nproduces one PDF containing the pages specified by its segments array.',
  ),
)

export type DocumentSplitPageSelectionItem = v.InferOutput<
  typeof DocumentSplitPageSelectionItemSchema
>

export const DocumentSplitPageSelectionSchema = v.pipe(
  v.pipe(v.array(DocumentSplitPageSelectionItemSchema), v.minLength(1)),
  v.description(
    'Defines a non-sequential page selection for a Document Split job. Each item\nin the array produces one output PDF assembled from the declared page\nsegments.',
  ),
  v.metadata({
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
  }),
)

export type DocumentSplitPageSelection = v.InferOutput<typeof DocumentSplitPageSelectionSchema>

export const DocumentSplitCreateRequestPageSelectionSchema = v.pipe(
  v.object({
    split_type: v.pipe(
      v.literal('page_selection'),
      v.description('Discriminator. Must be `page_selection` for this variant.'),
      v.metadata({ examples: ['page_selection'] }),
    ),
    version: v.optional(
      v.pipe(
        v.literal('v_2'),
        v.description(
          'The version of the page selection input format. Optional. When provided\nmust be `v_2`.',
        ),
        v.metadata({ examples: ['v_2'] }),
      ),
    ),
    page_selection: DocumentSplitPageSelectionSchema,
  }),
  v.description(
    'Validation rules for creating a Document Split job using non-linear page\nselections. Each item produces one output file from the declared page\nsegments.',
  ),
  v.check((input) => !v.safeParse(v.union([v.any(), v.any()]), input).success),
)

export type DocumentSplitCreateRequestPageSelection = v.InferOutput<
  typeof DocumentSplitCreateRequestPageSelectionSchema
>

export const DocumentSplitCreateRequestSmartSchema = v.pipe(
  v.object({
    split_type: v.pipe(
      v.literal('smart'),
      v.description('Discriminator. Must be `smart` for this variant.'),
      v.metadata({ examples: ['smart'] }),
    ),
    prompt: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('A natural language prompt that guides automatic page range detection.'),
      v.metadata({ examples: ['Split this contract into one file per signed section.'] }),
    ),
  }),
  v.description(
    'Validation rules for creating a Document Split job using Box-generated page\nranges guided by a caller-supplied prompt.',
  ),
  v.check((input) => !v.safeParse(v.union([v.any(), v.any()]), input).success),
)

export type DocumentSplitCreateRequestSmart = v.InferOutput<
  typeof DocumentSplitCreateRequestSmartSchema
>

export const DocumentSplitCreateRequestTypeSchema = v.pipe(
  v.union([
    DocumentSplitCreateRequestManualSchema,
    DocumentSplitCreateRequestPageSelectionSchema,
    DocumentSplitCreateRequestSmartSchema,
  ]),
  v.description('Validation rules for the supported Document Split create request types.'),
)

export type DocumentSplitCreateRequestType = v.InferOutput<
  typeof DocumentSplitCreateRequestTypeSchema
>

export const DocumentSplitOutputSchema = v.pipe(
  v.partial(
    v.object({
      generated_files: v.pipe(
        v.array(FileReferenceSchema),
        v.description('References to the files that were created by the split.'),
      ),
      split_definition: v.pipe(
        v.nullable(v.array(DocumentSplitPageRangeSchema)),
        v.description(
          'The page ranges that Box produced for a `smart` split. Each entry\ncorresponds to one generated file with the inclusive page range\n`[start, end]`. Omitted or `null` for `manual` splits, where the\ncaller-supplied ranges are available in `split_input.split_definition`.\nOmitted for `page_selection` splits, where the caller-supplied page\nlayout is available in `split_input.page_selection`.',
        ),
        v.metadata({
          examples: [
            [
              { start: 1, end: 10 },
              { start: 11, end: 25 },
            ],
          ],
        }),
      ),
    }),
  ),
  v.description('The set of files produced by a completed Document Split job.'),
)

export type DocumentSplitOutput = v.InferOutput<typeof DocumentSplitOutputSchema>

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

export const EnterpriseReferenceSchema = v.pipe(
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
  v.description('A reference to an enterprise, used when\nnested within another resource.'),
)

export type EnterpriseReference = v.InferOutput<typeof EnterpriseReferenceSchema>

export const DocumentSplitFailuresSchema = v.pipe(
  DocumentFailuresSchema,
  v.description('Errors and warnings that occurred during a Document Split job.'),
)

export type DocumentSplitFailures = v.InferOutput<typeof DocumentSplitFailuresSchema>

export const DocumentSplitSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the Document Split job.'),
      v.metadata({ examples: ['1748426'] }),
    ),
    type: v.pipe(
      v.literal('document_split'),
      v.description('The value will always be `document_split`.'),
      v.metadata({ examples: ['document_split'] }),
    ),
    source_file: v.intersect([
      FileReferenceSchema,
      v.pipe(v.any(), v.description('The file to split.')),
    ]),
    status: v.pipe(
      v.picklist(['submitted', 'completed', 'failed', 'completed_with_error']),
      v.description('The current state of the Document Split job.'),
      v.metadata({ examples: ['submitted'] }),
    ),
    split_input: v.intersect([
      DocumentSplitCreateRequestTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The caller-supplied input that was used to perform the split. The\nshape mirrors the request: for a `manual` split, `split_input`\ncontains `split_type` and `split_definition`; for a `page_selection`\nsplit, `split_input` contains `split_type` and `page_selection`; for\na `smart` split, `split_input` contains `split_type` and the\ncaller-supplied `prompt`. For smart splits, the page ranges that Box\nproduced are exposed under `output.split_definition`.',
        ),
      ),
    ]),
    output: v.optional(
      v.pipe(
        v.union([
          DocumentSplitOutputSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'The result of the Document Split job. `null` until the job has produced\noutput.',
        ),
      ),
    ),
    destination_folder: v.intersect([
      FolderReferenceSchema,
      v.pipe(v.any(), v.description('The folder that received the generated files.')),
    ]),
    input_source: v.pipe(
      v.picklist(['api', 'box', 'relay', 'salesforce']),
      v.description('The system that initiated the request, used for analytics and\ntraceability.'),
      v.metadata({ examples: ['api'] }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the Document Split job was created.'),
        v.metadata({ examples: ['2023-10-26T15:30:00Z'] }),
      ),
    ),
    created_by: v.optional(
      v.intersect([
        UserMiniSchema,
        v.pipe(v.any(), v.description('The user who created the Document Split job.')),
      ]),
    ),
    enterprise: v.optional(
      v.intersect([
        EnterpriseReferenceSchema,
        v.pipe(v.any(), v.description('The enterprise that owns the Document Split job.')),
      ]),
    ),
    failures: v.optional(
      v.pipe(
        v.union([
          DocumentSplitFailuresSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'Errors and warnings that occurred during the document split. `null` when\nno failures were recorded.',
        ),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'An optional identifier supplied by the caller when the Document Split\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        ),
        v.metadata({ examples: ['invoice-48291'] }),
      ),
    ),
  }),
  v.description(
    'A standard representation of a Document Split job. The job represents a\nrequest to split a paginated source document into multiple files based on\neither a manual set of page ranges, a non-linear page selection, or a\nsmart prompt-driven analysis.',
  ),
)

export type DocumentSplit = v.InferOutput<typeof DocumentSplitSchema>

export const DocumentSplitCreateRequestSchema = v.pipe(
  v.object({
    source_file_id: v.pipe(
      v.string(),
      v.description('The ID of the source file to split.'),
      v.metadata({ examples: ['12345'] }),
    ),
    destination_folder_id: v.pipe(
      v.string(),
      v.description('The ID of the folder where the resulting files will be uploaded.'),
      v.metadata({ examples: ['14047816008'] }),
    ),
    input_source: v.pipe(
      v.picklist(['api', 'box', 'relay', 'salesforce']),
      v.description('The system that initiated the request, used for analytics and\ntraceability.'),
      v.metadata({ examples: ['api'] }),
    ),
    split_input: DocumentSplitCreateRequestTypeSchema,
    external_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'An optional identifier supplied by the caller for this Document Split job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        ),
        v.metadata({ examples: ['invoice-48291'] }),
      ),
    ),
  }),
  v.description(
    'The request body for creating a Document Split job. The `split_input`\nproperty carries the caller-supplied input that determines how the split\nis performed.',
  ),
)

export type DocumentSplitCreateRequest = v.InferOutput<typeof DocumentSplitCreateRequestSchema>

export const DocumentSplitCreateResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('document_split'),
      v.description('The value will always be `document_split`.'),
      v.metadata({ examples: ['document_split'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the created Document Split job.'),
      v.metadata({ examples: ['1748426'] }),
    ),
  }),
  v.description(
    'A reference to a newly created Document Split job. Returned when a Document\nSplit job is accepted for asynchronous processing. Clients can poll the\nfull job representation using this ID.',
  ),
)

export type DocumentSplitCreateResponse = v.InferOutput<typeof DocumentSplitCreateResponseSchema>

export const DocumentSplitsSchema = v.pipe(
  v.intersect([
    v.partial(
      v.object({
        entries: v.pipe(
          v.array(DocumentSplitSchema),
          v.description('A list of Document Split jobs.'),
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
  v.description('A paginated list of Document Split jobs.'),
)

export type DocumentSplits = v.InferOutput<typeof DocumentSplitsSchema>

export const NotesConvertRequestBodySchema = v.pipe(
  v.strictObject({
    content: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1048576)),
      v.description(
        'The content to convert to a note. See the `content_format` field for supported formats.',
      ),
      v.metadata({ examples: ['# My note\\n\\nHello from Markdown.'] }),
    ),
    content_format: v.pipe(
      v.literal('markdown'),
      v.description('Format of the content to convert.'),
      v.metadata({ examples: ['markdown'] }),
    ),
    parent: FolderReferenceSchema,
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(247)),
      v.description(
        'The name for the created note. The `.boxnote` extension is appended automatically.',
      ),
      v.metadata({ examples: ['Quarterly plan'] }),
    ),
  }),
  v.description('Request body for converting source content into a Box Note file.'),
)

export type NotesConvertRequestBody = v.InferOutput<typeof NotesConvertRequestBodySchema>

export const NotesConvertResponseSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.literal('file'),
      v.description('The Box resource type; always `file` for a Box file.'),
      v.metadata({ examples: ['file'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('Box file ID of the created `.boxnote` file.'),
      v.metadata({ examples: ['1234567890'] }),
    ),
  }),
  v.description('Identifies the created Box Note file.'),
)

export type NotesConvertResponse = v.InferOutput<typeof NotesConvertResponseSchema>

export const QueryAncestorReferenceSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the ancestor entity.'),
      v.metadata({ examples: ['789'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the ancestor entity. Possible value: folder.'),
      v.metadata({ examples: ['folder'] }),
    ),
  }),
  v.description(
    'A reference to an ancestor entity used to restrict query results to that\nentity and its recursive descendants.',
  ),
)

export type QueryAncestorReference = v.InferOutput<typeof QueryAncestorReferenceSchema>

export const QueryInsightMetricResultSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.string(),
      v.description('The metric type that was computed.'),
      v.metadata({ examples: ['sum'] }),
    ),
    values: v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        'The computed metric result(s), keyed by the metric function (for example\n`sum`, `avg`, `min`, `max`, or `count`).',
      ),
      v.metadata({ examples: [{ sum: 50 }] }),
    ),
  }),
  v.description(
    'The computed result for a single metric, including the metric type and its\ncomputed value(s).',
  ),
)

export type QueryInsightMetricResult = v.InferOutput<typeof QueryInsightMetricResultSchema>

export const QueryInsightEntrySchema = v.pipe(
  v.strictObject({
    key: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['ContractType1'] }))),
      v.description(
        'The grouping key values associated with the entry. Contains one value per\n`group_by` field for `group` entries, and is empty for `overall` and\n`other` entries.',
      ),
      v.metadata({ examples: [['ContractType1']] }),
    ),
    type: v.pipe(
      v.picklist(['group', 'overall', 'other']),
      v.description(
        'The type of insight entry, indicating how the associated metrics are\naggregated.',
      ),
      v.metadata({ examples: ['group'] }),
    ),
    metrics: v.pipe(
      v.record(v.string(), QueryInsightMetricResultSchema),
      v.description(
        'A map of metric aliases to their computed results. For `other` entries, the\ncount is reported under the `totalCountBeyondTopGroups` key.',
      ),
      v.metadata({
        examples: [
          {
            totalContractValue: { type: 'sum', values: { sum: 180000 } },
            countContractType: { type: 'count', values: { count: 245 } },
          },
        ],
      }),
    ),
  }),
  v.description(
    'A single computed insight entry, containing its grouping keys (if applicable)\nand the computed metrics.',
  ),
)

export type QueryInsightEntry = v.InferOutput<typeof QueryInsightEntrySchema>

export const QueryInsightsSchema = v.pipe(
  v.strictObject({
    insights: v.pipe(
      v.array(QueryInsightEntrySchema),
      v.description(
        'The list of computed insight entries. Each entry corresponds to a group,\nthe overall dataset, or the aggregate of groups outside the top results.',
      ),
    ),
  }),
  v.description('The computed results of an insights request, as a list of insight entries.'),
  v.metadata({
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
  }),
)

export type QueryInsights = v.InferOutput<typeof QueryInsightsSchema>

export const QueryInsightsGroupBySchema = v.pipe(
  v.strictObject({
    field: v.pipe(
      v.string(),
      v.description(
        'The fully qualified field name to group by. Supports metadata and item\nproperties.',
      ),
      v.metadata({ examples: ['enterprise_12345678:sales:contractType'] }),
    ),
    bucket_limit: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(10),
        ),
        5,
      ),
      v.description('The maximum number of buckets to return for the grouping. Defaults to `5`.'),
      v.metadata({ examples: [3] }),
    ),
  }),
  v.description(
    'Defines a single grouping criterion for an insights request. Currently only a\nsingle grouping field is supported.',
  ),
)

export type QueryInsightsGroupBy = v.InferOutput<typeof QueryInsightsGroupBySchema>

export const QueryInsightsMetricDefinitionSchema = v.pipe(
  v.strictObject({
    type: v.pipe(
      v.picklist(['sum', 'avg', 'min', 'max', 'count']),
      v.description('The aggregation function to apply.'),
      v.metadata({ examples: ['sum'] }),
    ),
    field: v.pipe(
      v.string(),
      v.description('The fully qualified field name on which the metric is computed.'),
      v.metadata({ examples: ['enterprise_12345678:sales:contractValue'] }),
    ),
  }),
  v.description(
    'Defines a single metric to compute, including the aggregation function and the\nfield it is applied to.',
  ),
)

export type QueryInsightsMetricDefinition = v.InferOutput<
  typeof QueryInsightsMetricDefinitionSchema
>

export const QueryInsightsRequestBodySchema = v.pipe(
  v.strictObject({
    query: v.pipe(
      v.strictObject({
        predicate: v.pipe(
          v.string(),
          v.description(
            'A logical expression used to filter the dataset prior to metric\ncomputation, similar to an SQL `WHERE` clause. May include\nnamed parameters referenced as `:placeholder`.',
          ),
          v.metadata({
            examples: [
              'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
            ],
          }),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            ),
            v.metadata({
              examples: [
                {
                  templateArg: 'enterprise_12345678:sales',
                  dateArg1: '2025-06-01T00:00:00-07:00',
                  dateArg2: '2025-07-01T00:00:00-07:00',
                },
              ],
            }),
          ),
        ),
        ancestors: v.optional(
          v.pipe(
            v.array(QueryAncestorReferenceSchema),
            v.description(
              'Restricts results to items contained within any of the specified\nancestors. The user must have access to every listed ancestor. When\nomitted, insights are computed across all accessible items.',
            ),
          ),
        ),
        group_by: v.optional(
          v.pipe(
            v.array(QueryInsightsGroupBySchema),
            v.description(
              'Defines how data is grouped for insights computation. Currently only a\nsingle grouping field is supported.',
            ),
          ),
        ),
      }),
      v.description(
        'The filtering and grouping definition. Filters are applied first, followed\nby grouping, before metrics are computed.',
      ),
    ),
    metrics: v.pipe(
      v.record(v.string(), QueryInsightsMetricDefinitionSchema),
      v.description(
        'A map of user-defined metric aliases to their definitions. A maximum of 10\nmetrics may be defined. Each alias must be a unique, non-empty string of up\nto 256 characters, containing only letters, digits, `_`, `-`, or `.`, and\nmust not start with a digit, `_`, `-`, or `.`. May be empty to request\nonly a total count.',
      ),
      v.metadata({
        examples: [
          {
            totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
            countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
          },
        ],
      }),
    ),
  }),
  v.description(
    'Request body describing the filtering, grouping, and metrics for an insights\ncomputation.',
  ),
  v.metadata({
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
  }),
)

export type QueryInsightsRequestBody = v.InferOutput<typeof QueryInsightsRequestBodySchema>

export const QueryOrderBySchema = v.pipe(
  v.strictObject({
    field_key: v.pipe(
      v.string(),
      v.description('The fully qualified field key to sort by.'),
      v.metadata({ examples: ['enterprise_12345678:book:purchasePrice'] }),
    ),
    direction: v.pipe(
      v.picklist(['asc', 'desc']),
      v.description('The direction in which results are ordered.'),
      v.metadata({ examples: ['asc'] }),
    ),
  }),
  v.description(
    'A single sorting criterion applied to the query result set. Multiple criteria\nare applied sequentially in the order specified.',
  ),
)

export type QueryOrderBy = v.InferOutput<typeof QueryOrderBySchema>

export const QueryRequestBodySchema = v.pipe(
  v.strictObject({
    query: v.pipe(
      v.strictObject({
        predicate: v.pipe(
          v.string(),
          v.description(
            'A logical expression used to filter the dataset, similar to an SQL\n`WHERE` clause. May include named parameters referenced as\n`:placeholder`.',
          ),
          v.metadata({
            examples: [
              'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
            ],
          }),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            ),
            v.metadata({ examples: [{ price: 100, name: 'The Hobbit' }] }),
          ),
        ),
        ancestors: v.optional(
          v.pipe(
            v.array(QueryAncestorReferenceSchema),
            v.description(
              'Restricts results to the specified ancestor entities and their\nrecursive descendants. The user must have read access to every listed\nancestor.',
            ),
          ),
        ),
      }),
      v.description(
        'The query definition, including the filtering predicate and its optional\nparameters and ancestor restrictions.',
      ),
    ),
    order_by: v.optional(
      v.pipe(
        v.array(QueryOrderBySchema),
        v.description(
          'The sorting criteria for the result set. Entries are applied sequentially\nto define multi-level sorting.',
        ),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(100),
        ),
        50,
      ),
      v.description(
        'The maximum number of results to return. Defaults to `50` when not\nprovided.',
      ),
      v.metadata({ examples: [1] }),
    ),
    fields: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['box:item:name'] }))),
        v.description(
          'Controls which additional fields are included in each result entry. Each\nvalue must be one of: a fully qualified item field key (for example\n`box:item:name`), a metadata template key to hydrate the full template (for\nexample `enterprise_12345678:project`), or a specific metadata template\nfield key to hydrate a single field from the template (for example\n`enterprise_12345678:project:name`). When omitted, entries include only the\nitem type and identifier.',
        ),
        v.metadata({ examples: [['box:item:name', 'enterprise_12345678:book']] }),
      ),
    ),
    marker: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An opaque token returned from a previous response, used to continue\nretrieval. When provided, all other request parameters must exactly match\nthose of the original request.',
        ),
        v.metadata({ examples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='] }),
      ),
    ),
  }),
  v.description(
    'Request body describing the query to run, including the filtering predicate,\noptional sorting, pagination, and the fields to return for each result.',
  ),
  v.metadata({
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
  }),
)

export type QueryRequestBody = v.InferOutput<typeof QueryRequestBodySchema>

export const QueryResultEntrySchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the matching item.'),
        v.metadata({ examples: ['12345'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the matching item.'),
        v.metadata({ examples: ['file'] }),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['id', 'type'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description(
    'A single item matching the query. Always includes the item `type` and `id`.\nIf a `fields` parameter was specified in the request, then additional item\nand/or metadata fields will be provided.',
  ),
)

export type QueryResultEntry = v.InferOutput<typeof QueryResultEntrySchema>

export const QueryResultsSchema = v.pipe(
  v.strictObject({
    entries: v.pipe(
      v.array(QueryResultEntrySchema),
      v.description('The list of items matching the query predicate.'),
    ),
    next_marker: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The marker for the start of the next page of results. When `null`, there\nare no further results available.',
      ),
      v.metadata({ examples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='] }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'The limit that was used for this request. This will be the same as the limit query \nparameter unless that value exceeded the maximum value allowed.',
      ),
      v.metadata({ examples: [50] }),
    ),
  }),
  v.description(
    'A paginated list of items matching the query, using milestone-based marker\npagination.',
  ),
  v.metadata({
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
  }),
)

export type QueryResults = v.InferOutput<typeof QueryResultsSchema>

export const ShuttleAgentCredentialsSchema = v.pipe(
  v.object({
    registration_token: v.pipe(
      v.string(),
      v.description(
        'The installation token to paste into the Windows agent installer to\nregister the agent.',
      ),
      v.metadata({ examples: ['eyJhbGciOi...'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the registration token expires and can no longer be used.'),
      v.metadata({ examples: ['2026-03-16T12:00:00Z'] }),
    ),
  }),
  v.description(
    'The installation credentials issued for a Windows shuttle system. The\nregistration token is pasted into the Windows agent installer to register\nthe agent with its system.',
  ),
)

export type ShuttleAgentCredentials = v.InferOutput<typeof ShuttleAgentCredentialsSchema>

export const ShuttleSubjectRoleSchema = v.pipe(
  v.picklist([
    'owner',
    'creator',
    'updater',
    'namespace_account',
    'sharee',
    'account_holder',
    'unknown',
  ]),
  v.description('A role a source subject holds on the source system.'),
  v.metadata({ examples: ['owner'] }),
)

export type ShuttleSubjectRole = v.InferOutput<typeof ShuttleSubjectRoleSchema>

export const ShuttleSubjectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['user', 'group']),
      v.description('Whether this subject is a user or a group.'),
      v.metadata({ examples: ['user'] }),
    ),
    id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The platform-native identifier of the subject. `null` when the system\ndoes not provide one.',
        ),
        v.metadata({ examples: ['sp-user-001'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The email address of the subject. `null` when unknown.'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The display name of the subject. `null` when unknown.'),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
    ),
    roles: v.optional(
      v.pipe(
        v.nullable(v.array(ShuttleSubjectRoleSchema)),
        v.description('Roles this subject holds on the source. `null` when no roles are known.'),
        v.metadata({ examples: [['owner']] }),
      ),
    ),
  }),
  v.description('A subject discovered on the source migration system, such as a user or\ngroup.'),
)

export type ShuttleSubject = v.InferOutput<typeof ShuttleSubjectSchema>

export const ShuttleTargetSubjectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['user', 'group']),
      v.description('Whether the Box target is a user or a group.'),
      v.metadata({ examples: ['user'] }),
    ),
    id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The Box user or group ID. `null` when the mapping was not created\nthrough this API and is identified by email (user) or name (group)\ninstead. Skip is represented by `target: null`, not a missing `id`.\nCreate and update always send `id`.',
        ),
        v.metadata({ examples: ['12345678'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The email address of the target. `null` when unknown.'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The display name of the target. `null` when unknown.'),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
    ),
  }),
  v.description('A Box user or group that a source subject is mapped to.'),
)

export type ShuttleTargetSubject = v.InferOutput<typeof ShuttleTargetSubjectSchema>

export const ShuttleDiscoveredSubjectSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the discovered subject.'),
      v.metadata({ examples: ['6a315c0754833bfc5df067bf'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_discovered_subject'),
      v.description('The value will always be `shuttle_discovered_subject`.'),
      v.metadata({ examples: ['shuttle_discovered_subject'] }),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this subject belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    revision: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The scan revision this discovered subject belongs to.'),
      v.metadata({ examples: [3] }),
    ),
    source: v.intersect([
      ShuttleSubjectSchema,
      v.pipe(v.any(), v.description('The source subject as discovered.')),
    ]),
    suggested_target: v.optional(
      v.pipe(
        v.union([
          ShuttleTargetSubjectSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'A suggested Box target inferred during the scan. `null` when no\nsuggestion was made.',
        ),
        v.metadata({
          examples: [{ type: 'user', id: '12345678', email: 'user@example.com', name: 'Jane Doe' }],
        }),
      ),
    ),
  }),
  v.description(
    'A subject discovered on the source system during a scan, with an optional\nsuggested Box target.',
  ),
)

export type ShuttleDiscoveredSubject = v.InferOutput<typeof ShuttleDiscoveredSubjectSchema>

export const ShuttleDiscoveredSubjectsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(ShuttleDiscoveredSubjectSchema),
        v.description('A list of discovered subjects.'),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of subjects discovered on the source system.'),
)

export type ShuttleDiscoveredSubjects = v.InferOutput<typeof ShuttleDiscoveredSubjectsSchema>

export const ShuttleJobPermissionConflictStrategySchema = v.pipe(
  v.picklist([
    'preserve_structure_restrict_sharing',
    'preserve_structure_expand_sharing',
    'preserve_sharing_modify_structure',
    'warn_permissions_conflicts',
  ]),
  v.description('The strategy used to resolve permission conflicts.'),
  v.metadata({ examples: ['preserve_structure_restrict_sharing'] }),
)

export type ShuttleJobPermissionConflictStrategy = v.InferOutput<
  typeof ShuttleJobPermissionConflictStrategySchema
>

export const ShuttleJobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the shuttle job.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_job'),
      v.description('The value will always be `shuttle_job`.'),
      v.metadata({ examples: ['shuttle_job'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The human-readable name of the shuttle job.'),
      v.metadata({ examples: ['Q4 SharePoint to Box'] }),
    ),
    comment: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional free-form comment describing the shuttle job.'),
        v.metadata({ examples: ['Migrating the finance department archives.'] }),
      ),
    ),
    job_type: v.pipe(
      v.picklist(['transfer', 'analysis']),
      v.description('The type of work the shuttle job performs.'),
      v.metadata({ examples: ['transfer'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description(
        'The current state of the shuttle job. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`created`, `started`, `stopped`, `completed`, `failed`, `invalid`, and\n`unknown`. Clients should treat any value they do not recognize as\n`unknown`.',
      ),
      v.metadata({ examples: ['created'] }),
    ),
    mapping_state: v.pipe(
      v.string(),
      v.description(
        'The current mapping-preparation state of the job. This is an open string\nwhose set of values is expected to grow; the currently documented values\ninclude `awaiting_path_mapping`, `importing_paths`,\n`paths_import_rejected`, `paths_invalid`, `paths_ready`,\n`scanning_source`, `source_scan_failed`, `source_scan_out_of_date`,\n`awaiting_subject_mapping`, `importing_subjects`,\n`subjects_import_rejected`, `mapping_complete`, `building_map`,\n`map_build_failed`, `map_out_of_date`, and `ready`.\n`paths_import_rejected` means the last path-mapping spreadsheet was\nrejected or failed and the path mappings have not been changed since;\nit clears on the next import or the next manual path-mapping change.\n`subjects_import_rejected` means the last subject-mapping spreadsheet\nwas rejected or failed and the subject mappings have not been changed\nsince; it clears on the next import or the next manual subject-mapping\nchange.',
      ),
      v.metadata({ examples: ['awaiting_path_mapping'] }),
    ),
    source_system: v.pipe(
      v.object({
        type: v.pipe(
          v.literal('shuttle_system'),
          v.description('The value will always be `shuttle_system`.'),
          v.metadata({ examples: ['shuttle_system'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the source system.'),
          v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The human-readable name of the source system.'),
          v.metadata({ examples: ['SharePoint'] }),
        ),
      }),
      v.description('The source system the shuttle job migrates content from.'),
    ),
    account_mapping: v.optional(
      v.pipe(
        v.object({
          is_enabled: v.pipe(
            v.boolean(),
            v.description('Whether account mapping is enabled for the shuttle job.'),
            v.metadata({ examples: [true] }),
          ),
          permission_conflict_strategy: v.optional(
            v.pipe(
              v.union([
                ShuttleJobPermissionConflictStrategySchema,
                v.pipe(
                  v.nullable(v.partial(v.strictObject({}))),
                  v.description('The definition for a null schema type in OpenAPI `3.0`.'),
                ),
              ]),
              v.description(
                'The strategy used to resolve permission conflicts. `null` when\nunset.',
              ),
              v.metadata({ examples: ['preserve_structure_restrict_sharing'] }),
            ),
          ),
          are_external_shares_mapped: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether external shares are mapped during the migration.'),
              v.metadata({ examples: [false] }),
            ),
          ),
          are_permissions_mapped: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether permissions are mapped during the migration.'),
              v.metadata({ examples: [true] }),
            ),
          ),
        }),
        v.description(
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A single tag associated with the shuttle job.'),
            v.metadata({ examples: ['q4'] }),
          ),
        ),
        v.description('A list of free-form tags associated with the shuttle job.'),
        v.metadata({ examples: [['q4', 'hr']] }),
      ),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bandwidth_limit_bytes_per_sec: v.pipe(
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
              v.description(
                'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
              ),
              v.metadata({ examples: [10485760] }),
            ),
            are_deletions_mirrored: v.pipe(
              v.boolean(),
              v.description('Whether deletions in the source system are mirrored in Box.'),
              v.metadata({ examples: [false] }),
            ),
            are_file_versions_synced: v.pipe(
              v.boolean(),
              v.description('Whether prior file versions are synced during the migration.'),
              v.metadata({ examples: [true] }),
            ),
            max_file_versions: v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('The maximum number of file versions to sync. `null` when unlimited.'),
              v.metadata({ examples: [10] }),
            ),
            is_overwrite_enabled: v.pipe(
              v.boolean(),
              v.description('Whether existing files in Box are overwritten.'),
              v.metadata({ examples: [false] }),
            ),
            are_completed_mappings_skipped_on_rerun: v.pipe(
              v.boolean(),
              v.description(
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
              ),
              v.metadata({ examples: [true] }),
            ),
            is_content_scanning_enabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
              ),
              v.metadata({ examples: [false] }),
            ),
            include_shared_source_folders: v.pipe(
              v.boolean(),
              v.description(
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
              ),
              v.metadata({ examples: [true] }),
            ),
            include_shared_destination_folders: v.pipe(
              v.boolean(),
              v.description(
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('The tunable settings that control how the shuttle job runs.'),
      ),
    ),
  }),
  v.description(
    'A standard representation of a shuttle job. A shuttle job describes a\nmigration of content from a source system into Box, including its current\nstate, mapping-preparation state, and mapping configuration.',
  ),
)

export type ShuttleJob = v.InferOutput<typeof ShuttleJobSchema>

export const ShuttleJobCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The human-readable name of the shuttle job.'),
      v.metadata({ examples: ['Q4 SharePoint to Box'] }),
    ),
    job_type: v.pipe(
      v.picklist(['transfer', 'analysis']),
      v.description('The type of work the shuttle job performs.'),
      v.metadata({ examples: ['transfer'] }),
    ),
    source_system_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the source system to migrate from.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    comment: v.optional(
      v.pipe(
        v.string(),
        v.description('An optional free-form comment describing the shuttle job.'),
        v.metadata({ examples: ['Migrating the finance department archives.'] }),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A single tag associated with the shuttle job.'),
            v.metadata({ examples: ['q4'] }),
          ),
        ),
        v.description('A list of free-form tags associated with the shuttle job.'),
        v.metadata({ examples: [['q4', 'hr']] }),
      ),
    ),
    account_mapping: v.optional(
      v.pipe(
        v.partial(
          v.object({
            is_enabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether account mapping is enabled for the shuttle job. Defaults to\n`false` when `account_mapping` is omitted on create.',
              ),
              v.metadata({ examples: [true] }),
            ),
            permission_conflict_strategy: v.pipe(
              v.union([
                ShuttleJobPermissionConflictStrategySchema,
                v.pipe(
                  v.nullable(v.partial(v.strictObject({}))),
                  v.description('The definition for a null schema type in OpenAPI `3.0`.'),
                ),
              ]),
              v.description(
                'The strategy used to resolve permission conflicts. `null` when\nunset.',
              ),
              v.metadata({ examples: ['preserve_structure_restrict_sharing'] }),
            ),
            are_external_shares_mapped: v.pipe(
              v.boolean(),
              v.description('Whether external shares are mapped during the migration.'),
              v.metadata({ examples: [false] }),
            ),
            are_permissions_mapped: v.pipe(
              v.boolean(),
              v.description('Whether permissions are mapped during the migration.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description(
          'The account mapping configuration that controls how source identities\nand permissions are translated into Box. When this object is omitted,\nthe job is created with `is_enabled` set to `false`.',
        ),
      ),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bandwidth_limit_bytes_per_sec: v.pipe(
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
              v.description(
                'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
              ),
              v.metadata({ examples: [10485760] }),
            ),
            are_deletions_mirrored: v.pipe(
              v.boolean(),
              v.description('Whether deletions in the source system are mirrored in Box.'),
              v.metadata({ examples: [false] }),
            ),
            are_file_versions_synced: v.pipe(
              v.boolean(),
              v.description('Whether prior file versions are synced during the migration.'),
              v.metadata({ examples: [true] }),
            ),
            max_file_versions: v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description('The maximum number of file versions to sync. `null` when unlimited.'),
              v.metadata({ examples: [10] }),
            ),
            is_overwrite_enabled: v.pipe(
              v.boolean(),
              v.description('Whether existing files in Box are overwritten.'),
              v.metadata({ examples: [false] }),
            ),
            are_completed_mappings_skipped_on_rerun: v.pipe(
              v.boolean(),
              v.description(
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
              ),
              v.metadata({ examples: [true] }),
            ),
            is_content_scanning_enabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
              ),
              v.metadata({ examples: [false] }),
            ),
            include_shared_source_folders: v.pipe(
              v.boolean(),
              v.description(
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
              ),
              v.metadata({ examples: [true] }),
            ),
            include_shared_destination_folders: v.pipe(
              v.boolean(),
              v.description(
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('The tunable settings that control how the shuttle job runs.'),
      ),
    ),
  }),
  v.description('The request body used to create a new shuttle job.'),
)

export type ShuttleJobCreateRequest = v.InferOutput<typeof ShuttleJobCreateRequestSchema>

export const ShuttleJobsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(v.array(ShuttleJobSchema), v.description('A list of shuttle jobs.')),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle jobs.'),
)

export type ShuttleJobs = v.InferOutput<typeof ShuttleJobsSchema>

export const ShuttleJobScheduleTriggerByTimeSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('by_time'),
      v.description('The value will always be `by_time`.'),
      v.metadata({ examples: ['by_time'] }),
    ),
    start_at: v.pipe(
      v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)),
      v.description(
        'The local wall-clock time when the schedule should first start a\nrun, without an offset or `Z` suffix. Combined with `time_zone` to\ndetermine the instant, including DST.',
      ),
      v.metadata({ examples: ['2026-03-16T09:00:00'] }),
    ),
    time_zone: v.pipe(
      v.string(),
      v.description(
        'The IANA time zone that gives `start_at` its calendar meaning (for\nexample `America/Los_Angeles`). Recurrence and DST transitions are\nevaluated in this zone.',
      ),
      v.metadata({ examples: ['America/Los_Angeles'] }),
    ),
    repeat: v.pipe(
      v.picklist(['none', 'daily', 'weekly', 'weekdays', 'weekends']),
      v.description('How often the schedule repeats after `start_at`.'),
      v.metadata({ examples: ['daily'] }),
    ),
  }),
  v.description(
    'A time-based trigger that starts the schedule at a wall-clock time and\noptionally repeats.',
  ),
)

export type ShuttleJobScheduleTriggerByTime = v.InferOutput<
  typeof ShuttleJobScheduleTriggerByTimeSchema
>

export const ShuttleJobScheduleTriggerByJobSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('by_job'),
      v.description('The value will always be `by_job`.'),
      v.metadata({ examples: ['by_job'] }),
    ),
    triggered_by_job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job whose run starts this\nschedule.'),
      v.metadata({ examples: ['8d2ca68e810d9156194530c3'] }),
    ),
    last_run_condition: v.pipe(
      v.picklist(['always', 'on_success', 'on_finish']),
      v.description(
        'When this schedule should start a run relative to the last run of\nthe triggering job.',
      ),
      v.metadata({ examples: ['on_success'] }),
    ),
  }),
  v.description(
    "A job-based trigger that starts this schedule after another shuttle\njob's run meets a condition.",
  ),
)

export type ShuttleJobScheduleTriggerByJob = v.InferOutput<
  typeof ShuttleJobScheduleTriggerByJobSchema
>

export const ShuttleJobScheduleTriggerSchema = v.pipe(
  v.union([ShuttleJobScheduleTriggerByTimeSchema, ShuttleJobScheduleTriggerByJobSchema]),
  v.description(
    'When a shuttle job schedule should start a run. Exactly one trigger\nvariant is present, discriminated by `type`.',
  ),
)

export type ShuttleJobScheduleTrigger = v.InferOutput<typeof ShuttleJobScheduleTriggerSchema>

export const ShuttleJobScheduleSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the shuttle job schedule.'),
      v.metadata({ examples: ['7c1ba68e810d9156194530b2'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_job_schedule'),
      v.description('The value will always be `shuttle_job_schedule`.'),
      v.metadata({ examples: ['shuttle_job_schedule'] }),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this schedule belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    state: v.pipe(
      v.picklist(['enabled', 'paused']),
      v.description('Whether the schedule is active.'),
      v.metadata({ examples: ['enabled'] }),
    ),
    run_mode: v.pipe(
      v.picklist(['transfer', 'simulation', 'analysis']),
      v.description(
        'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
      ),
      v.metadata({ examples: ['transfer'] }),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional human-readable description of the schedule.'),
        v.metadata({ examples: ['Nightly finance share replay.'] }),
      ),
    ),
    last_attempt_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'When the schedule last attempted to start a run. `null` when the\nschedule has never started a run.',
        ),
        v.metadata({ examples: ['2026-03-16T09:00:12Z'] }),
      ),
    ),
    trigger: ShuttleJobScheduleTriggerSchema,
  }),
  v.description(
    "A schedule that starts runs of a shuttle job. A schedule is either\ntime-based or triggered by another job's run. Schedules cannot start a\nrun in `scan` mode.",
  ),
)

export type ShuttleJobSchedule = v.InferOutput<typeof ShuttleJobScheduleSchema>

export const ShuttleJobScheduleCreateRequestSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this schedule belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    run_mode: v.pipe(
      v.picklist(['transfer', 'simulation', 'analysis']),
      v.description(
        'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
      ),
      v.metadata({ examples: ['transfer'] }),
    ),
    state: v.pipe(
      v.optional(v.picklist(['enabled', 'paused']), 'enabled'),
      v.description('Whether the schedule is active. When omitted, defaults to `enabled`.'),
      v.metadata({ examples: ['enabled'] }),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An optional human-readable description of the schedule.'),
        v.metadata({ examples: ['Nightly finance share replay.'] }),
      ),
    ),
    trigger: ShuttleJobScheduleTriggerSchema,
  }),
  v.description('The request body used to create a shuttle job schedule.'),
)

export type ShuttleJobScheduleCreateRequest = v.InferOutput<
  typeof ShuttleJobScheduleCreateRequestSchema
>

export const ShuttleJobSchedulesSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(ShuttleJobScheduleSchema),
        v.description('A list of shuttle job schedules.'),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle job schedules.'),
)

export type ShuttleJobSchedules = v.InferOutput<typeof ShuttleJobSchedulesSchema>

export const ShuttleJobScheduleUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        state: v.pipe(
          v.picklist(['enabled', 'paused']),
          v.description('Whether the schedule is active.'),
          v.metadata({ examples: ['paused'] }),
        ),
        run_mode: v.pipe(
          v.picklist(['transfer', 'simulation', 'analysis']),
          v.description(
            'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
          ),
          v.metadata({ examples: ['simulation'] }),
        ),
        description: v.pipe(
          v.nullable(v.string()),
          v.description('An optional human-readable description of the schedule.'),
          v.metadata({ examples: ['Nightly finance share replay.'] }),
        ),
        trigger: ShuttleJobScheduleTriggerSchema,
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The request body used to update an existing shuttle job schedule. Only\nthe fields supplied in the request body are changed.',
  ),
)

export type ShuttleJobScheduleUpdateRequest = v.InferOutput<
  typeof ShuttleJobScheduleUpdateRequestSchema
>

export const ShuttleJobStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['transfer', 'simulation', 'scan', 'analysis']),
        v.description('The run mode. Defaults to simulation when omitted.'),
        v.metadata({ examples: ['simulation'] }),
      ),
    }),
  ),
  v.description('The request body used to start a shuttle job.'),
)

export type ShuttleJobStartRequest = v.InferOutput<typeof ShuttleJobStartRequestSchema>

export const ShuttleJobUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The human-readable name of the shuttle job.'),
          v.metadata({ examples: ['Q4 SharePoint to Box'] }),
        ),
        comment: v.pipe(
          v.nullable(v.string()),
          v.description('An optional free-form comment describing the shuttle job.'),
          v.metadata({ examples: ['Migrating the finance department archives.'] }),
        ),
        tags: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('A single tag associated with the shuttle job.'),
              v.metadata({ examples: ['q4'] }),
            ),
          ),
          v.description('A list of free-form tags associated with the shuttle job.'),
          v.metadata({ examples: [['q4', 'hr']] }),
        ),
        account_mapping: v.pipe(
          v.partial(
            v.object({
              is_enabled: v.pipe(
                v.boolean(),
                v.description('Whether account mapping is enabled for the shuttle job.'),
                v.metadata({ examples: [true] }),
              ),
              permission_conflict_strategy: v.pipe(
                v.union([
                  ShuttleJobPermissionConflictStrategySchema,
                  v.pipe(
                    v.nullable(v.partial(v.strictObject({}))),
                    v.description('The definition for a null schema type in OpenAPI `3.0`.'),
                  ),
                ]),
                v.description(
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
                ),
                v.metadata({ examples: ['preserve_structure_restrict_sharing'] }),
              ),
              are_external_shares_mapped: v.pipe(
                v.boolean(),
                v.description('Whether external shares are mapped during the migration.'),
                v.metadata({ examples: [false] }),
              ),
              are_permissions_mapped: v.pipe(
                v.boolean(),
                v.description('Whether permissions are mapped during the migration.'),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.description(
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
          ),
        ),
        settings: v.pipe(
          v.partial(
            v.object({
              bandwidth_limit_bytes_per_sec: v.pipe(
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
                v.description(
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
                ),
                v.metadata({ examples: [10485760] }),
              ),
              are_deletions_mirrored: v.pipe(
                v.boolean(),
                v.description('Whether deletions in the source system are mirrored in Box.'),
                v.metadata({ examples: [false] }),
              ),
              are_file_versions_synced: v.pipe(
                v.boolean(),
                v.description('Whether prior file versions are synced during the migration.'),
                v.metadata({ examples: [true] }),
              ),
              max_file_versions: v.pipe(
                v.nullable(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
                v.description(
                  'The maximum number of file versions to sync. `null` when unlimited.',
                ),
                v.metadata({ examples: [10] }),
              ),
              is_overwrite_enabled: v.pipe(
                v.boolean(),
                v.description('Whether existing files in Box are overwritten.'),
                v.metadata({ examples: [false] }),
              ),
              are_completed_mappings_skipped_on_rerun: v.pipe(
                v.boolean(),
                v.description(
                  'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
                ),
                v.metadata({ examples: [true] }),
              ),
              is_content_scanning_enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
                ),
                v.metadata({ examples: [false] }),
              ),
              include_shared_source_folders: v.pipe(
                v.boolean(),
                v.description(
                  'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
                ),
                v.metadata({ examples: [true] }),
              ),
              include_shared_destination_folders: v.pipe(
                v.boolean(),
                v.description(
                  'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
                ),
                v.metadata({ examples: [false] }),
              ),
            }),
          ),
          v.description('The tunable settings that control how the shuttle job runs.'),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The request body used to update an existing shuttle job. Only the fields\nsupplied in the request body are changed.',
  ),
)

export type ShuttleJobUpdateRequest = v.InferOutput<typeof ShuttleJobUpdateRequestSchema>

export const ShuttleMappingErrorSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the mapping error.'),
      v.metadata({ examples: ['6a3ba7c02ea17bc9461eeacf'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_mapping_error'),
      v.description('The value will always be `shuttle_mapping_error`.'),
      v.metadata({ examples: ['shuttle_mapping_error'] }),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this error belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    revision: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.description('The mapping revision this error belongs to.'),
      v.metadata({ examples: [3] }),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'The category of mapping work that produced the error. This is an open\nstring whose set of values can grow.',
      ),
      v.metadata({ examples: ['path'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('The path or subject that the mapping error refers to.'),
      v.metadata({ examples: ['/Shared Documents/Projects'] }),
    ),
    messages: v.pipe(
      v.pipe(
        v.array(
          v.pipe(v.string(), v.metadata({ examples: ['The source path could not be resolved.'] })),
        ),
        v.minLength(1),
      ),
      v.description('Human-readable messages describing the mapping error.'),
      v.metadata({ examples: [['The source path could not be resolved.']] }),
    ),
  }),
  v.description(
    'A problem encountered while preparing path, subject, or permission\nmappings for a shuttle job.',
  ),
)

export type ShuttleMappingError = v.InferOutput<typeof ShuttleMappingErrorSchema>

export const ShuttleMappingErrorsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(ShuttleMappingErrorSchema),
        v.description('A list of shuttle mapping errors.'),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle mapping errors.'),
)

export type ShuttleMappingErrors = v.InferOutput<typeof ShuttleMappingErrorsSchema>

export const ShuttlePathEntryAccountScopeSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('account'),
      v.description('The value will always be `account`.'),
      v.metadata({ examples: ['account'] }),
    ),
    id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The platform-native identifier of the account that owns this entry.\n`null` when the system does not provide one. This is not the path\nentry `id`. Maps to `account.id` on an account-scoped path mapping\nlocation.',
        ),
        v.metadata({ examples: ['123456'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The email of the account that owns this entry. This is a\nsystem-native identifier and is not always an RFC 5322 address.\n`null` when unknown. Maps to `account.email` on an account-scoped\npath mapping location.',
        ),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The display name of the account that owns this entry. `null` when\nunknown. Maps to `account.name` on an account-scoped path mapping\nlocation.',
        ),
        v.metadata({ examples: ['Jane Doe'] }),
      ),
    ),
  }),
  v.description(
    'The mapping scope of a path entry that lives under a user or service\naccount. `type` is the discriminator. The remaining fields are the\naccount itself, flattened onto this object — they are not a nested\n`account` wrapper. `id` here is the account identifier, not the path\nentry `id`. Copy these fields onto `account` when creating an\naccount-scoped path mapping.',
  ),
)

export type ShuttlePathEntryAccountScope = v.InferOutput<typeof ShuttlePathEntryAccountScopeSchema>

export const ShuttlePathEntrySharedSpaceScopeSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('shared_space'),
      v.description('The value will always be `shared_space`.'),
      v.metadata({ examples: ['shared_space'] }),
    ),
    space: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The display name of the shared container this entry belongs to.\n`null` when the system has a single implicit container. Maps to\n`space` on a shared-space path mapping location.',
        ),
        v.metadata({ examples: ['HR Team Site'] }),
      ),
    ),
  }),
  v.description(
    'The mapping scope of a path entry that lives under a shared container\nsuch as a site, team drive, bucket, or file share. `type` is the\ndiscriminator. Copy `space` onto a shared-space path mapping location\nwhen creating a mapping from this row.',
  ),
)

export type ShuttlePathEntrySharedSpaceScope = v.InferOutput<
  typeof ShuttlePathEntrySharedSpaceScopeSchema
>

export const ShuttlePathEntryScopeSchema = v.pipe(
  v.union([ShuttlePathEntryAccountScopeSchema, ShuttlePathEntrySharedSpaceScopeSchema]),
  v.description(
    'Which mapping namespace this path entry belongs to. Discriminated by\n`type`: `account` flattens the owning account onto the object;\n`shared_space` carries the shared container name. File versus folder\nis not part of scope. Use `is_directory` on the path entry.',
  ),
)

export type ShuttlePathEntryScope = v.InferOutput<typeof ShuttlePathEntryScopeSchema>

export const ShuttlePathEntrySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of this browse row. This is not the account\nidentifier; when `scope.type` is `account`, the account identifier is\n`scope.id`.',
      ),
      v.metadata({ examples: ['6a3ba7c02ea17bc9461eeacf'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_path_entry'),
      v.description('The value will always be `shuttle_path_entry`.'),
      v.metadata({ examples: ['shuttle_path_entry'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The display name of the path entry.'),
      v.metadata({ examples: ['Projects'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('The human-readable path of the entry.'),
      v.metadata({ examples: ['/Shared Documents/Projects'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The system-native identifier of the path. `null` when the selected\nsystem does not provide one. Maps to `path_id` on a path mapping\nlocation.',
        ),
        v.metadata({ examples: ['01ABCDEF23456789'] }),
      ),
    ),
    parent_path: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The human-readable path of the parent entry, or `null` for a root\nentry.'),
        v.metadata({ examples: ['/Shared Documents'] }),
      ),
    ),
    scope: v.pipe(
      v.intersect([
        ShuttlePathEntryScopeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mapping namespace of this entry. Exactly one variant is\npresent, discriminated by `type`. An `account` scope is the\nowning account flattened onto the object. A `shared_space`\nscope carries the container name. Whether the entry is a file\nor a folder is indicated by `is_directory`, not by `scope`.',
          ),
        ),
      ]),
      v.metadata({ examples: [{ type: 'shared_space', space: 'HR Team Site' }] }),
    ),
    is_directory: v.pipe(
      v.boolean(),
      v.description(
        'Whether the entry is a directory (`true`) or a single file\n(`false`). Maps to `is_directory` on a path mapping location.',
      ),
      v.metadata({ examples: [true] }),
    ),
    can_map: v.pipe(
      v.boolean(),
      v.description('Whether the entry can be selected in a path mapping.'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description(
    'A browsable entry on the source or target system used to build shuttle\npath mappings. Shared fields describe the node. `scope` is a\ndiscriminated object that identifies the mapping namespace so a path\nmapping can be created from this row without extra browse state.',
  ),
)

export type ShuttlePathEntry = v.InferOutput<typeof ShuttlePathEntrySchema>

export const ShuttlePathEntriesSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(ShuttlePathEntrySchema),
        v.description('A list of shuttle path entries.'),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle path entries.'),
)

export type ShuttlePathEntries = v.InferOutput<typeof ShuttlePathEntriesSchema>

export const ShuttlePathMappingAccountSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The platform-native identifier of the account. `null` when the system\ndoes not provide one.',
        ),
        v.metadata({ examples: ['123456'] }),
      ),
      email: v.pipe(
        v.nullable(v.string()),
        v.description('The email address of the account. `null` when unknown.'),
        v.metadata({ examples: ['admin@company.box.com'] }),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The display name of the account. `null` when unknown.'),
        v.metadata({ examples: ['Box Admin'] }),
      ),
    }),
  ),
  v.description('The account that owns an account-scoped path mapping location.'),
)

export type ShuttlePathMappingAccount = v.InferOutput<typeof ShuttlePathMappingAccountSchema>

export const ShuttlePathMappingAccountLocationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('account'),
      v.description('The value will always be `account`.'),
      v.metadata({ examples: ['account'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description('The human-readable path relative to the account root.'),
      v.metadata({ examples: ['/HR Migration'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The stable identifier of the location. `null` when the system does not\nprovide one.',
        ),
        v.metadata({ examples: ['1234567890'] }),
      ),
    ),
    account: v.optional(
      v.intersect([
        ShuttlePathMappingAccountSchema,
        v.pipe(v.any(), v.description('The account that owns this location.')),
      ]),
    ),
    is_directory: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the location is a directory. `null` when unknown.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('A path mapping location scoped to a user or service account.'),
)

export type ShuttlePathMappingAccountLocation = v.InferOutput<
  typeof ShuttlePathMappingAccountLocationSchema
>

export const ShuttlePathMappingSharedSpaceLocationSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('shared_space'),
      v.description('The value will always be `shared_space`.'),
      v.metadata({ examples: ['shared_space'] }),
    ),
    space: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The display name of the shared container. `null` when the system has a\nsingle implicit container.',
        ),
        v.metadata({ examples: ['HR Team Site'] }),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description('The human-readable path relative to the shared container.'),
      v.metadata({ examples: ['/Shared Documents'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The stable identifier of the location. `null` when the system does not\nprovide one.',
        ),
        v.metadata({ examples: ['sp-folder-001'] }),
      ),
    ),
    is_directory: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the location is a directory. `null` when unknown.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description(
    'A path mapping location scoped to a shared container such as a site, team\ndrive, bucket, or file share.',
  ),
)

export type ShuttlePathMappingSharedSpaceLocation = v.InferOutput<
  typeof ShuttlePathMappingSharedSpaceLocationSchema
>

export const ShuttlePathMappingLocationSchema = v.pipe(
  v.union([ShuttlePathMappingAccountLocationSchema, ShuttlePathMappingSharedSpaceLocationSchema]),
  v.description('One side of a path mapping. The object shape is determined by `type`.'),
)

export type ShuttlePathMappingLocation = v.InferOutput<typeof ShuttlePathMappingLocationSchema>

export const ShuttlePathMappingSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the shuttle path mapping.'),
      v.metadata({ examples: ['6a3ba7a24ea17bc9461eeacd'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_path_mapping'),
      v.description('The value will always be `shuttle_path_mapping`.'),
      v.metadata({ examples: ['shuttle_path_mapping'] }),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this mapping belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    is_path_skipped: v.pipe(
      v.boolean(),
      v.description('Whether this source path is skipped during the migration.'),
      v.metadata({ examples: [false] }),
    ),
    source: v.intersect([
      ShuttlePathMappingLocationSchema,
      v.pipe(v.any(), v.description('The source location being mapped.')),
    ]),
    target: v.optional(
      v.pipe(
        v.union([
          ShuttlePathMappingLocationSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'The destination location. `null` when the source path is skipped or\nthe job has no destination, such as an analysis job.',
        ),
        v.metadata({
          examples: [
            {
              type: 'account',
              path: '/HR Migration',
              path_id: '1234567890',
              account: { id: '123456', email: 'admin@company.box.com', name: 'Box Admin' },
              is_directory: true,
            },
          ],
        }),
      ),
    ),
  }),
  v.description(
    'A standard representation of a shuttle path mapping. A path mapping\nconnects a source location on the migrated system to a destination in Box,\nor marks the source path as skipped.',
  ),
)

export type ShuttlePathMapping = v.InferOutput<typeof ShuttlePathMappingSchema>

export const ShuttlePathMappingAccountInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('The platform-native identifier of the account.'),
          v.metadata({ examples: ['123456'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email address of the account.'),
          v.metadata({ examples: ['admin@company.box.com'] }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The account that owns an account-scoped path mapping location. Provide at\nleast one of `id` or `email`.',
  ),
)

export type ShuttlePathMappingAccountInput = v.InferOutput<
  typeof ShuttlePathMappingAccountInputSchema
>

export const ShuttlePathMappingAccountLocationInputSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('account'),
      v.description('The value will always be `account`.'),
      v.metadata({ examples: ['account'] }),
    ),
    path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The human-readable path relative to the account root.'),
      v.metadata({ examples: ['/Shared Documents'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional stable identifier of the location, when obtained from\nbrowsing.',
        ),
        v.metadata({ examples: ['sp-folder-001'] }),
      ),
    ),
    account: v.intersect([
      ShuttlePathMappingAccountInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account that owns this location. Provide at least one of `id`\nor `email`.',
        ),
      ),
    ]),
    is_directory: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description(
    'An account-scoped source location supplied when creating or updating a path\nmapping.',
  ),
)

export type ShuttlePathMappingAccountLocationInput = v.InferOutput<
  typeof ShuttlePathMappingAccountLocationInputSchema
>

export const ShuttlePathMappingAccountLocationTargetInputSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('account'),
      v.description('The value will always be `account`.'),
      v.metadata({ examples: ['account'] }),
    ),
    path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The human-readable path relative to the account root.'),
      v.metadata({ examples: ['/HR Migration'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional stable identifier of the location, when obtained from\nbrowsing.',
        ),
        v.metadata({ examples: ['1234567890'] }),
      ),
    ),
    account: v.intersect([
      ShuttlePathMappingAccountInputSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account that owns this location. Provide at least one of `id`\nor `email`.',
        ),
      ),
    ]),
  }),
  v.description(
    'An account-scoped destination location supplied when creating or updating a\npath mapping.',
  ),
)

export type ShuttlePathMappingAccountLocationTargetInput = v.InferOutput<
  typeof ShuttlePathMappingAccountLocationTargetInputSchema
>

export const ShuttlePathMappingSharedSpaceLocationInputSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('shared_space'),
      v.description('The value will always be `shared_space`.'),
      v.metadata({ examples: ['shared_space'] }),
    ),
    space: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The display name of the shared container. Required for systems with\nmultiple containers.',
        ),
        v.metadata({ examples: ['HR Team Site'] }),
      ),
    ),
    path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The human-readable path relative to the shared container.'),
      v.metadata({ examples: ['/Shared Documents'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional stable identifier of the location, when obtained from\nbrowsing.',
        ),
        v.metadata({ examples: ['sp-folder-001'] }),
      ),
    ),
    is_directory: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description(
    'A shared-container source location supplied when creating or updating a\npath mapping.',
  ),
)

export type ShuttlePathMappingSharedSpaceLocationInput = v.InferOutput<
  typeof ShuttlePathMappingSharedSpaceLocationInputSchema
>

export const ShuttlePathMappingLocationInputSchema = v.pipe(
  v.union([
    ShuttlePathMappingAccountLocationInputSchema,
    ShuttlePathMappingSharedSpaceLocationInputSchema,
  ]),
  v.description(
    'A source location supplied when creating or updating a path mapping. The\nobject shape is determined by `type`.',
  ),
)

export type ShuttlePathMappingLocationInput = v.InferOutput<
  typeof ShuttlePathMappingLocationInputSchema
>

export const ShuttlePathMappingSharedSpaceLocationTargetInputSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.literal('shared_space'),
      v.description('The value will always be `shared_space`.'),
      v.metadata({ examples: ['shared_space'] }),
    ),
    space: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The display name of the shared container. Required for systems with\nmultiple containers.',
        ),
        v.metadata({ examples: ['HR Team Site'] }),
      ),
    ),
    path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The human-readable path relative to the shared container.'),
      v.metadata({ examples: ['/HR Migration'] }),
    ),
    path_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional stable identifier of the location, when obtained from\nbrowsing.',
        ),
        v.metadata({ examples: ['1234567890'] }),
      ),
    ),
  }),
  v.description(
    'A shared-container destination location supplied when creating or updating\na path mapping.',
  ),
)

export type ShuttlePathMappingSharedSpaceLocationTargetInput = v.InferOutput<
  typeof ShuttlePathMappingSharedSpaceLocationTargetInputSchema
>

export const ShuttlePathMappingTargetLocationInputSchema = v.pipe(
  v.union([
    ShuttlePathMappingAccountLocationTargetInputSchema,
    ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
  ]),
  v.description(
    'A destination location supplied when creating or updating a path mapping.\nThe object shape is determined by `type`. Destination input does not\ninclude `is_directory`; that flag is taken from the source.',
  ),
)

export type ShuttlePathMappingTargetLocationInput = v.InferOutput<
  typeof ShuttlePathMappingTargetLocationInputSchema
>

export const ShuttlePathMappingCreateRequestSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this mapping belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    is_path_skipped: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this source path should be skipped during the migration.\nDefaults to `false`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    source: v.intersect([
      ShuttlePathMappingLocationInputSchema,
      v.pipe(v.any(), v.description('The source location to migrate from.')),
    ]),
    target: v.optional(
      v.pipe(
        v.union([
          ShuttlePathMappingTargetLocationInputSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'The destination location to migrate to. Omit or set to `null` when the\nsource path is skipped.',
        ),
        v.metadata({
          examples: [
            { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
          ],
        }),
      ),
    ),
  }),
  v.description('The request body used to create a new shuttle path mapping.'),
)

export type ShuttlePathMappingCreateRequest = v.InferOutput<
  typeof ShuttlePathMappingCreateRequestSchema
>

export const ShuttlePathMappingImportCreateRequestSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job whose path mappings are\nreplaced.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    file_id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
      ),
      v.metadata({ examples: ['12345678901'] }),
    ),
  }),
  v.description(
    "The request body used to import a shuttle job's path mappings from a\nspreadsheet already stored in Box.",
  ),
)

export type ShuttlePathMappingImportCreateRequest = v.InferOutput<
  typeof ShuttlePathMappingImportCreateRequestSchema
>

export const ShuttlePathMappingsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(ShuttlePathMappingSchema),
        v.description('A list of shuttle path mappings.'),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle path mappings.'),
)

export type ShuttlePathMappings = v.InferOutput<typeof ShuttlePathMappingsSchema>

export const ShuttlePathMappingUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        is_path_skipped: v.pipe(
          v.boolean(),
          v.description('Whether this source path should be skipped during the migration.'),
          v.metadata({ examples: [true] }),
        ),
        source: v.intersect([
          ShuttlePathMappingLocationInputSchema,
          v.pipe(v.any(), v.description('The source location to migrate from.')),
        ]),
        target: v.pipe(
          v.union([
            ShuttlePathMappingTargetLocationInputSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.description(
            'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
          ),
          v.metadata({
            examples: [
              {
                type: 'account',
                path: '/HR Migration',
                account: { email: 'admin@company.box.com' },
              },
            ],
          }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The request body used to update an existing shuttle path mapping. Only the\nfields supplied in the request body are changed. `job_id`, `id`, and `type`\nare immutable.',
  ),
)

export type ShuttlePathMappingUpdateRequest = v.InferOutput<
  typeof ShuttlePathMappingUpdateRequestSchema
>

export const ShuttleReportOutputSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the generated Box file or folder.'),
      v.metadata({ examples: ['12345678'] }),
    ),
    type: v.pipe(
      v.picklist(['file', 'folder']),
      v.description('The Box object type of the generated file or folder.'),
      v.metadata({ examples: ['file'] }),
    ),
  }),
  v.description('A reference to the generated Box file or folder.'),
)

export type ShuttleReportOutput = v.InferOutput<typeof ShuttleReportOutputSchema>

export const ShuttleReportSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the shuttle report.'),
      v.metadata({ examples: ['6a3ba8d14f2c91e8370b4d12'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_report'),
      v.description('The value will always be `shuttle_report`.'),
      v.metadata({ examples: ['shuttle_report'] }),
    ),
    run_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle run this report was generated\nfor.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1:42'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The generation status of the report. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`pending`, `processing`, `complete`, `failed`, `canceled`, and\n`unknown`. Keep polling `pending` and `processing`. Stop on\n`complete`, `failed`, `canceled`, and `unknown`. Treat any value that\nis not recognized the same as `unknown`: do not fail parsing, and do\nnot keep polling.',
      ),
      v.metadata({ examples: ['complete'] }),
    ),
    format: v.pipe(
      v.picklist(['xlsx', 'csv']),
      v.description('The output file format of the report.'),
      v.metadata({ examples: ['xlsx'] }),
    ),
    sections: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('A section included in the report.'),
              v.metadata({ examples: ['event_log'] }),
            ),
          ),
          v.minLength(1),
        ),
        v.description(
          'The sections included in the report. Echoes the sections requested on\ncreate. This is an open list whose set of values is expected to grow;\nthe currently documented values include `files_and_folders`,\n`event_log`, `transfer_overview`, `source_users`, `target_users`,\n`source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`. Omitted on\nolder reports that have no stored section list. New reports always\ninclude this field.',
        ),
        v.metadata({ examples: [['event_log', 'transfer_overview']] }),
      ),
    ),
    users_scope: v.optional(
      v.pipe(
        v.picklist(['migrated', 'all']),
        v.description('Which users are included in user-related report sections.'),
        v.metadata({ examples: ['migrated'] }),
      ),
    ),
    output: v.pipe(
      v.union([
        ShuttleReportOutputSchema,
        v.pipe(
          v.nullable(v.partial(v.strictObject({}))),
          v.description('The definition for a null schema type in OpenAPI `3.0`.'),
        ),
      ]),
      v.description(
        'The generated Box file or folder. Always present; `null` until\n`status` is `complete`.',
      ),
      v.metadata({ examples: [{ id: '12345678', type: 'file' }] }),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When report generation was requested.'),
        v.metadata({ examples: ['2026-03-15T06:35:00Z'] }),
      ),
    ),
    completed_at: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When report generation finished. Always present; `null` while\ngeneration is still in progress.',
      ),
      v.metadata({ examples: ['2026-03-15T06:36:12Z'] }),
    ),
  }),
  v.description(
    'A report generated asynchronously for a shuttle job run. Keep polling\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. The generated Box file\nor folder is `null` until generation finishes.',
  ),
)

export type ShuttleReport = v.InferOutput<typeof ShuttleReportSchema>

export const ShuttleReportCreateRequestSchema = v.pipe(
  v.object({
    run_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle run to generate a report for.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1:42'] }),
    ),
    format: v.pipe(
      v.picklist(['xlsx', 'csv']),
      v.description('The output file format of the report.'),
      v.metadata({ examples: ['xlsx'] }),
    ),
    sections: v.pipe(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A section to include in the report.'),
            v.metadata({ examples: ['event_log'] }),
          ),
        ),
        v.minLength(1),
      ),
      v.description(
        "The sections to include in the report. Must be a non-empty subset of\nthe run's `available_report_sections`. This is an open list whose set\nof values is expected to grow; the currently documented values include\n`files_and_folders`, `event_log`, `transfer_overview`, `source_users`,\n`target_users`, `source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`.",
      ),
      v.metadata({ examples: [['event_log', 'transfer_overview']] }),
    ),
    users_scope: v.pipe(
      v.optional(v.picklist(['migrated', 'all']), 'migrated'),
      v.description(
        'Which users to include in user-related report sections. Defaults to\n`migrated` when omitted.',
      ),
      v.metadata({ examples: ['migrated'] }),
    ),
  }),
  v.description(
    'The request body used to generate a report for a shuttle run. Generation\nis asynchronous: the created report is returned immediately in `pending`\nor `processing` status. Poll `GET /shuttle_reports/{shuttle_report_id}`\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. Repeating this request\nwith the same parameters reuses the existing report instead of creating\na duplicate.',
  ),
)

export type ShuttleReportCreateRequest = v.InferOutput<typeof ShuttleReportCreateRequestSchema>

export const ShuttleReportsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(v.array(ShuttleReportSchema), v.description('A list of shuttle reports.')),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle reports.'),
)

export type ShuttleReports = v.InferOutput<typeof ShuttleReportsSchema>

export const ShuttleRunSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the shuttle run, in the form\n`{job_id}:{run_number}`.',
      ),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1:42'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_run'),
      v.description('The value will always be `shuttle_run`.'),
      v.metadata({ examples: ['shuttle_run'] }),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this run belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    run_mode: v.pipe(
      v.string(),
      v.description(
        'The mode the run was started in. This is an open string whose set of\nvalues is expected to grow; the currently documented values include\n`transfer`, `simulation`, `analysis`, `scan`, and `unknown`. Clients\nshould treat any value they do not recognize as `unknown`.',
      ),
      v.metadata({ examples: ['transfer'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description(
        'The current state of the shuttle run. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`running`, `stopping`, `completed`, `completed_with_errors`, `stopped`,\n`failed`, `timed_out`, and `unknown`. Clients should treat any value\nthey do not recognize as `unknown`.',
      ),
      v.metadata({ examples: ['completed'] }),
    ),
    started_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the run started.'),
        v.metadata({ examples: ['2026-03-15T02:00:00Z'] }),
      ),
    ),
    ended_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the run ended. `null` while the run is still in progress.'),
        v.metadata({ examples: ['2026-03-15T06:30:00Z'] }),
      ),
    ),
    duration_seconds: v.optional(
      v.pipe(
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
        v.description(
          'Total duration of the run in seconds. `null` while the run is still in\nprogress.',
        ),
        v.metadata({ examples: [16200] }),
      ),
    ),
    stats: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bytes_sent: v.pipe(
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
              v.description('Bytes transferred during the run.'),
              v.metadata({ examples: [1073741824] }),
            ),
            files_sent: v.pipe(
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
              v.description('Files transferred during the run.'),
              v.metadata({ examples: [4200] }),
            ),
            folders_created: v.pipe(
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
              v.description('Folders created on the destination during the run.'),
              v.metadata({ examples: [350] }),
            ),
            is_estimated: v.pipe(
              v.boolean(),
              v.description('Whether these figures are estimates rather than final counts.'),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('Transfer statistics collected during the run.'),
      ),
    ),
    created_by: v.optional(
      v.pipe(
        v.union([
          UserBaseSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'The user who started the run. `null` for schedule- or system-initiated\nruns.',
        ),
        v.metadata({ examples: [{ id: '11446498', type: 'user' }] }),
      ),
    ),
    available_report_sections: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A report section available for this run.'),
            v.metadata({ examples: ['event_log'] }),
          ),
        ),
        v.description(
          'Report sections that can be requested for this run. This is an open\nlist whose set of values is expected to grow; the currently documented\nvalues include `files_and_folders`, `event_log`, `transfer_overview`,\n`source_users`, `target_users`, `source_collaborators`,\n`target_collaborators`, `source_collaborations`, and\n`target_collaborations`.',
        ),
        v.metadata({ examples: [['event_log', 'files_and_folders']] }),
      ),
    ),
  }),
  v.description(
    'A historical instance of a shuttle job run. A run is created each time\na job is started. Run IDs have the form `{job_id}:{run_number}`.',
  ),
)

export type ShuttleRun = v.InferOutput<typeof ShuttleRunSchema>

export const ShuttleRunsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(v.array(ShuttleRunSchema), v.description('A list of shuttle runs.')),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle runs.'),
)

export type ShuttleRuns = v.InferOutput<typeof ShuttleRunsSchema>

export const ShuttleSubjectMappingSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the shuttle subject mapping.'),
      v.metadata({ examples: ['6a3ba7b12ea17bc9461eeace'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_subject_mapping'),
      v.description('The value will always be `shuttle_subject_mapping`.'),
      v.metadata({ examples: ['shuttle_subject_mapping'] }),
    ),
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this mapping belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    discovered_subject_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier of the discovered subject this mapping applies to.\n`null` for legacy mappings created before this field was tracked.',
        ),
        v.metadata({ examples: ['6a3ba7c02ea17bc9461eeacf'] }),
      ),
    ),
    revision: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        v.description(
          'The discovery-requirements revision this mapping was resolved against.\n`null` for legacy mappings.',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    is_subject_skipped: v.pipe(
      v.boolean(),
      v.description('Whether this subject is skipped during the migration.'),
      v.metadata({ examples: [false] }),
    ),
    source: v.intersect([
      ShuttleSubjectSchema,
      v.pipe(v.any(), v.description('The source subject being mapped.')),
    ]),
    target: v.optional(
      v.pipe(
        v.union([
          ShuttleTargetSubjectSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'The Box target subject. `null` when the subject is skipped or not yet\nassigned.',
        ),
        v.metadata({
          examples: [
            { type: 'user', id: '12345678', email: 'jane.doe@company.box.com', name: 'Jane Doe' },
          ],
        }),
      ),
    ),
  }),
  v.description(
    'A standard representation of a shuttle subject mapping. A subject mapping\nconnects a discovered source subject to a Box user or group, or marks the\nsubject as skipped.',
  ),
)

export type ShuttleSubjectMapping = v.InferOutput<typeof ShuttleSubjectMappingSchema>

export const ShuttleTargetSubjectInputSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['user', 'group']),
      v.description('Whether the Box target is a user or a group.'),
      v.metadata({ examples: ['user'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The identifier of the target Box subject.'),
      v.metadata({ examples: ['12345678'] }),
    ),
  }),
  v.description('A Box user or group to map a source subject to.'),
)

export type ShuttleTargetSubjectInput = v.InferOutput<typeof ShuttleTargetSubjectInputSchema>

export const ShuttleSubjectMappingCreateRequestSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the shuttle job this mapping belongs to.'),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    discovered_subject_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the discovered subject to map.'),
      v.metadata({ examples: ['6a3ba7c02ea17bc9461eeacf'] }),
    ),
    revision: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The discovery-requirements revision to resolve against. Omit to use the\nlatest revision.',
        ),
        v.metadata({ examples: [3] }),
      ),
    ),
    is_subject_skipped: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether this subject should be skipped during the migration. Defaults\nto `false`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    target: v.optional(
      v.pipe(
        v.union([
          ShuttleTargetSubjectInputSchema,
          v.pipe(
            v.nullable(v.partial(v.strictObject({}))),
            v.description('The definition for a null schema type in OpenAPI `3.0`.'),
          ),
        ]),
        v.description(
          'The Box target to map to. Omit or set to `null` when the subject is\nskipped.',
        ),
        v.metadata({ examples: [{ type: 'user', id: '12345678' }] }),
      ),
    ),
  }),
  v.description('The request body used to create a new shuttle subject mapping.'),
)

export type ShuttleSubjectMappingCreateRequest = v.InferOutput<
  typeof ShuttleSubjectMappingCreateRequestSchema
>

export const ShuttleSubjectMappingImportCreateRequestSchema = v.pipe(
  v.object({
    job_id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the shuttle job whose subject mappings are\nreplaced.',
      ),
      v.metadata({ examples: ['6a3ba68e810d9156194530a1'] }),
    ),
    file_id: v.pipe(
      v.string(),
      v.description(
        'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
      ),
      v.metadata({ examples: ['12345678901'] }),
    ),
  }),
  v.description(
    "The request body used to import a shuttle job's subject mappings from a\nspreadsheet already stored in Box.",
  ),
)

export type ShuttleSubjectMappingImportCreateRequest = v.InferOutput<
  typeof ShuttleSubjectMappingImportCreateRequestSchema
>

export const ShuttleSubjectMappingsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(
        v.array(ShuttleSubjectMappingSchema),
        v.description('A list of shuttle subject mappings.'),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle subject mappings.'),
)

export type ShuttleSubjectMappings = v.InferOutput<typeof ShuttleSubjectMappingsSchema>

export const ShuttleSubjectMappingUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        is_subject_skipped: v.pipe(
          v.boolean(),
          v.description('Whether this subject should be skipped during the migration.'),
          v.metadata({ examples: [true] }),
        ),
        target: v.pipe(
          v.union([
            ShuttleTargetSubjectInputSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.description(
            'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
          ),
          v.metadata({ examples: [{ type: 'user', id: '12345678' }] }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The request body used to update an existing shuttle subject mapping. Only\nthe fields supplied in the request body are changed. `job_id`, `id`,\n`type`, `source`, `discovered_subject_id`, and `revision` are immutable.',
  ),
)

export type ShuttleSubjectMappingUpdateRequest = v.InferOutput<
  typeof ShuttleSubjectMappingUpdateRequestSchema
>

export const ShuttleSystemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the shuttle system.'),
      v.metadata({ examples: ['6a315c0754833bfc5df067bf'] }),
    ),
    type: v.pipe(
      v.literal('shuttle_system'),
      v.description('The value will always be `shuttle_system`.'),
      v.metadata({ examples: ['shuttle_system'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The display name of the shuttle system.'),
      v.metadata({ examples: ['BoxProd'] }),
    ),
    system_type: v.pipe(
      v.string(),
      v.description(
        'Identifies the kind of source or destination this system represents, for\nexample `box`, `windows`, `sharepoint`, or `amazon_s3`. New system types\nare added over time, so clients must tolerate values they do not\nrecognize rather than treating this as a fixed set.',
      ),
      v.metadata({ examples: ['box'] }),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description('A server-computed display label for the system.'),
        v.metadata({ examples: ['Box (Production)'] }),
      ),
    ),
    state: v.pipe(
      v.picklist(['connected', 'disconnected', 'unknown']),
      v.description('The current connection state of the shuttle system.'),
      v.metadata({ examples: ['connected'] }),
    ),
  }),
  v.description(
    'A standard representation of a shuttle system. A shuttle system describes a\nsource or destination that Shuttle can migrate content to or from, along\nwith its current connection state.',
  ),
)

export type ShuttleSystem = v.InferOutput<typeof ShuttleSystemSchema>

export const ShuttleSystemCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('The display name for the new shuttle system.'),
      v.metadata({ examples: ['NYC File Server'] }),
    ),
    system_type: v.pipe(
      v.literal('windows'),
      v.description(
        'The public system type identifier for the new shuttle system. Only\n`windows` is currently supported through the public API.',
      ),
      v.metadata({ examples: ['windows'] }),
    ),
  }),
  v.description(
    'The request body for creating a shuttle system. Only Windows agent systems\ncan be created through the public API, so `system_type` must be `windows`.',
  ),
)

export type ShuttleSystemCreateRequest = v.InferOutput<typeof ShuttleSystemCreateRequestSchema>

export const ShuttleSystemsSchema = v.pipe(
  v.intersect([
    v.object({
      entries: v.pipe(v.array(ShuttleSystemSchema), v.description('A list of shuttle systems.')),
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
          prev_marker: v.pipe(
            v.nullable(v.string()),
            v.description('The marker for the start of the previous page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVih'] }),
          ),
        }),
      ),
      v.description('The part of an API response that describes marker\nbased pagination.'),
    ),
  ]),
  v.description('A paginated list of shuttle systems.'),
)

export type ShuttleSystems = v.InferOutput<typeof ShuttleSystemsSchema>

export const ShuttleSystemUpdateRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The updated display name for the shuttle system.'),
          v.metadata({ examples: ['NYC File Server (Primary)'] }),
        ),
      }),
    ),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.description(
    'The request body for updating a shuttle system. Only the fields supplied are\nchanged.',
  ),
)

export type ShuttleSystemUpdateRequest = v.InferOutput<typeof ShuttleSystemUpdateRequestSchema>

export const BoxVersionHeaderParamsSchema = v.literal('2026.0')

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
  query: v.object({
    folder_id: v.string(),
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
    marker: v.optional(v.string()),
  }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: AutomateWorkflowsSchema,
})

export const postAutomateWorkflowsWorkflowIdStartHandler = defineHandler({
  param: v.object({ workflow_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: AutomateWorkflowStartRequestSchema,
})

export const postNotesConvertHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: NotesConvertRequestBodySchema,
  response: NotesConvertResponseSchema,
})

export const getDocumentSplitsHandler = defineHandler({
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: DocumentSplitsSchema,
})

export const postDocumentSplitsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: DocumentSplitCreateRequestSchema,
  response: DocumentSplitCreateResponseSchema,
})

export const getDocumentSplitsDocumentSplitIdHandler = defineHandler({
  param: v.object({ document_split_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: DocumentSplitSchema,
})

export const postQueryHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: QueryRequestBodySchema,
  response: QueryResultsSchema,
})

export const postQueryInsightsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: QueryInsightsRequestBodySchema,
  response: QueryInsightsSchema,
})

export const getShuttleSystemsHandler = defineHandler({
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleSystemsSchema,
})

export const postShuttleSystemsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleSystemCreateRequestSchema,
  response: ShuttleSystemSchema,
})

export const getShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: v.object({ shuttle_system_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleSystemSchema,
})

export const putShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: v.object({ shuttle_system_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleSystemUpdateRequestSchema,
  response: ShuttleSystemSchema,
})

export const deleteShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: v.object({ shuttle_system_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const postShuttleSystemsShuttleSystemIdIssueRegistrationTokenHandler = defineHandler({
  param: v.object({ shuttle_system_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleAgentCredentialsSchema,
})

export const getShuttleJobsHandler = defineHandler({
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleJobsSchema,
})

export const postShuttleJobsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleJobCreateRequestSchema,
  response: ShuttleJobSchema,
})

export const getShuttleJobsShuttleJobIdHandler = defineHandler({
  param: v.object({ shuttle_job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleJobSchema,
})

export const putShuttleJobsShuttleJobIdHandler = defineHandler({
  param: v.object({ shuttle_job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleJobUpdateRequestSchema,
  response: ShuttleJobSchema,
})

export const deleteShuttleJobsShuttleJobIdHandler = defineHandler({
  param: v.object({ shuttle_job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const postShuttleJobsShuttleJobIdStartHandler = defineHandler({
  param: v.object({ shuttle_job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleJobStartRequestSchema,
})

export const postShuttleJobsShuttleJobIdStopHandler = defineHandler({
  param: v.object({ shuttle_job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const postShuttleJobsShuttleJobIdPrepareMigrationHandler = defineHandler({
  param: v.object({ shuttle_job_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const getShuttleRunsHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleRunsSchema,
})

export const getShuttleRunsShuttleRunIdHandler = defineHandler({
  param: v.object({ shuttle_run_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleRunSchema,
})

export const getShuttleJobSchedulesHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleJobSchedulesSchema,
})

export const postShuttleJobSchedulesHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleJobScheduleCreateRequestSchema,
  response: ShuttleJobScheduleSchema,
})

export const getShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: v.object({ shuttle_job_schedule_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleJobScheduleSchema,
})

export const putShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: v.object({ shuttle_job_schedule_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleJobScheduleUpdateRequestSchema,
  response: ShuttleJobScheduleSchema,
})

export const deleteShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: v.object({ shuttle_job_schedule_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const getShuttlePathMappingsHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttlePathMappingsSchema,
})

export const postShuttlePathMappingsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttlePathMappingCreateRequestSchema,
  response: ShuttlePathMappingSchema,
})

export const getShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: v.object({ shuttle_path_mapping_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttlePathMappingSchema,
})

export const putShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: v.object({ shuttle_path_mapping_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttlePathMappingUpdateRequestSchema,
  response: ShuttlePathMappingSchema,
})

export const deleteShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: v.object({ shuttle_path_mapping_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const postShuttlePathMappingImportsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttlePathMappingImportCreateRequestSchema,
})

export const postShuttleSubjectMappingImportsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleSubjectMappingImportCreateRequestSchema,
})

export const getShuttleSubjectMappingsHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleSubjectMappingsSchema,
})

export const postShuttleSubjectMappingsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleSubjectMappingCreateRequestSchema,
  response: ShuttleSubjectMappingSchema,
})

export const getShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: v.object({ shuttle_subject_mapping_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleSubjectMappingSchema,
})

export const putShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: v.object({ shuttle_subject_mapping_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleSubjectMappingUpdateRequestSchema,
  response: ShuttleSubjectMappingSchema,
})

export const deleteShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: v.object({ shuttle_subject_mapping_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})

export const getShuttleDiscoveredSubjectsHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleDiscoveredSubjectsSchema,
})

export const getShuttlePathEntriesHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
    side: v.picklist(['source', 'target']),
    path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    path_id: v.optional(v.string()),
    account_email: v.optional(v.string()),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttlePathEntriesSchema,
})

export const getShuttleMappingErrorsHandler = defineHandler({
  query: v.object({
    job_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleMappingErrorsSchema,
})

export const getShuttleReportsHandler = defineHandler({
  query: v.object({
    run_id: v.string(),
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
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleReportsSchema,
})

export const postShuttleReportsHandler = defineHandler({
  header: v.object({ 'box-version': v.literal('2026.0') }),
  json: ShuttleReportCreateRequestSchema,
  response: ShuttleReportSchema,
})

export const getShuttleReportsShuttleReportIdHandler = defineHandler({
  param: v.object({ shuttle_report_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: ShuttleReportSchema,
})

export const getAiSessionsHandler = defineHandler({
  query: v.object({
    source: v.literal('api'),
    marker: v.optional(v.string()),
    sort: v.optional(v.picklist(['created_at', 'updated_at', 'name']), 'updated_at'),
    direction: v.optional(v.picklist(['asc', 'desc']), 'desc'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    client_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
  response: AiSessionsSchema,
})

export const deleteAiSessionsAiSessionIdHandler = defineHandler({
  param: v.object({ ai_session_id: v.string() }),
  header: v.object({ 'box-version': v.literal('2026.0') }),
})
