import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserBaseSchema = type({
  id: type('string').describe('The unique identifier for this user.'),
  type: type("'user'").describe('The value will always be `user`.'),
}).describe('A mini representation of a user, used when\nnested within another resource.')

export type UserBase = typeof UserBaseSchema.infer

export const AiSessionSchema = type({
  type: type("'ai_session'").describe('The value is always `ai_session`.'),
  id: type('string').describe(
    'The unique identifier for the AI session. This is also the A2A\n`contextId` for the conversation. Treat the value as opaque.',
  ),
  name: type('string | null').describe(
    'The display name of the AI session. Sessions created through the A2A API\nare named automatically. The value is `null` only when no name was\nrecorded.',
  ),
  source: type("'api'").describe(
    'The origin of the AI session. Currently always `api`. New values\nmay be added, so clients must tolerate values they do not recognize.',
  ),
  client_id: type('string | null').describe(
    'The OAuth client ID of the application that created the AI session, as\nshown in the Developer Console. The value is `null` if the application is\nnot known.',
  ),
  created_by: type(UserBaseSchema).and(
    type('unknown').describe('The user who created the AI session.'),
  ),
  updated_by: type(UserBaseSchema).and(
    type('unknown').describe('The user whose action last updated the AI session.'),
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the AI session was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the AI session was last updated. It advances on\neach turn of session activity, so it also serves as the most recently\nused ordering.',
  ),
}).describe(
  'A standard representation of an AI session. An AI session holds the\nconversation state for a series of interactions with a Box AI agent. Its `id`\nis the A2A context identifier for that conversation.',
)

export type AiSession = typeof AiSessionSchema.infer

export const AiSessionsSchema = type(
  type({
    entries: type(AiSessionSchema)
      .array()
      .describe('A list of AI sessions. The list is empty when there are no results.'),
    limit: 'unknown',
    next_marker: 'unknown',
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of AI sessions.')

export type AiSessions = typeof AiSessionsSchema.infer

export const UserMiniSchema = type(UserBaseSchema)
  .and(
    type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The display name of this user.'),
      'login?': type('string.email').describe('The primary email address of this user.'),
    }),
  )
  .describe(
    'A mini representation of a user, as can be returned when nested within other\nresources.',
  )

export type UserMini = typeof UserMiniSchema.infer

export const AutomateWorkflowReferenceSchema = type({
  id: type('string').describe('The identifier for the Automate workflow instance.'),
  type: type("'workflow'").describe('The object type.'),
  'name?': type('string').describe('The display name for the Automate workflow.'),
}).describe('A reference to an Automate workflow.')

export type AutomateWorkflowReference = typeof AutomateWorkflowReferenceSchema.infer

export const AutomateWorkflowActionSchema = type({
  id: type('string').describe('The identifier for the Automate action.'),
  type: type("'workflow_action'").describe('The object type for this workflow action wrapper.'),
  action_type: type("'run_workflow'").describe(
    'The type that defines the behavior of this action.',
  ),
  'description?': type('string').describe('A human-readable description of the workflow action.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the action was last updated.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user that created the action.'),
  ),
  'updated_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user that last updated the action.'),
  ),
  workflow: AutomateWorkflowReferenceSchema,
}).describe('An Automate action that can start a workflow.')

export type AutomateWorkflowAction = typeof AutomateWorkflowActionSchema.infer

export const AutomateWorkflowsSchema = type(
  type({
    'entries?': type(AutomateWorkflowActionSchema)
      .array()
      .describe('Workflow actions available for manual start.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A list of Automate workflow actions.')

export type AutomateWorkflows = typeof AutomateWorkflowsSchema.infer

export const AutomateWorkflowStartRequestSchema = type({
  workflow_action_id: type('string').describe(
    'The callable action ID used to trigger the selected workflow.',
  ),
  file_ids: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('The files to process with the selected workflow.'),
}).describe('Request body to start an Automate workflow.')

export type AutomateWorkflowStartRequest = typeof AutomateWorkflowStartRequestSchema.infer

export const ClientErrorSchema = type({
  'type?': type("'error'").describe('The value will always be `error`.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status of the response.',
  ),
  'code?': type
    .enumerated(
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
    )
    .describe('A Box-specific error code.'),
  'message?': type('string').describe('A short message describing the error.'),
  'context_info?': type(type({ '[string]': 'unknown' }))
    .or('null')
    .describe(
      'A free-form object that contains additional context\nabout the error. The possible fields are defined on\na per-endpoint basis. `message` is only one example.',
    ),
  'help_url?': type('string').describe(
    'A URL that links to more information about why this error occurred.',
  ),
  'request_id?': type('string').describe(
    'A unique identifier for this response, which can be used\nwhen contacting Box support.',
  ),
}).describe('A generic error.')

export type ClientError = typeof ClientErrorSchema.infer

export const DocumentFailuresSchema = type({
  errors: type('string[]').describe('A list of errors that occurred during the document job.'),
  warnings: type('string[]').describe('A list of warnings that occurred during the document job.'),
}).describe('Errors and warnings that occurred during a document job.')

export type DocumentFailures = typeof DocumentFailuresSchema.infer

export const FileReferenceSchema = type({
  type: type("'file'").describe('The value will always be `file`.'),
  id: type('string').describe('ID of the file.'),
}).describe('File reference.')

export type FileReference = typeof FileReferenceSchema.infer

export const DocumentSplitPageRangeSchema = type({
  start: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The first page (inclusive) included in this slice.'),
  end: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The last page (inclusive) included in this slice.'),
  '+': 'reject',
}).describe('An inclusive page range used to define one slice of a manual Document Split job.')

export type DocumentSplitPageRange = typeof DocumentSplitPageRangeSchema.infer

export const DocumentSplitCreateRequestManualSchema = type({
  split_type: type("'manual'").describe('Discriminator. Must be `manual` for this variant.'),
  'version?': type("'v_1'").describe(
    'The version of the manual split input format. Omitted or `v_1` is the\nlegacy `split_definition` format. Existing clients may omit this field.',
  ),
  split_definition: type(type(DocumentSplitPageRangeSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'Page ranges that define the split. Each entry produces one output file\ncontaining the inclusive page range `[start, end]`.',
    ),
}).describe(
  'Validation rules for creating a Document Split job using caller-supplied page\nranges.',
)

export type DocumentSplitCreateRequestManual = typeof DocumentSplitCreateRequestManualSchema.infer

export const DocumentSplitPageSelectionSinglePageSchema = type({
  type: type("'single_page'").describe('Discriminator. Must be `single_page` for this variant.'),
  page: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('A single page number to include.'),
  '+': 'reject',
}).describe('A page selection segment that includes a single page from the source\ndocument.')

export type DocumentSplitPageSelectionSinglePage =
  typeof DocumentSplitPageSelectionSinglePageSchema.infer

export const DocumentSplitPageSelectionPageRangeSchema = type({
  type: type("'page_range'").describe('Discriminator. Must be `page_range` for this variant.'),
  start: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The first page (inclusive) included in this segment.'),
  end: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  ).describe('The last page (inclusive) included in this segment.'),
  '+': 'reject',
}).describe(
  'A page selection segment that includes an inclusive page range from the\nsource document.',
)

export type DocumentSplitPageSelectionPageRange =
  typeof DocumentSplitPageSelectionPageRangeSchema.infer

export const DocumentSplitPageSelectionSegmentSchema = type(
  DocumentSplitPageSelectionSinglePageSchema,
)
  .or(DocumentSplitPageSelectionPageRangeSchema)
  .describe(
    'A single page segment within a page selection item. The `type` field\nidentifies whether the segment is a single page or an inclusive page range.',
  )

export type DocumentSplitPageSelectionSegment = typeof DocumentSplitPageSelectionSegmentSchema.infer

export const DocumentSplitPageSelectionItemSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Optional name for the output file (without extension). When omitted the\nsystem generates a sequential name based on the source file name.',
    ),
  segments: type(type(DocumentSplitPageSelectionSegmentSchema).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'An ordered list of page segments to include in this output file. Each\nsegment specifies either a single page or a contiguous page range.',
    ),
}).describe(
  'A single output file definition within a page selection request. Each item\nproduces one PDF containing the pages specified by its segments array.',
)

export type DocumentSplitPageSelectionItem = typeof DocumentSplitPageSelectionItemSchema.infer

export const DocumentSplitPageSelectionSchema = type(
  type(DocumentSplitPageSelectionItemSchema).array(),
)
  .and(type('unknown[] >= 1'))
  .describe(
    'Defines a non-sequential page selection for a Document Split job. Each item\nin the array produces one output PDF assembled from the declared page\nsegments.',
  )

export type DocumentSplitPageSelection = typeof DocumentSplitPageSelectionSchema.infer

export const DocumentSplitCreateRequestPageSelectionSchema = type({
  split_type: type("'page_selection'").describe(
    'Discriminator. Must be `page_selection` for this variant.',
  ),
  'version?': type("'v_2'").describe(
    'The version of the page selection input format. Optional. When provided\nmust be `v_2`.',
  ),
  page_selection: DocumentSplitPageSelectionSchema,
}).describe(
  'Validation rules for creating a Document Split job using non-linear page\nselections. Each item produces one output file from the declared page\nsegments.',
)

export type DocumentSplitCreateRequestPageSelection =
  typeof DocumentSplitCreateRequestPageSelectionSchema.infer

export const DocumentSplitCreateRequestSmartSchema = type({
  split_type: type("'smart'").describe('Discriminator. Must be `smart` for this variant.'),
  prompt: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('A natural language prompt that guides automatic page range detection.'),
}).describe(
  'Validation rules for creating a Document Split job using Box-generated page\nranges guided by a caller-supplied prompt.',
)

export type DocumentSplitCreateRequestSmart = typeof DocumentSplitCreateRequestSmartSchema.infer

export const DocumentSplitCreateRequestTypeSchema = type(
  type(DocumentSplitCreateRequestManualSchema).or(DocumentSplitCreateRequestPageSelectionSchema),
)
  .or(DocumentSplitCreateRequestSmartSchema)
  .describe('Validation rules for the supported Document Split create request types.')

export type DocumentSplitCreateRequestType = typeof DocumentSplitCreateRequestTypeSchema.infer

export const DocumentSplitOutputSchema = type({
  'generated_files?': type(FileReferenceSchema)
    .array()
    .describe('References to the files that were created by the split.'),
  'split_definition?': type(type(DocumentSplitPageRangeSchema).array())
    .or('null')
    .describe(
      'The page ranges that Box produced for a `smart` split. Each entry\ncorresponds to one generated file with the inclusive page range\n`[start, end]`. Omitted or `null` for `manual` splits, where the\ncaller-supplied ranges are available in `split_input.split_definition`.\nOmitted for `page_selection` splits, where the caller-supplied page\nlayout is available in `split_input.page_selection`.',
    ),
}).describe('The set of files produced by a completed Document Split job.')

export type DocumentSplitOutput = typeof DocumentSplitOutputSchema.infer

export const FolderReferenceSchema = type({
  type: type("'folder'").describe('The value will always be `folder`.'),
  id: type('string').describe('ID of the folder.'),
}).describe('Folder reference.')

export type FolderReference = typeof FolderReferenceSchema.infer

export const EnterpriseReferenceSchema = type({
  id: type('string').describe('The unique identifier for this enterprise.'),
  type: type("'enterprise'").describe('The value will always be `enterprise`.'),
}).describe('A reference to an enterprise, used when\nnested within another resource.')

export type EnterpriseReference = typeof EnterpriseReferenceSchema.infer

export const DocumentSplitFailuresSchema = DocumentFailuresSchema.describe(
  'Errors and warnings that occurred during a Document Split job.',
)

export type DocumentSplitFailures = typeof DocumentSplitFailuresSchema.infer

export const DocumentSplitSchema = type({
  id: type('string').describe('The unique identifier for the Document Split job.'),
  type: type("'document_split'").describe('The value will always be `document_split`.'),
  source_file: type(FileReferenceSchema).and(type('unknown').describe('The file to split.')),
  status: type("'submitted' | 'completed' | 'failed' | 'completed_with_error'").describe(
    'The current state of the Document Split job.',
  ),
  split_input: type(DocumentSplitCreateRequestTypeSchema).and(
    type('unknown').describe(
      'The caller-supplied input that was used to perform the split. The\nshape mirrors the request: for a `manual` split, `split_input`\ncontains `split_type` and `split_definition`; for a `page_selection`\nsplit, `split_input` contains `split_type` and `page_selection`; for\na `smart` split, `split_input` contains `split_type` and the\ncaller-supplied `prompt`. For smart splits, the page ranges that Box\nproduced are exposed under `output.split_definition`.',
    ),
  ),
  'output?': type(DocumentSplitOutputSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe('The result of the Document Split job. `null` until the job has produced\noutput.'),
  destination_folder: type(FolderReferenceSchema).and(
    type('unknown').describe('The folder that received the generated files.'),
  ),
  input_source: type("'api' | 'box' | 'relay' | 'salesforce'").describe(
    'The system that initiated the request, used for analytics and\ntraceability.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Document Split job was created.'),
  'created_by?': type(UserMiniSchema).and(
    type('unknown').describe('The user who created the Document Split job.'),
  ),
  'enterprise?': type(EnterpriseReferenceSchema).and(
    type('unknown').describe('The enterprise that owns the Document Split job.'),
  ),
  'failures?': type(DocumentSplitFailuresSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'Errors and warnings that occurred during the document split. `null` when\nno failures were recorded.',
    ),
  'external_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'An optional identifier supplied by the caller when the Document Split\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
    ),
}).describe(
  'A standard representation of a Document Split job. The job represents a\nrequest to split a paginated source document into multiple files based on\neither a manual set of page ranges, a non-linear page selection, or a\nsmart prompt-driven analysis.',
)

export type DocumentSplit = typeof DocumentSplitSchema.infer

export const DocumentSplitCreateRequestSchema = type({
  source_file_id: type('string').describe('The ID of the source file to split.'),
  destination_folder_id: type('string').describe(
    'The ID of the folder where the resulting files will be uploaded.',
  ),
  input_source: type("'api' | 'box' | 'relay' | 'salesforce'").describe(
    'The system that initiated the request, used for analytics and\ntraceability.',
  ),
  split_input: DocumentSplitCreateRequestTypeSchema,
  'external_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'An optional identifier supplied by the caller for this Document Split job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
    ),
}).describe(
  'The request body for creating a Document Split job. The `split_input`\nproperty carries the caller-supplied input that determines how the split\nis performed.',
)

export type DocumentSplitCreateRequest = typeof DocumentSplitCreateRequestSchema.infer

export const DocumentSplitCreateResponseSchema = type({
  type: type("'document_split'").describe('The value will always be `document_split`.'),
  id: type('string').describe('The unique identifier of the created Document Split job.'),
}).describe(
  'A reference to a newly created Document Split job. Returned when a Document\nSplit job is accepted for asynchronous processing. Clients can poll the\nfull job representation using this ID.',
)

export type DocumentSplitCreateResponse = typeof DocumentSplitCreateResponseSchema.infer

export const DocumentSplitsSchema = type(
  type({
    'entries?': type(DocumentSplitSchema).array().describe('A list of Document Split jobs.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of Document Split jobs.')

export type DocumentSplits = typeof DocumentSplitsSchema.infer

export const NotesConvertRequestBodySchema = type({
  content: type('string')
    .narrow((data, ctx) => [...data].length <= 1048576 || ctx.mustBe('at most 1048576 characters'))
    .describe(
      'The content to convert to a note. See the `content_format` field for supported formats.',
    ),
  content_format: type("'markdown'").describe('Format of the content to convert.'),
  parent: FolderReferenceSchema,
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 247 || ctx.mustBe('at most 247 characters'))
    .describe('The name for the created note. The `.boxnote` extension is appended automatically.'),
  '+': 'reject',
}).describe('Request body for converting source content into a Box Note file.')

export type NotesConvertRequestBody = typeof NotesConvertRequestBodySchema.infer

export const NotesConvertResponseSchema = type({
  type: type("'file'").describe('The Box resource type; always `file` for a Box file.'),
  id: type('string').describe('Box file ID of the created `.boxnote` file.'),
  '+': 'reject',
}).describe('Identifies the created Box Note file.')

export type NotesConvertResponse = typeof NotesConvertResponseSchema.infer

export const QueryAncestorReferenceSchema = type({
  id: type('string').describe('The unique identifier of the ancestor entity.'),
  type: type('string').describe('The type of the ancestor entity. Possible value: folder.'),
  '+': 'reject',
}).describe(
  'A reference to an ancestor entity used to restrict query results to that\nentity and its recursive descendants.',
)

export type QueryAncestorReference = typeof QueryAncestorReferenceSchema.infer

export const QueryInsightMetricResultSchema = type({
  type: type('string').describe('The metric type that was computed.'),
  values: type({ '[string]': 'number' }).describe(
    'The computed metric result(s), keyed by the metric function (for example\n`sum`, `avg`, `min`, `max`, or `count`).',
  ),
  '+': 'reject',
}).describe(
  'The computed result for a single metric, including the metric type and its\ncomputed value(s).',
)

export type QueryInsightMetricResult = typeof QueryInsightMetricResultSchema.infer

export const QueryInsightEntrySchema = type({
  key: type('string[]').describe(
    'The grouping key values associated with the entry. Contains one value per\n`group_by` field for `group` entries, and is empty for `overall` and\n`other` entries.',
  ),
  type: type("'group' | 'overall' | 'other'").describe(
    'The type of insight entry, indicating how the associated metrics are\naggregated.',
  ),
  metrics: type({ '[string]': QueryInsightMetricResultSchema }).describe(
    'A map of metric aliases to their computed results. For `other` entries, the\ncount is reported under the `totalCountBeyondTopGroups` key.',
  ),
  '+': 'reject',
}).describe(
  'A single computed insight entry, containing its grouping keys (if applicable)\nand the computed metrics.',
)

export type QueryInsightEntry = typeof QueryInsightEntrySchema.infer

export const QueryInsightsSchema = type({
  insights: type(QueryInsightEntrySchema)
    .array()
    .describe(
      'The list of computed insight entries. Each entry corresponds to a group,\nthe overall dataset, or the aggregate of groups outside the top results.',
    ),
  '+': 'reject',
}).describe('The computed results of an insights request, as a list of insight entries.')

export type QueryInsights = typeof QueryInsightsSchema.infer

export const QueryInsightsGroupBySchema = type({
  field: type('string').describe(
    'The fully qualified field name to group by. Supports metadata and item\nproperties.',
  ),
  'bucket_limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 10',
  ).describe('The maximum number of buckets to return for the grouping. Defaults to `5`.'),
  '+': 'reject',
}).describe(
  'Defines a single grouping criterion for an insights request. Currently only a\nsingle grouping field is supported.',
)

export type QueryInsightsGroupBy = typeof QueryInsightsGroupBySchema.infer

export const QueryInsightsMetricDefinitionSchema = type({
  type: type("'sum' | 'avg' | 'min' | 'max' | 'count'").describe(
    'The aggregation function to apply.',
  ),
  field: type('string').describe('The fully qualified field name on which the metric is computed.'),
  '+': 'reject',
}).describe(
  'Defines a single metric to compute, including the aggregation function and the\nfield it is applied to.',
)

export type QueryInsightsMetricDefinition = typeof QueryInsightsMetricDefinitionSchema.infer

export const QueryInsightsRequestBodySchema = type({
  query: type({
    predicate: type('string').describe(
      'A logical expression used to filter the dataset prior to metric\ncomputation, similar to an SQL `WHERE` clause. May include\nnamed parameters referenced as `:placeholder`.',
    ),
    'params?': type({ '[string]': 'unknown' }).describe(
      'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
    ),
    'ancestors?': type(QueryAncestorReferenceSchema)
      .array()
      .describe(
        'Restricts results to items contained within any of the specified\nancestors. The user must have access to every listed ancestor. When\nomitted, insights are computed across all accessible items.',
      ),
    'group_by?': type(QueryInsightsGroupBySchema)
      .array()
      .describe(
        'Defines how data is grouped for insights computation. Currently only a\nsingle grouping field is supported.',
      ),
    '+': 'reject',
  }).describe(
    'The filtering and grouping definition. Filters are applied first, followed\nby grouping, before metrics are computed.',
  ),
  metrics: type({ '[string]': QueryInsightsMetricDefinitionSchema }).describe(
    'A map of user-defined metric aliases to their definitions. A maximum of 10\nmetrics may be defined. Each alias must be a unique, non-empty string of up\nto 256 characters, containing only letters, digits, `_`, `-`, or `.`, and\nmust not start with a digit, `_`, `-`, or `.`. May be empty to request\nonly a total count.',
  ),
  '+': 'reject',
}).describe(
  'Request body describing the filtering, grouping, and metrics for an insights\ncomputation.',
)

export type QueryInsightsRequestBody = typeof QueryInsightsRequestBodySchema.infer

export const QueryOrderBySchema = type({
  field_key: type('string').describe('The fully qualified field key to sort by.'),
  direction: type("'asc' | 'desc'").describe('The direction in which results are ordered.'),
  '+': 'reject',
}).describe(
  'A single sorting criterion applied to the query result set. Multiple criteria\nare applied sequentially in the order specified.',
)

export type QueryOrderBy = typeof QueryOrderBySchema.infer

export const QueryRequestBodySchema = type({
  query: type({
    predicate: type('string').describe(
      'A logical expression used to filter the dataset, similar to an SQL\n`WHERE` clause. May include named parameters referenced as\n`:placeholder`.',
    ),
    'params?': type({ '[string]': 'unknown' }).describe(
      'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
    ),
    'ancestors?': type(QueryAncestorReferenceSchema)
      .array()
      .describe(
        'Restricts results to the specified ancestor entities and their\nrecursive descendants. The user must have read access to every listed\nancestor.',
      ),
    '+': 'reject',
  }).describe(
    'The query definition, including the filtering predicate and its optional\nparameters and ancestor restrictions.',
  ),
  'order_by?': type(QueryOrderBySchema)
    .array()
    .describe(
      'The sorting criteria for the result set. Entries are applied sequentially\nto define multi-level sorting.',
    ),
  'limit?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  ).describe('The maximum number of results to return. Defaults to `50` when not\nprovided.'),
  'fields?': type('string[]').describe(
    'Controls which additional fields are included in each result entry. Each\nvalue must be one of: a fully qualified item field key (for example\n`box:item:name`), a metadata template key to hydrate the full template (for\nexample `enterprise_12345678:project`), or a specific metadata template\nfield key to hydrate a single field from the template (for example\n`enterprise_12345678:project:name`). When omitted, entries include only the\nitem type and identifier.',
  ),
  'marker?': type('string').describe(
    'An opaque token returned from a previous response, used to continue\nretrieval. When provided, all other request parameters must exactly match\nthose of the original request.',
  ),
  '+': 'reject',
}).describe(
  'Request body describing the query to run, including the filtering predicate,\noptional sorting, pagination, and the fields to return for each result.',
)

export type QueryRequestBody = typeof QueryRequestBodySchema.infer

export const QueryResultEntrySchema = type({
  id: type('string').describe('The unique identifier of the matching item.'),
  type: type('string').describe('The type of the matching item.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['id', 'type'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe(
    'A single item matching the query. Always includes the item `type` and `id`.\nIf a `fields` parameter was specified in the request, then additional item\nand/or metadata fields will be provided.',
  )

export type QueryResultEntry = typeof QueryResultEntrySchema.infer

export const QueryResultsSchema = type({
  entries: type(QueryResultEntrySchema)
    .array()
    .describe('The list of items matching the query predicate.'),
  next_marker: type('string | null').describe(
    'The marker for the start of the next page of results. When `null`, there\nare no further results available.',
  ),
  limit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The limit that was used for this request. This will be the same as the limit query \nparameter unless that value exceeded the maximum value allowed.',
  ),
  '+': 'reject',
}).describe(
  'A paginated list of items matching the query, using milestone-based marker\npagination.',
)

export type QueryResults = typeof QueryResultsSchema.infer

export const ShuttleAgentCredentialsSchema = type({
  registration_token: type('string').describe(
    'The installation token to paste into the Windows agent installer to\nregister the agent.',
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the registration token expires and can no longer be used.'),
}).describe(
  'The installation credentials issued for a Windows shuttle system. The\nregistration token is pasted into the Windows agent installer to register\nthe agent with its system.',
)

export type ShuttleAgentCredentials = typeof ShuttleAgentCredentialsSchema.infer

export const ShuttleSubjectRoleSchema = type(
  "'owner' | 'creator' | 'updater' | 'namespace_account' | 'sharee' | 'account_holder' | 'unknown'",
).describe('A role a source subject holds on the source system.')

export type ShuttleSubjectRole = typeof ShuttleSubjectRoleSchema.infer

export const ShuttleSubjectSchema = type({
  type: type("'user' | 'group'").describe('Whether this subject is a user or a group.'),
  'id?': type('string | null').describe(
    'The platform-native identifier of the subject. `null` when the system\ndoes not provide one.',
  ),
  'email?': type('string | null').describe(
    'The email address of the subject. `null` when unknown.',
  ),
  'name?': type('string | null').describe('The display name of the subject. `null` when unknown.'),
  'roles?': type(type(ShuttleSubjectRoleSchema).array())
    .or('null')
    .describe('Roles this subject holds on the source. `null` when no roles are known.'),
}).describe('A subject discovered on the source migration system, such as a user or\ngroup.')

export type ShuttleSubject = typeof ShuttleSubjectSchema.infer

export const ShuttleTargetSubjectSchema = type({
  type: type("'user' | 'group'").describe('Whether the Box target is a user or a group.'),
  'id?': type('string | null').describe(
    'The Box user or group ID. `null` when the mapping was not created\nthrough this API and is identified by email (user) or name (group)\ninstead. Skip is represented by `target: null`, not a missing `id`.\nCreate and update always send `id`.',
  ),
  'email?': type('string | null').describe('The email address of the target. `null` when unknown.'),
  'name?': type('string | null').describe('The display name of the target. `null` when unknown.'),
}).describe('A Box user or group that a source subject is mapped to.')

export type ShuttleTargetSubject = typeof ShuttleTargetSubjectSchema.infer

export const ShuttleDiscoveredSubjectSchema = type({
  id: type('string').describe('The unique identifier for the discovered subject.'),
  type: type("'shuttle_discovered_subject'").describe(
    'The value will always be `shuttle_discovered_subject`.',
  ),
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this subject belongs to.',
  ),
  revision: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The scan revision this discovered subject belongs to.',
  ),
  source: type(ShuttleSubjectSchema).and(
    type('unknown').describe('The source subject as discovered.'),
  ),
  'suggested_target?': type(ShuttleTargetSubjectSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'A suggested Box target inferred during the scan. `null` when no\nsuggestion was made.',
    ),
}).describe(
  'A subject discovered on the source system during a scan, with an optional\nsuggested Box target.',
)

export type ShuttleDiscoveredSubject = typeof ShuttleDiscoveredSubjectSchema.infer

export const ShuttleDiscoveredSubjectsSchema = type(
  type({
    entries: type(ShuttleDiscoveredSubjectSchema)
      .array()
      .describe('A list of discovered subjects.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of subjects discovered on the source system.')

export type ShuttleDiscoveredSubjects = typeof ShuttleDiscoveredSubjectsSchema.infer

export const ShuttleJobPermissionConflictStrategySchema = type(
  "'preserve_structure_restrict_sharing' | 'preserve_structure_expand_sharing' | 'preserve_sharing_modify_structure' | 'warn_permissions_conflicts'",
).describe('The strategy used to resolve permission conflicts.')

export type ShuttleJobPermissionConflictStrategy =
  typeof ShuttleJobPermissionConflictStrategySchema.infer

export const ShuttleJobSchema = type({
  id: type('string').describe('The unique identifier for the shuttle job.'),
  type: type("'shuttle_job'").describe('The value will always be `shuttle_job`.'),
  name: type('string').describe('The human-readable name of the shuttle job.'),
  'comment?': type('string | null').describe(
    'An optional free-form comment describing the shuttle job.',
  ),
  job_type: type("'transfer' | 'analysis'").describe('The type of work the shuttle job performs.'),
  state: type('string').describe(
    'The current state of the shuttle job. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`created`, `started`, `stopped`, `completed`, `failed`, `invalid`, and\n`unknown`. Clients should treat any value they do not recognize as\n`unknown`.',
  ),
  mapping_state: type('string').describe(
    'The current mapping-preparation state of the job. This is an open string\nwhose set of values is expected to grow; the currently documented values\ninclude `awaiting_path_mapping`, `importing_paths`,\n`paths_import_rejected`, `paths_invalid`, `paths_ready`,\n`scanning_source`, `source_scan_failed`, `source_scan_out_of_date`,\n`awaiting_subject_mapping`, `importing_subjects`,\n`subjects_import_rejected`, `mapping_complete`, `building_map`,\n`map_build_failed`, `map_out_of_date`, and `ready`.\n`paths_import_rejected` means the last path-mapping spreadsheet was\nrejected or failed and the path mappings have not been changed since;\nit clears on the next import or the next manual path-mapping change.\n`subjects_import_rejected` means the last subject-mapping spreadsheet\nwas rejected or failed and the subject mappings have not been changed\nsince; it clears on the next import or the next manual subject-mapping\nchange.',
  ),
  source_system: type({
    type: type("'shuttle_system'").describe('The value will always be `shuttle_system`.'),
    id: type('string').describe('The unique identifier for the source system.'),
    name: type('string').describe('The human-readable name of the source system.'),
  }).describe('The source system the shuttle job migrates content from.'),
  'account_mapping?': type({
    is_enabled: type('boolean').describe('Whether account mapping is enabled for the shuttle job.'),
    'permission_conflict_strategy?': type(ShuttleJobPermissionConflictStrategySchema)
      .or(
        type(type({ '+': 'reject' }))
          .or('null')
          .describe('The definition for a null schema type in OpenAPI `3.0`.'),
      )
      .describe('The strategy used to resolve permission conflicts. `null` when\nunset.'),
    'are_external_shares_mapped?': type('boolean').describe(
      'Whether external shares are mapped during the migration.',
    ),
    'are_permissions_mapped?': type('boolean').describe(
      'Whether permissions are mapped during the migration.',
    ),
  }).describe(
    'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
  ),
  'tags?': type(type('string').describe('A single tag associated with the shuttle job.'))
    .array()
    .describe('A list of free-form tags associated with the shuttle job.'),
  'settings?': type({
    'bandwidth_limit_bytes_per_sec?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.'),
    'are_deletions_mirrored?': type('boolean').describe(
      'Whether deletions in the source system are mirrored in Box.',
    ),
    'are_file_versions_synced?': type('boolean').describe(
      'Whether prior file versions are synced during the migration.',
    ),
    'max_file_versions?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('The maximum number of file versions to sync. `null` when unlimited.'),
    'is_overwrite_enabled?': type('boolean').describe(
      'Whether existing files in Box are overwritten.',
    ),
    'are_completed_mappings_skipped_on_rerun?': type('boolean').describe(
      'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
    ),
    'is_content_scanning_enabled?': type('boolean').describe(
      'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
    ),
    'include_shared_source_folders?': type('boolean').describe(
      'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
    ),
    'include_shared_destination_folders?': type('boolean').describe(
      'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
    ),
  }).describe('The tunable settings that control how the shuttle job runs.'),
}).describe(
  'A standard representation of a shuttle job. A shuttle job describes a\nmigration of content from a source system into Box, including its current\nstate, mapping-preparation state, and mapping configuration.',
)

export type ShuttleJob = typeof ShuttleJobSchema.infer

export const ShuttleJobCreateRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The human-readable name of the shuttle job.'),
  job_type: type("'transfer' | 'analysis'").describe('The type of work the shuttle job performs.'),
  source_system_id: type('string').describe(
    'The unique identifier of the source system to migrate from.',
  ),
  'comment?': type('string').describe('An optional free-form comment describing the shuttle job.'),
  'tags?': type(type('string').describe('A single tag associated with the shuttle job.'))
    .array()
    .describe('A list of free-form tags associated with the shuttle job.'),
  'account_mapping?': type({
    'is_enabled?': type('boolean').describe(
      'Whether account mapping is enabled for the shuttle job. Defaults to\n`false` when `account_mapping` is omitted on create.',
    ),
    'permission_conflict_strategy?': type(ShuttleJobPermissionConflictStrategySchema)
      .or(
        type(type({ '+': 'reject' }))
          .or('null')
          .describe('The definition for a null schema type in OpenAPI `3.0`.'),
      )
      .describe('The strategy used to resolve permission conflicts. `null` when\nunset.'),
    'are_external_shares_mapped?': type('boolean').describe(
      'Whether external shares are mapped during the migration.',
    ),
    'are_permissions_mapped?': type('boolean').describe(
      'Whether permissions are mapped during the migration.',
    ),
  }).describe(
    'The account mapping configuration that controls how source identities\nand permissions are translated into Box. When this object is omitted,\nthe job is created with `is_enabled` set to `false`.',
  ),
  'settings?': type({
    'bandwidth_limit_bytes_per_sec?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.'),
    'are_deletions_mirrored?': type('boolean').describe(
      'Whether deletions in the source system are mirrored in Box.',
    ),
    'are_file_versions_synced?': type('boolean').describe(
      'Whether prior file versions are synced during the migration.',
    ),
    'max_file_versions?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('The maximum number of file versions to sync. `null` when unlimited.'),
    'is_overwrite_enabled?': type('boolean').describe(
      'Whether existing files in Box are overwritten.',
    ),
    'are_completed_mappings_skipped_on_rerun?': type('boolean').describe(
      'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
    ),
    'is_content_scanning_enabled?': type('boolean').describe(
      'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
    ),
    'include_shared_source_folders?': type('boolean').describe(
      'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
    ),
    'include_shared_destination_folders?': type('boolean').describe(
      'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
    ),
  }).describe('The tunable settings that control how the shuttle job runs.'),
}).describe('The request body used to create a new shuttle job.')

export type ShuttleJobCreateRequest = typeof ShuttleJobCreateRequestSchema.infer

export const ShuttleJobsSchema = type(
  type({ entries: type(ShuttleJobSchema).array().describe('A list of shuttle jobs.') }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle jobs.')

export type ShuttleJobs = typeof ShuttleJobsSchema.infer

export const ShuttleJobScheduleTriggerByTimeSchema = type({
  type: type("'by_time'").describe('The value will always be `by_time`.'),
  start_at: type('string')
    .and(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)
    .describe(
      'The local wall-clock time when the schedule should first start a\nrun, without an offset or `Z` suffix. Combined with `time_zone` to\ndetermine the instant, including DST.',
    ),
  time_zone: type('string').describe(
    'The IANA time zone that gives `start_at` its calendar meaning (for\nexample `America/Los_Angeles`). Recurrence and DST transitions are\nevaluated in this zone.',
  ),
  repeat: type("'none' | 'daily' | 'weekly' | 'weekdays' | 'weekends'").describe(
    'How often the schedule repeats after `start_at`.',
  ),
}).describe(
  'A time-based trigger that starts the schedule at a wall-clock time and\noptionally repeats.',
)

export type ShuttleJobScheduleTriggerByTime = typeof ShuttleJobScheduleTriggerByTimeSchema.infer

export const ShuttleJobScheduleTriggerByJobSchema = type({
  type: type("'by_job'").describe('The value will always be `by_job`.'),
  triggered_by_job_id: type('string').describe(
    'The unique identifier of the shuttle job whose run starts this\nschedule.',
  ),
  last_run_condition: type("'always' | 'on_success' | 'on_finish'").describe(
    'When this schedule should start a run relative to the last run of\nthe triggering job.',
  ),
}).describe(
  "A job-based trigger that starts this schedule after another shuttle\njob's run meets a condition.",
)

export type ShuttleJobScheduleTriggerByJob = typeof ShuttleJobScheduleTriggerByJobSchema.infer

export const ShuttleJobScheduleTriggerSchema = type(ShuttleJobScheduleTriggerByTimeSchema)
  .or(ShuttleJobScheduleTriggerByJobSchema)
  .describe(
    'When a shuttle job schedule should start a run. Exactly one trigger\nvariant is present, discriminated by `type`.',
  )

export type ShuttleJobScheduleTrigger = typeof ShuttleJobScheduleTriggerSchema.infer

export const ShuttleJobScheduleSchema = type({
  id: type('string').describe('The unique identifier for the shuttle job schedule.'),
  type: type("'shuttle_job_schedule'").describe('The value will always be `shuttle_job_schedule`.'),
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this schedule belongs to.',
  ),
  state: type("'enabled' | 'paused'").describe('Whether the schedule is active.'),
  run_mode: type("'transfer' | 'simulation' | 'analysis'").describe(
    'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
  ),
  'description?': type('string | null').describe(
    'An optional human-readable description of the schedule.',
  ),
  'last_attempt_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the schedule last attempted to start a run. `null` when the\nschedule has never started a run.',
    ),
  trigger: ShuttleJobScheduleTriggerSchema,
}).describe(
  "A schedule that starts runs of a shuttle job. A schedule is either\ntime-based or triggered by another job's run. Schedules cannot start a\nrun in `scan` mode.",
)

export type ShuttleJobSchedule = typeof ShuttleJobScheduleSchema.infer

export const ShuttleJobScheduleCreateRequestSchema = type({
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this schedule belongs to.',
  ),
  run_mode: type("'transfer' | 'simulation' | 'analysis'").describe(
    'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
  ),
  'state?': type("'enabled' | 'paused'").describe(
    'Whether the schedule is active. When omitted, defaults to `enabled`.',
  ),
  'description?': type('string | null').describe(
    'An optional human-readable description of the schedule.',
  ),
  trigger: ShuttleJobScheduleTriggerSchema,
}).describe('The request body used to create a shuttle job schedule.')

export type ShuttleJobScheduleCreateRequest = typeof ShuttleJobScheduleCreateRequestSchema.infer

export const ShuttleJobSchedulesSchema = type(
  type({
    entries: type(ShuttleJobScheduleSchema).array().describe('A list of shuttle job schedules.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle job schedules.')

export type ShuttleJobSchedules = typeof ShuttleJobSchedulesSchema.infer

export const ShuttleJobScheduleUpdateRequestSchema = type({
  'state?': type("'enabled' | 'paused'").describe('Whether the schedule is active.'),
  'run_mode?': type("'transfer' | 'simulation' | 'analysis'").describe(
    'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
  ),
  'description?': type('string | null').describe(
    'An optional human-readable description of the schedule.',
  ),
  'trigger?': ShuttleJobScheduleTriggerSchema,
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'The request body used to update an existing shuttle job schedule. Only\nthe fields supplied in the request body are changed.',
  )

export type ShuttleJobScheduleUpdateRequest = typeof ShuttleJobScheduleUpdateRequestSchema.infer

export const ShuttleJobStartRequestSchema = type({
  'mode?': type("'transfer' | 'simulation' | 'scan' | 'analysis'").describe(
    'The run mode. Defaults to simulation when omitted.',
  ),
}).describe('The request body used to start a shuttle job.')

export type ShuttleJobStartRequest = typeof ShuttleJobStartRequestSchema.infer

export const ShuttleJobUpdateRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The human-readable name of the shuttle job.'),
  'comment?': type('string | null').describe(
    'An optional free-form comment describing the shuttle job.',
  ),
  'tags?': type(type('string').describe('A single tag associated with the shuttle job.'))
    .array()
    .describe('A list of free-form tags associated with the shuttle job.'),
  'account_mapping?': type({
    'is_enabled?': type('boolean').describe(
      'Whether account mapping is enabled for the shuttle job.',
    ),
    'permission_conflict_strategy?': type(ShuttleJobPermissionConflictStrategySchema)
      .or(
        type(type({ '+': 'reject' }))
          .or('null')
          .describe('The definition for a null schema type in OpenAPI `3.0`.'),
      )
      .describe('The strategy used to resolve permission conflicts. `null` when\nunset.'),
    'are_external_shares_mapped?': type('boolean').describe(
      'Whether external shares are mapped during the migration.',
    ),
    'are_permissions_mapped?': type('boolean').describe(
      'Whether permissions are mapped during the migration.',
    ),
  }).describe(
    'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
  ),
  'settings?': type({
    'bandwidth_limit_bytes_per_sec?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.'),
    'are_deletions_mirrored?': type('boolean').describe(
      'Whether deletions in the source system are mirrored in Box.',
    ),
    'are_file_versions_synced?': type('boolean').describe(
      'Whether prior file versions are synced during the migration.',
    ),
    'max_file_versions?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
    ).describe('The maximum number of file versions to sync. `null` when unlimited.'),
    'is_overwrite_enabled?': type('boolean').describe(
      'Whether existing files in Box are overwritten.',
    ),
    'are_completed_mappings_skipped_on_rerun?': type('boolean').describe(
      'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
    ),
    'is_content_scanning_enabled?': type('boolean').describe(
      'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
    ),
    'include_shared_source_folders?': type('boolean').describe(
      'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
    ),
    'include_shared_destination_folders?': type('boolean').describe(
      'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
    ),
  }).describe('The tunable settings that control how the shuttle job runs.'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'The request body used to update an existing shuttle job. Only the fields\nsupplied in the request body are changed.',
  )

export type ShuttleJobUpdateRequest = typeof ShuttleJobUpdateRequestSchema.infer

export const ShuttleMappingErrorSchema = type({
  id: type('string').describe('The unique identifier for the mapping error.'),
  type: type("'shuttle_mapping_error'").describe(
    'The value will always be `shuttle_mapping_error`.',
  ),
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this error belongs to.',
  ),
  revision: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  ).describe('The mapping revision this error belongs to.'),
  category: type('string').describe(
    'The category of mapping work that produced the error. This is an open\nstring whose set of values can grow.',
  ),
  path: type('string').describe('The path or subject that the mapping error refers to.'),
  messages: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Human-readable messages describing the mapping error.'),
}).describe(
  'A problem encountered while preparing path, subject, or permission\nmappings for a shuttle job.',
)

export type ShuttleMappingError = typeof ShuttleMappingErrorSchema.infer

export const ShuttleMappingErrorsSchema = type(
  type({
    entries: type(ShuttleMappingErrorSchema).array().describe('A list of shuttle mapping errors.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle mapping errors.')

export type ShuttleMappingErrors = typeof ShuttleMappingErrorsSchema.infer

export const ShuttlePathEntryAccountScopeSchema = type({
  type: type("'account'").describe('The value will always be `account`.'),
  'id?': type('string | null').describe(
    'The platform-native identifier of the account that owns this entry.\n`null` when the system does not provide one. This is not the path\nentry `id`. Maps to `account.id` on an account-scoped path mapping\nlocation.',
  ),
  'email?': type('string | null').describe(
    'The email of the account that owns this entry. This is a\nsystem-native identifier and is not always an RFC 5322 address.\n`null` when unknown. Maps to `account.email` on an account-scoped\npath mapping location.',
  ),
  'name?': type('string | null').describe(
    'The display name of the account that owns this entry. `null` when\nunknown. Maps to `account.name` on an account-scoped path mapping\nlocation.',
  ),
}).describe(
  'The mapping scope of a path entry that lives under a user or service\naccount. `type` is the discriminator. The remaining fields are the\naccount itself, flattened onto this object — they are not a nested\n`account` wrapper. `id` here is the account identifier, not the path\nentry `id`. Copy these fields onto `account` when creating an\naccount-scoped path mapping.',
)

export type ShuttlePathEntryAccountScope = typeof ShuttlePathEntryAccountScopeSchema.infer

export const ShuttlePathEntrySharedSpaceScopeSchema = type({
  type: type("'shared_space'").describe('The value will always be `shared_space`.'),
  'space?': type('string | null').describe(
    'The display name of the shared container this entry belongs to.\n`null` when the system has a single implicit container. Maps to\n`space` on a shared-space path mapping location.',
  ),
}).describe(
  'The mapping scope of a path entry that lives under a shared container\nsuch as a site, team drive, bucket, or file share. `type` is the\ndiscriminator. Copy `space` onto a shared-space path mapping location\nwhen creating a mapping from this row.',
)

export type ShuttlePathEntrySharedSpaceScope = typeof ShuttlePathEntrySharedSpaceScopeSchema.infer

export const ShuttlePathEntryScopeSchema = type(ShuttlePathEntryAccountScopeSchema)
  .or(ShuttlePathEntrySharedSpaceScopeSchema)
  .describe(
    'Which mapping namespace this path entry belongs to. Discriminated by\n`type`: `account` flattens the owning account onto the object;\n`shared_space` carries the shared container name. File versus folder\nis not part of scope. Use `is_directory` on the path entry.',
  )

export type ShuttlePathEntryScope = typeof ShuttlePathEntryScopeSchema.infer

export const ShuttlePathEntrySchema = type({
  id: type('string').describe(
    'The unique identifier of this browse row. This is not the account\nidentifier; when `scope.type` is `account`, the account identifier is\n`scope.id`.',
  ),
  type: type("'shuttle_path_entry'").describe('The value will always be `shuttle_path_entry`.'),
  name: type('string').describe('The display name of the path entry.'),
  path: type('string').describe('The human-readable path of the entry.'),
  'path_id?': type('string | null').describe(
    'The system-native identifier of the path. `null` when the selected\nsystem does not provide one. Maps to `path_id` on a path mapping\nlocation.',
  ),
  'parent_path?': type('string | null').describe(
    'The human-readable path of the parent entry, or `null` for a root\nentry.',
  ),
  scope: type(ShuttlePathEntryScopeSchema).and(
    type('unknown').describe(
      'The mapping namespace of this entry. Exactly one variant is\npresent, discriminated by `type`. An `account` scope is the\nowning account flattened onto the object. A `shared_space`\nscope carries the container name. Whether the entry is a file\nor a folder is indicated by `is_directory`, not by `scope`.',
    ),
  ),
  is_directory: type('boolean').describe(
    'Whether the entry is a directory (`true`) or a single file\n(`false`). Maps to `is_directory` on a path mapping location.',
  ),
  can_map: type('boolean').describe('Whether the entry can be selected in a path mapping.'),
}).describe(
  'A browsable entry on the source or target system used to build shuttle\npath mappings. Shared fields describe the node. `scope` is a\ndiscriminated object that identifies the mapping namespace so a path\nmapping can be created from this row without extra browse state.',
)

export type ShuttlePathEntry = typeof ShuttlePathEntrySchema.infer

export const ShuttlePathEntriesSchema = type(
  type({
    entries: type(ShuttlePathEntrySchema).array().describe('A list of shuttle path entries.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle path entries.')

export type ShuttlePathEntries = typeof ShuttlePathEntriesSchema.infer

export const ShuttlePathMappingAccountSchema = type({
  'id?': type('string | null').describe(
    'The platform-native identifier of the account. `null` when the system\ndoes not provide one.',
  ),
  'email?': type('string | null').describe(
    'The email address of the account. `null` when unknown.',
  ),
  'name?': type('string | null').describe('The display name of the account. `null` when unknown.'),
}).describe('The account that owns an account-scoped path mapping location.')

export type ShuttlePathMappingAccount = typeof ShuttlePathMappingAccountSchema.infer

export const ShuttlePathMappingAccountLocationSchema = type({
  type: type("'account'").describe('The value will always be `account`.'),
  path: type('string').describe('The human-readable path relative to the account root.'),
  'path_id?': type('string | null').describe(
    'The stable identifier of the location. `null` when the system does not\nprovide one.',
  ),
  'account?': type(ShuttlePathMappingAccountSchema).and(
    type('unknown').describe('The account that owns this location.'),
  ),
  'is_directory?': type('boolean | null').describe(
    'Whether the location is a directory. `null` when unknown.',
  ),
}).describe('A path mapping location scoped to a user or service account.')

export type ShuttlePathMappingAccountLocation = typeof ShuttlePathMappingAccountLocationSchema.infer

export const ShuttlePathMappingSharedSpaceLocationSchema = type({
  type: type("'shared_space'").describe('The value will always be `shared_space`.'),
  'space?': type('string | null').describe(
    'The display name of the shared container. `null` when the system has a\nsingle implicit container.',
  ),
  path: type('string').describe('The human-readable path relative to the shared container.'),
  'path_id?': type('string | null').describe(
    'The stable identifier of the location. `null` when the system does not\nprovide one.',
  ),
  'is_directory?': type('boolean | null').describe(
    'Whether the location is a directory. `null` when unknown.',
  ),
}).describe(
  'A path mapping location scoped to a shared container such as a site, team\ndrive, bucket, or file share.',
)

export type ShuttlePathMappingSharedSpaceLocation =
  typeof ShuttlePathMappingSharedSpaceLocationSchema.infer

export const ShuttlePathMappingLocationSchema = type(ShuttlePathMappingAccountLocationSchema)
  .or(ShuttlePathMappingSharedSpaceLocationSchema)
  .describe('One side of a path mapping. The object shape is determined by `type`.')

export type ShuttlePathMappingLocation = typeof ShuttlePathMappingLocationSchema.infer

export const ShuttlePathMappingSchema = type({
  id: type('string').describe('The unique identifier for the shuttle path mapping.'),
  type: type("'shuttle_path_mapping'").describe('The value will always be `shuttle_path_mapping`.'),
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this mapping belongs to.',
  ),
  is_path_skipped: type('boolean').describe(
    'Whether this source path is skipped during the migration.',
  ),
  source: type(ShuttlePathMappingLocationSchema).and(
    type('unknown').describe('The source location being mapped.'),
  ),
  'target?': type(ShuttlePathMappingLocationSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'The destination location. `null` when the source path is skipped or\nthe job has no destination, such as an analysis job.',
    ),
}).describe(
  'A standard representation of a shuttle path mapping. A path mapping\nconnects a source location on the migrated system to a destination in Box,\nor marks the source path as skipped.',
)

export type ShuttlePathMapping = typeof ShuttlePathMappingSchema.infer

export const ShuttlePathMappingAccountInputSchema = type({
  'id?': type('string').describe('The platform-native identifier of the account.'),
  'email?': type('string').describe('The email address of the account.'),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'The account that owns an account-scoped path mapping location. Provide at\nleast one of `id` or `email`.',
  )

export type ShuttlePathMappingAccountInput = typeof ShuttlePathMappingAccountInputSchema.infer

export const ShuttlePathMappingAccountLocationInputSchema = type({
  type: type("'account'").describe('The value will always be `account`.'),
  path: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The human-readable path relative to the account root.'),
  'path_id?': type('string').describe(
    'An optional stable identifier of the location, when obtained from\nbrowsing.',
  ),
  account: type(ShuttlePathMappingAccountInputSchema).and(
    type('unknown').describe(
      'The account that owns this location. Provide at least one of `id`\nor `email`.',
    ),
  ),
  'is_directory?': type('boolean').describe(
    'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
  ),
}).describe('An account-scoped source location supplied when creating or updating a path\nmapping.')

export type ShuttlePathMappingAccountLocationInput =
  typeof ShuttlePathMappingAccountLocationInputSchema.infer

export const ShuttlePathMappingAccountLocationTargetInputSchema = type({
  type: type("'account'").describe('The value will always be `account`.'),
  path: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The human-readable path relative to the account root.'),
  'path_id?': type('string').describe(
    'An optional stable identifier of the location, when obtained from\nbrowsing.',
  ),
  account: type(ShuttlePathMappingAccountInputSchema).and(
    type('unknown').describe(
      'The account that owns this location. Provide at least one of `id`\nor `email`.',
    ),
  ),
}).describe(
  'An account-scoped destination location supplied when creating or updating a\npath mapping.',
)

export type ShuttlePathMappingAccountLocationTargetInput =
  typeof ShuttlePathMappingAccountLocationTargetInputSchema.infer

export const ShuttlePathMappingSharedSpaceLocationInputSchema = type({
  type: type("'shared_space'").describe('The value will always be `shared_space`.'),
  'space?': type('string').describe(
    'The display name of the shared container. Required for systems with\nmultiple containers.',
  ),
  path: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The human-readable path relative to the shared container.'),
  'path_id?': type('string').describe(
    'An optional stable identifier of the location, when obtained from\nbrowsing.',
  ),
  'is_directory?': type('boolean').describe(
    'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
  ),
}).describe(
  'A shared-container source location supplied when creating or updating a\npath mapping.',
)

export type ShuttlePathMappingSharedSpaceLocationInput =
  typeof ShuttlePathMappingSharedSpaceLocationInputSchema.infer

export const ShuttlePathMappingLocationInputSchema = type(
  ShuttlePathMappingAccountLocationInputSchema,
)
  .or(ShuttlePathMappingSharedSpaceLocationInputSchema)
  .describe(
    'A source location supplied when creating or updating a path mapping. The\nobject shape is determined by `type`.',
  )

export type ShuttlePathMappingLocationInput = typeof ShuttlePathMappingLocationInputSchema.infer

export const ShuttlePathMappingSharedSpaceLocationTargetInputSchema = type({
  type: type("'shared_space'").describe('The value will always be `shared_space`.'),
  'space?': type('string').describe(
    'The display name of the shared container. Required for systems with\nmultiple containers.',
  ),
  path: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The human-readable path relative to the shared container.'),
  'path_id?': type('string').describe(
    'An optional stable identifier of the location, when obtained from\nbrowsing.',
  ),
}).describe(
  'A shared-container destination location supplied when creating or updating\na path mapping.',
)

export type ShuttlePathMappingSharedSpaceLocationTargetInput =
  typeof ShuttlePathMappingSharedSpaceLocationTargetInputSchema.infer

export const ShuttlePathMappingTargetLocationInputSchema = type(
  ShuttlePathMappingAccountLocationTargetInputSchema,
)
  .or(ShuttlePathMappingSharedSpaceLocationTargetInputSchema)
  .describe(
    'A destination location supplied when creating or updating a path mapping.\nThe object shape is determined by `type`. Destination input does not\ninclude `is_directory`; that flag is taken from the source.',
  )

export type ShuttlePathMappingTargetLocationInput =
  typeof ShuttlePathMappingTargetLocationInputSchema.infer

export const ShuttlePathMappingCreateRequestSchema = type({
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this mapping belongs to.',
  ),
  'is_path_skipped?': type('boolean').describe(
    'Whether this source path should be skipped during the migration.\nDefaults to `false`.',
  ),
  source: type(ShuttlePathMappingLocationInputSchema).and(
    type('unknown').describe('The source location to migrate from.'),
  ),
  'target?': type(ShuttlePathMappingTargetLocationInputSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'The destination location to migrate to. Omit or set to `null` when the\nsource path is skipped.',
    ),
}).describe('The request body used to create a new shuttle path mapping.')

export type ShuttlePathMappingCreateRequest = typeof ShuttlePathMappingCreateRequestSchema.infer

export const ShuttlePathMappingImportCreateRequestSchema = type({
  job_id: type('string').describe(
    'The unique identifier of the shuttle job whose path mappings are\nreplaced.',
  ),
  file_id: type('string').describe(
    'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
  ),
}).describe(
  "The request body used to import a shuttle job's path mappings from a\nspreadsheet already stored in Box.",
)

export type ShuttlePathMappingImportCreateRequest =
  typeof ShuttlePathMappingImportCreateRequestSchema.infer

export const ShuttlePathMappingsSchema = type(
  type({
    entries: type(ShuttlePathMappingSchema).array().describe('A list of shuttle path mappings.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle path mappings.')

export type ShuttlePathMappings = typeof ShuttlePathMappingsSchema.infer

export const ShuttlePathMappingUpdateRequestSchema = type({
  'is_path_skipped?': type('boolean').describe(
    'Whether this source path should be skipped during the migration.',
  ),
  'source?': type(ShuttlePathMappingLocationInputSchema).and(
    type('unknown').describe('The source location to migrate from.'),
  ),
  'target?': type(ShuttlePathMappingTargetLocationInputSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
    ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'The request body used to update an existing shuttle path mapping. Only the\nfields supplied in the request body are changed. `job_id`, `id`, and `type`\nare immutable.',
  )

export type ShuttlePathMappingUpdateRequest = typeof ShuttlePathMappingUpdateRequestSchema.infer

export const ShuttleReportOutputSchema = type({
  id: type('string').describe('The unique identifier of the generated Box file or folder.'),
  type: type("'file' | 'folder'").describe('The Box object type of the generated file or folder.'),
}).describe('A reference to the generated Box file or folder.')

export type ShuttleReportOutput = typeof ShuttleReportOutputSchema.infer

export const ShuttleReportSchema = type({
  id: type('string').describe('The unique identifier for the shuttle report.'),
  type: type("'shuttle_report'").describe('The value will always be `shuttle_report`.'),
  run_id: type('string').describe(
    'The unique identifier of the shuttle run this report was generated\nfor.',
  ),
  status: type('string').describe(
    'The generation status of the report. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`pending`, `processing`, `complete`, `failed`, `canceled`, and\n`unknown`. Keep polling `pending` and `processing`. Stop on\n`complete`, `failed`, `canceled`, and `unknown`. Treat any value that\nis not recognized the same as `unknown`: do not fail parsing, and do\nnot keep polling.',
  ),
  format: type("'xlsx' | 'csv'").describe('The output file format of the report.'),
  'sections?': type(type(type('string').describe('A section included in the report.')).array())
    .and(type('unknown[] >= 1'))
    .describe(
      'The sections included in the report. Echoes the sections requested on\ncreate. This is an open list whose set of values is expected to grow;\nthe currently documented values include `files_and_folders`,\n`event_log`, `transfer_overview`, `source_users`, `target_users`,\n`source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`. Omitted on\nolder reports that have no stored section list. New reports always\ninclude this field.',
    ),
  'users_scope?': type("'migrated' | 'all'").describe(
    'Which users are included in user-related report sections.',
  ),
  output: type(ShuttleReportOutputSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'The generated Box file or folder. Always present; `null` until\n`status` is `complete`.',
    ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When report generation was requested.'),
  completed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When report generation finished. Always present; `null` while\ngeneration is still in progress.',
    ),
}).describe(
  'A report generated asynchronously for a shuttle job run. Keep polling\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. The generated Box file\nor folder is `null` until generation finishes.',
)

export type ShuttleReport = typeof ShuttleReportSchema.infer

export const ShuttleReportCreateRequestSchema = type({
  run_id: type('string').describe(
    'The unique identifier of the shuttle run to generate a report for.',
  ),
  format: type("'xlsx' | 'csv'").describe('The output file format of the report.'),
  sections: type(type(type('string').describe('A section to include in the report.')).array())
    .and(type('unknown[] >= 1'))
    .describe(
      "The sections to include in the report. Must be a non-empty subset of\nthe run's `available_report_sections`. This is an open list whose set\nof values is expected to grow; the currently documented values include\n`files_and_folders`, `event_log`, `transfer_overview`, `source_users`,\n`target_users`, `source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`.",
    ),
  'users_scope?': type("'migrated' | 'all'").describe(
    'Which users to include in user-related report sections. Defaults to\n`migrated` when omitted.',
  ),
}).describe(
  'The request body used to generate a report for a shuttle run. Generation\nis asynchronous: the created report is returned immediately in `pending`\nor `processing` status. Poll `GET /shuttle_reports/{shuttle_report_id}`\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. Repeating this request\nwith the same parameters reuses the existing report instead of creating\na duplicate.',
)

export type ShuttleReportCreateRequest = typeof ShuttleReportCreateRequestSchema.infer

export const ShuttleReportsSchema = type(
  type({ entries: type(ShuttleReportSchema).array().describe('A list of shuttle reports.') }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle reports.')

export type ShuttleReports = typeof ShuttleReportsSchema.infer

export const ShuttleRunSchema = type({
  id: type('string').describe(
    'The unique identifier for the shuttle run, in the form\n`{job_id}:{run_number}`.',
  ),
  type: type("'shuttle_run'").describe('The value will always be `shuttle_run`.'),
  job_id: type('string').describe('The unique identifier of the shuttle job this run belongs to.'),
  run_mode: type('string').describe(
    'The mode the run was started in. This is an open string whose set of\nvalues is expected to grow; the currently documented values include\n`transfer`, `simulation`, `analysis`, `scan`, and `unknown`. Clients\nshould treat any value they do not recognize as `unknown`.',
  ),
  state: type('string').describe(
    'The current state of the shuttle run. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`running`, `stopping`, `completed`, `completed_with_errors`, `stopped`,\n`failed`, `timed_out`, and `unknown`. Clients should treat any value\nthey do not recognize as `unknown`.',
  ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the run started.'),
  'ended_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the run ended. `null` while the run is still in progress.'),
  'duration_seconds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Total duration of the run in seconds. `null` while the run is still in\nprogress.'),
  'stats?': type({
    'bytes_sent?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Bytes transferred during the run.'),
    'files_sent?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Files transferred during the run.'),
    'folders_created?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Folders created on the destination during the run.'),
    'is_estimated?': type('boolean').describe(
      'Whether these figures are estimates rather than final counts.',
    ),
  }).describe('Transfer statistics collected during the run.'),
  'created_by?': type(UserBaseSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe('The user who started the run. `null` for schedule- or system-initiated\nruns.'),
  'available_report_sections?': type(
    type('string').describe('A report section available for this run.'),
  )
    .array()
    .describe(
      'Report sections that can be requested for this run. This is an open\nlist whose set of values is expected to grow; the currently documented\nvalues include `files_and_folders`, `event_log`, `transfer_overview`,\n`source_users`, `target_users`, `source_collaborators`,\n`target_collaborators`, `source_collaborations`, and\n`target_collaborations`.',
    ),
}).describe(
  'A historical instance of a shuttle job run. A run is created each time\na job is started. Run IDs have the form `{job_id}:{run_number}`.',
)

export type ShuttleRun = typeof ShuttleRunSchema.infer

export const ShuttleRunsSchema = type(
  type({ entries: type(ShuttleRunSchema).array().describe('A list of shuttle runs.') }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle runs.')

export type ShuttleRuns = typeof ShuttleRunsSchema.infer

export const ShuttleSubjectMappingSchema = type({
  id: type('string').describe('The unique identifier for the shuttle subject mapping.'),
  type: type("'shuttle_subject_mapping'").describe(
    'The value will always be `shuttle_subject_mapping`.',
  ),
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this mapping belongs to.',
  ),
  'discovered_subject_id?': type('string | null').describe(
    'The unique identifier of the discovered subject this mapping applies to.\n`null` for legacy mappings created before this field was tracked.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'The discovery-requirements revision this mapping was resolved against.\n`null` for legacy mappings.',
  ),
  is_subject_skipped: type('boolean').describe(
    'Whether this subject is skipped during the migration.',
  ),
  source: type(ShuttleSubjectSchema).and(
    type('unknown').describe('The source subject being mapped.'),
  ),
  'target?': type(ShuttleTargetSubjectSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe('The Box target subject. `null` when the subject is skipped or not yet\nassigned.'),
}).describe(
  'A standard representation of a shuttle subject mapping. A subject mapping\nconnects a discovered source subject to a Box user or group, or marks the\nsubject as skipped.',
)

export type ShuttleSubjectMapping = typeof ShuttleSubjectMappingSchema.infer

export const ShuttleTargetSubjectInputSchema = type({
  type: type("'user' | 'group'").describe('Whether the Box target is a user or a group.'),
  id: type('string').describe('The identifier of the target Box subject.'),
}).describe('A Box user or group to map a source subject to.')

export type ShuttleTargetSubjectInput = typeof ShuttleTargetSubjectInputSchema.infer

export const ShuttleSubjectMappingCreateRequestSchema = type({
  job_id: type('string').describe(
    'The unique identifier of the shuttle job this mapping belongs to.',
  ),
  discovered_subject_id: type('string').describe(
    'The unique identifier of the discovered subject to map.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The discovery-requirements revision to resolve against. Omit to use the\nlatest revision.',
  ),
  'is_subject_skipped?': type('boolean').describe(
    'Whether this subject should be skipped during the migration. Defaults\nto `false`.',
  ),
  'target?': type(ShuttleTargetSubjectInputSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe('The Box target to map to. Omit or set to `null` when the subject is\nskipped.'),
}).describe('The request body used to create a new shuttle subject mapping.')

export type ShuttleSubjectMappingCreateRequest =
  typeof ShuttleSubjectMappingCreateRequestSchema.infer

export const ShuttleSubjectMappingImportCreateRequestSchema = type({
  job_id: type('string').describe(
    'The unique identifier of the shuttle job whose subject mappings are\nreplaced.',
  ),
  file_id: type('string').describe(
    'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
  ),
}).describe(
  "The request body used to import a shuttle job's subject mappings from a\nspreadsheet already stored in Box.",
)

export type ShuttleSubjectMappingImportCreateRequest =
  typeof ShuttleSubjectMappingImportCreateRequestSchema.infer

export const ShuttleSubjectMappingsSchema = type(
  type({
    entries: type(ShuttleSubjectMappingSchema)
      .array()
      .describe('A list of shuttle subject mappings.'),
  }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle subject mappings.')

export type ShuttleSubjectMappings = typeof ShuttleSubjectMappingsSchema.infer

export const ShuttleSubjectMappingUpdateRequestSchema = type({
  'is_subject_skipped?': type('boolean').describe(
    'Whether this subject should be skipped during the migration.',
  ),
  'target?': type(ShuttleTargetSubjectInputSchema)
    .or(
      type(type({ '+': 'reject' }))
        .or('null')
        .describe('The definition for a null schema type in OpenAPI `3.0`.'),
    )
    .describe(
      'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
    ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'The request body used to update an existing shuttle subject mapping. Only\nthe fields supplied in the request body are changed. `job_id`, `id`,\n`type`, `source`, `discovered_subject_id`, and `revision` are immutable.',
  )

export type ShuttleSubjectMappingUpdateRequest =
  typeof ShuttleSubjectMappingUpdateRequestSchema.infer

export const ShuttleSystemSchema = type({
  id: type('string').describe('The unique identifier for the shuttle system.'),
  type: type("'shuttle_system'").describe('The value will always be `shuttle_system`.'),
  name: type('string').describe('The display name of the shuttle system.'),
  system_type: type('string').describe(
    'Identifies the kind of source or destination this system represents, for\nexample `box`, `windows`, `sharepoint`, or `amazon_s3`. New system types\nare added over time, so clients must tolerate values they do not\nrecognize rather than treating this as a fixed set.',
  ),
  'label?': type('string').describe('A server-computed display label for the system.'),
  state: type("'connected' | 'disconnected' | 'unknown'").describe(
    'The current connection state of the shuttle system.',
  ),
}).describe(
  'A standard representation of a shuttle system. A shuttle system describes a\nsource or destination that Shuttle can migrate content to or from, along\nwith its current connection state.',
)

export type ShuttleSystem = typeof ShuttleSystemSchema.infer

export const ShuttleSystemCreateRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The display name for the new shuttle system.'),
  system_type: type("'windows'").describe(
    'The public system type identifier for the new shuttle system. Only\n`windows` is currently supported through the public API.',
  ),
}).describe(
  'The request body for creating a shuttle system. Only Windows agent systems\ncan be created through the public API, so `system_type` must be `windows`.',
)

export type ShuttleSystemCreateRequest = typeof ShuttleSystemCreateRequestSchema.infer

export const ShuttleSystemsSchema = type(
  type({ entries: type(ShuttleSystemSchema).array().describe('A list of shuttle systems.') }),
)
  .and(
    type({
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The limit that was used for these entries. This will be the same as the\n`limit` query parameter unless that value exceeded the maximum value\nallowed. The maximum value varies by API.',
        ),
      'next_marker?': type('string | null').describe(
        'The marker for the start of the next page of results.',
      ),
      'prev_marker?': type('string | null').describe(
        'The marker for the start of the previous page of results.',
      ),
    }).describe('The part of an API response that describes marker\nbased pagination.'),
  )
  .describe('A paginated list of shuttle systems.')

export type ShuttleSystems = typeof ShuttleSystemsSchema.infer

export const ShuttleSystemUpdateRequestSchema = type({
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The updated display name for the shuttle system.'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .describe(
    'The request body for updating a shuttle system. Only the fields supplied are\nchanged.',
  )

export type ShuttleSystemUpdateRequest = typeof ShuttleSystemUpdateRequestSchema.infer

export const BoxVersionHeaderParamsSchema = type("'2026.0'")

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
  query: {
    '~standard': type({
      folder_id: 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': AutomateWorkflowsSchema['~standard'] },
})

export const postAutomateWorkflowsWorkflowIdStartHandler = defineHandler({
  param: { '~standard': type({ workflow_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': AutomateWorkflowStartRequestSchema['~standard'] },
})

export const postNotesConvertHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': NotesConvertRequestBodySchema['~standard'] },
  response: { '~standard': NotesConvertResponseSchema['~standard'] },
})

export const getDocumentSplitsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': DocumentSplitsSchema['~standard'] },
})

export const postDocumentSplitsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': DocumentSplitCreateRequestSchema['~standard'] },
  response: { '~standard': DocumentSplitCreateResponseSchema['~standard'] },
})

export const getDocumentSplitsDocumentSplitIdHandler = defineHandler({
  param: { '~standard': type({ document_split_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': DocumentSplitSchema['~standard'] },
})

export const postQueryHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': QueryRequestBodySchema['~standard'] },
  response: { '~standard': QueryResultsSchema['~standard'] },
})

export const postQueryInsightsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': QueryInsightsRequestBodySchema['~standard'] },
  response: { '~standard': QueryInsightsSchema['~standard'] },
})

export const getShuttleSystemsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleSystemsSchema['~standard'] },
})

export const postShuttleSystemsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleSystemCreateRequestSchema['~standard'] },
  response: { '~standard': ShuttleSystemSchema['~standard'] },
})

export const getShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_system_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleSystemSchema['~standard'] },
})

export const putShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_system_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleSystemUpdateRequestSchema['~standard'] },
  response: { '~standard': ShuttleSystemSchema['~standard'] },
})

export const deleteShuttleSystemsShuttleSystemIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_system_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const postShuttleSystemsShuttleSystemIdIssueRegistrationTokenHandler = defineHandler({
  param: { '~standard': type({ shuttle_system_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleAgentCredentialsSchema['~standard'] },
})

export const getShuttleJobsHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleJobsSchema['~standard'] },
})

export const postShuttleJobsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleJobCreateRequestSchema['~standard'] },
  response: { '~standard': ShuttleJobSchema['~standard'] },
})

export const getShuttleJobsShuttleJobIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleJobSchema['~standard'] },
})

export const putShuttleJobsShuttleJobIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleJobUpdateRequestSchema['~standard'] },
  response: { '~standard': ShuttleJobSchema['~standard'] },
})

export const deleteShuttleJobsShuttleJobIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const postShuttleJobsShuttleJobIdStartHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleJobStartRequestSchema['~standard'] },
})

export const postShuttleJobsShuttleJobIdStopHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const postShuttleJobsShuttleJobIdPrepareMigrationHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const getShuttleRunsHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleRunsSchema['~standard'] },
})

export const getShuttleRunsShuttleRunIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_run_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleRunSchema['~standard'] },
})

export const getShuttleJobSchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleJobSchedulesSchema['~standard'] },
})

export const postShuttleJobSchedulesHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleJobScheduleCreateRequestSchema['~standard'] },
  response: { '~standard': ShuttleJobScheduleSchema['~standard'] },
})

export const getShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_schedule_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleJobScheduleSchema['~standard'] },
})

export const putShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_schedule_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleJobScheduleUpdateRequestSchema['~standard'] },
  response: { '~standard': ShuttleJobScheduleSchema['~standard'] },
})

export const deleteShuttleJobSchedulesShuttleJobScheduleIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_job_schedule_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const getShuttlePathMappingsHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttlePathMappingsSchema['~standard'] },
})

export const postShuttlePathMappingsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttlePathMappingCreateRequestSchema['~standard'] },
  response: { '~standard': ShuttlePathMappingSchema['~standard'] },
})

export const getShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_path_mapping_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttlePathMappingSchema['~standard'] },
})

export const putShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_path_mapping_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttlePathMappingUpdateRequestSchema['~standard'] },
  response: { '~standard': ShuttlePathMappingSchema['~standard'] },
})

export const deleteShuttlePathMappingsShuttlePathMappingIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_path_mapping_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const postShuttlePathMappingImportsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttlePathMappingImportCreateRequestSchema['~standard'] },
})

export const postShuttleSubjectMappingImportsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleSubjectMappingImportCreateRequestSchema['~standard'] },
})

export const getShuttleSubjectMappingsHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleSubjectMappingsSchema['~standard'] },
})

export const postShuttleSubjectMappingsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleSubjectMappingCreateRequestSchema['~standard'] },
  response: { '~standard': ShuttleSubjectMappingSchema['~standard'] },
})

export const getShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_subject_mapping_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleSubjectMappingSchema['~standard'] },
})

export const putShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_subject_mapping_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleSubjectMappingUpdateRequestSchema['~standard'] },
  response: { '~standard': ShuttleSubjectMappingSchema['~standard'] },
})

export const deleteShuttleSubjectMappingsShuttleSubjectMappingIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_subject_mapping_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})

export const getShuttleDiscoveredSubjectsHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleDiscoveredSubjectsSchema['~standard'] },
})

export const getShuttlePathEntriesHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      side: "'source' | 'target'",
      'path?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'path_id?': 'string',
      'account_email?': 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttlePathEntriesSchema['~standard'] },
})

export const getShuttleMappingErrorsHandler = defineHandler({
  query: {
    '~standard': type({
      job_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleMappingErrorsSchema['~standard'] },
})

export const getShuttleReportsHandler = defineHandler({
  query: {
    '~standard': type({
      run_id: 'string',
      'marker?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleReportsSchema['~standard'] },
})

export const postShuttleReportsHandler = defineHandler({
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  json: { '~standard': ShuttleReportCreateRequestSchema['~standard'] },
  response: { '~standard': ShuttleReportSchema['~standard'] },
})

export const getShuttleReportsShuttleReportIdHandler = defineHandler({
  param: { '~standard': type({ shuttle_report_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': ShuttleReportSchema['~standard'] },
})

export const getAiSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      source: "'api'",
      'marker?': 'string',
      'sort?': "'created_at' | 'updated_at' | 'name'",
      'direction?': "'asc' | 'desc'",
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'client_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
  response: { '~standard': AiSessionsSchema['~standard'] },
})

export const deleteAiSessionsAiSessionIdHandler = defineHandler({
  param: { '~standard': type({ ai_session_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'box-version': "'2026.0'" })['~standard'] },
})
