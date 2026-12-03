import { t } from 'elysia'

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

export const AiSessionSchema = t.Object(
  {
    type: t.Literal('ai_session', {
      example: 'ai_session',
      description: 'The value is always `ai_session`.',
    }),
    id: t.String({
      example: '23489723',
      description:
        'The unique identifier for the AI session. This is also the A2A\n`contextId` for the conversation. Treat the value as opaque.',
    }),
    name: t.Union([
      t.String({
        example: 'a2a-126bda90-ae78-4c81-b55f-c7ed9b678a8f',
        description:
          'The display name of the AI session. Sessions created through the A2A API\nare named automatically. The value is `null` only when no name was\nrecorded.',
      }),
      t.Null(),
    ]),
    source: t.Literal('api', {
      example: 'api',
      description:
        'The origin of the AI session. Currently always `api`. New values\nmay be added, so clients must tolerate values they do not recognize.',
    }),
    client_id: t.Union([
      t.String({
        example: 'ly1nj6n11vionaie65emwzk575hnnmrk',
        description:
          'The OAuth client ID of the application that created the AI session, as\nshown in the Developer Console. The value is `null` if the application is\nnot known.',
      }),
      t.Null(),
    ]),
    created_by: t.Intersect([UserBaseSchema, t.Unknown()]),
    updated_by: t.Intersect([UserBaseSchema, t.Unknown()]),
    created_at: t.Date({
      example: '2026-09-01T10:30:00Z',
      description: 'The date and time when the AI session was created.',
    }),
    updated_at: t.Date({
      example: '2026-09-18T14:22:00Z',
      description:
        'The date and time when the AI session was last updated. It advances on\neach turn of session activity, so it also serves as the most recently\nused ordering.',
    }),
  },
  {
    title: 'AI session',
    description:
      'A standard representation of an AI session. An AI session holds the\nconversation state for a series of interactions with a Box AI agent. Its `id`\nis the A2A context identifier for that conversation.',
  },
)

export const AiSessionsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(AiSessionSchema, {
        description: 'A list of AI sessions. The list is empty when there are no results.',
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
  { title: 'AI sessions', description: 'A paginated list of AI sessions.' },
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

export const AutomateWorkflowReferenceSchema = t.Object(
  {
    id: t.String({
      example: '545',
      description: 'The identifier for the Automate workflow instance.',
    }),
    type: t.Literal('workflow', { example: 'workflow', description: 'The object type.' }),
    name: t.Optional(
      t.String({
        example: 'Contract approval workflow',
        description: 'The display name for the Automate workflow.',
      }),
    ),
  },
  { title: 'Automate Workflow Reference', description: 'A reference to an Automate workflow.' },
)

export const AutomateWorkflowActionSchema = t.Object(
  {
    id: t.String({ example: '981', description: 'The identifier for the Automate action.' }),
    type: t.Literal('workflow_action', {
      example: 'workflow_action',
      description: 'The object type for this workflow action wrapper.',
    }),
    action_type: t.Literal('run_workflow', {
      example: 'run_workflow',
      description: 'The type that defines the behavior of this action.',
    }),
    description: t.Optional(
      t.String({
        example: 'Runs workflow execution for selected files',
        description: 'A human-readable description of the workflow action.',
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2026-04-01T10:00:00.000Z',
        description: 'The date and time when the action was created.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2026-04-02T11:00:00.000Z',
        description: 'The date and time when the action was last updated.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    updated_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    workflow: AutomateWorkflowReferenceSchema,
  },
  {
    title: 'Automate Workflow Action',
    description: 'An Automate action that can start a workflow.',
  },
)

export const AutomateWorkflowsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(AutomateWorkflowActionSchema, {
          description: 'Workflow actions available for manual start.',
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
  { title: 'Automate Workflow Actions', description: 'A list of Automate workflow actions.' },
)

export const AutomateWorkflowStartRequestSchema = t.Object(
  {
    workflow_action_id: t.String({
      example: '981',
      description: 'The callable action ID used to trigger the selected workflow.',
    }),
    file_ids: t.Array(t.String({ example: '123' }), {
      minItems: 1,
      example: ['123'],
      description: 'The files to process with the selected workflow.',
    }),
  },
  {
    title: 'Automate Workflow Start Request',
    description: 'Request body to start an Automate workflow.',
  },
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

export const DocumentFailuresSchema = t.Object(
  {
    errors: t.Array(t.String(), {
      example: ['The source file could not be processed.'],
      description: 'A list of errors that occurred during the document job.',
    }),
    warnings: t.Array(t.String(), {
      example: ['Some pages were skipped because they were blank.'],
      description: 'A list of warnings that occurred during the document job.',
    }),
  },
  {
    title: 'Document failures',
    description: 'Errors and warnings that occurred during a document job.',
  },
)

export const FileReferenceSchema = t.Object(
  {
    type: t.Literal('file', { example: 'file', description: 'The value will always be `file`.' }),
    id: t.String({ example: '42037322', description: 'ID of the file.' }),
  },
  { title: 'File reference', description: 'File reference.' },
)

export const DocumentSplitPageRangeSchema = t.Object(
  {
    start: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 1,
      description: 'The first page (inclusive) included in this slice.',
    }),
    end: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 10,
      description: 'The last page (inclusive) included in this slice.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Document Split page range',
    description: 'An inclusive page range used to define one slice of a manual Document Split job.',
  },
)

export const DocumentSplitCreateRequestManualSchema = t.Not(t.Union([t.Unknown(), t.Unknown()]), {
  title: 'Document Split manual create request',
  description:
    'Validation rules for creating a Document Split job using caller-supplied page\nranges.',
})

export const DocumentSplitPageSelectionSinglePageSchema = t.Object(
  {
    type: t.Literal('single_page', {
      example: 'single_page',
      description: 'Discriminator. Must be `single_page` for this variant.',
    }),
    page: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 4,
      description: 'A single page number to include.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Document Split page selection single page',
    description: 'A page selection segment that includes a single page from the source\ndocument.',
  },
)

export const DocumentSplitPageSelectionPageRangeSchema = t.Object(
  {
    type: t.Literal('page_range', {
      example: 'page_range',
      description: 'Discriminator. Must be `page_range` for this variant.',
    }),
    start: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 6,
      description: 'The first page (inclusive) included in this segment.',
    }),
    end: t.Integer({
      format: 'int32',
      minimum: 1,
      maximum: 2147483647,
      example: 8,
      description: 'The last page (inclusive) included in this segment.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Document Split page selection page range',
    description:
      'A page selection segment that includes an inclusive page range from the\nsource document.',
  },
)

export const DocumentSplitPageSelectionSegmentSchema = t.Union(
  [DocumentSplitPageSelectionSinglePageSchema, DocumentSplitPageSelectionPageRangeSchema],
  {
    title: 'Document Split page selection segment',
    description:
      'A single page segment within a page selection item. The `type` field\nidentifies whether the segment is a single page or an inclusive page range.',
  },
)

export const DocumentSplitPageSelectionItemSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        example: 'exhibits',
        description:
          'Optional name for the output file (without extension). When omitted the\nsystem generates a sequential name based on the source file name.',
      }),
    ),
    segments: t.Array(DocumentSplitPageSelectionSegmentSchema, {
      minItems: 1,
      example: [
        { type: 'single_page', page: 4 },
        { type: 'page_range', start: 6, end: 8 },
      ],
      description:
        'An ordered list of page segments to include in this output file. Each\nsegment specifies either a single page or a contiguous page range.',
    }),
  },
  {
    title: 'Document Split page selection item',
    description:
      'A single output file definition within a page selection request. Each item\nproduces one PDF containing the pages specified by its segments array.',
  },
)

export const DocumentSplitPageSelectionSchema = t.Array(DocumentSplitPageSelectionItemSchema, {
  minItems: 1,
  example: [
    {
      name: 'exhibits',
      segments: [
        { type: 'single_page', page: 4 },
        { type: 'single_page', page: 8 },
        { type: 'page_range', start: 6, end: 8 },
      ],
    },
  ],
  title: 'Document Split page selection',
  description:
    'Defines a non-sequential page selection for a Document Split job. Each item\nin the array produces one output PDF assembled from the declared page\nsegments.',
})

export const DocumentSplitCreateRequestPageSelectionSchema = t.Not(
  t.Union([t.Unknown(), t.Unknown()]),
  {
    title: 'Document Split page selection create request',
    description:
      'Validation rules for creating a Document Split job using non-linear page\nselections. Each item produces one output file from the declared page\nsegments.',
  },
)

export const DocumentSplitCreateRequestSmartSchema = t.Not(t.Union([t.Unknown(), t.Unknown()]), {
  title: 'Document Split smart create request',
  description:
    'Validation rules for creating a Document Split job using Box-generated page\nranges guided by a caller-supplied prompt.',
})

export const DocumentSplitCreateRequestTypeSchema = t.Union(
  [
    DocumentSplitCreateRequestManualSchema,
    DocumentSplitCreateRequestPageSelectionSchema,
    DocumentSplitCreateRequestSmartSchema,
  ],
  {
    title: 'Document Split create request type',
    description: 'Validation rules for the supported Document Split create request types.',
  },
)

export const DocumentSplitOutputSchema = t.Object(
  {
    generated_files: t.Optional(
      t.Array(FileReferenceSchema, {
        description: 'References to the files that were created by the split.',
      }),
    ),
    split_definition: t.Optional(
      t.Union([
        t.Array(DocumentSplitPageRangeSchema, {
          example: [
            { start: 1, end: 10 },
            { start: 11, end: 25 },
          ],
          description:
            'The page ranges that Box produced for a `smart` split. Each entry\ncorresponds to one generated file with the inclusive page range\n`[start, end]`. Omitted or `null` for `manual` splits, where the\ncaller-supplied ranges are available in `split_input.split_definition`.\nOmitted for `page_selection` splits, where the caller-supplied page\nlayout is available in `split_input.page_selection`.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Document Split output',
    description: 'The set of files produced by a completed Document Split job.',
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

export const EnterpriseReferenceSchema = t.Object(
  {
    id: t.String({ example: '1910967', description: 'The unique identifier for this enterprise.' }),
    type: t.Literal('enterprise', {
      example: 'enterprise',
      description: 'The value will always be `enterprise`.',
    }),
  },
  {
    title: 'Enterprise reference',
    description: 'A reference to an enterprise, used when\nnested within another resource.',
  },
)

export const DocumentSplitFailuresSchema = DocumentFailuresSchema

export const DocumentSplitSchema = t.Object(
  {
    id: t.String({
      example: '1748426',
      description: 'The unique identifier for the Document Split job.',
    }),
    type: t.Literal('document_split', {
      example: 'document_split',
      description: 'The value will always be `document_split`.',
    }),
    source_file: t.Intersect([FileReferenceSchema, t.Unknown()]),
    status: t.UnionEnum(['submitted', 'completed', 'failed', 'completed_with_error'], {
      example: 'submitted',
      description: 'The current state of the Document Split job.',
      default: undefined,
    }),
    split_input: t.Intersect([DocumentSplitCreateRequestTypeSchema, t.Unknown()]),
    output: t.Optional(
      t.Union(
        [
          DocumentSplitOutputSchema,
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
        ],
        {
          description:
            'The result of the Document Split job. `null` until the job has produced\noutput.',
        },
      ),
    ),
    destination_folder: t.Intersect([FolderReferenceSchema, t.Unknown()]),
    input_source: t.UnionEnum(['api', 'box', 'relay', 'salesforce'], {
      example: 'api',
      description: 'The system that initiated the request, used for analytics and\ntraceability.',
      default: undefined,
    }),
    created_at: t.Optional(
      t.Date({
        example: '2023-10-26T15:30:00Z',
        description: 'When the Document Split job was created.',
      }),
    ),
    created_by: t.Optional(t.Intersect([UserMiniSchema, t.Unknown()])),
    enterprise: t.Optional(t.Intersect([EnterpriseReferenceSchema, t.Unknown()])),
    failures: t.Optional(
      t.Union(
        [
          DocumentSplitFailuresSchema,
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
        ],
        {
          description:
            'Errors and warnings that occurred during the document split. `null` when\nno failures were recorded.',
        },
      ),
    ),
    external_id: t.Optional(
      t.String({
        maxLength: 255,
        example: 'invoice-48291',
        description:
          'An optional identifier supplied by the caller when the Document Split\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
      }),
    ),
  },
  {
    title: 'Document Split',
    description:
      'A standard representation of a Document Split job. The job represents a\nrequest to split a paginated source document into multiple files based on\neither a manual set of page ranges, a non-linear page selection, or a\nsmart prompt-driven analysis.',
  },
)

export const DocumentSplitCreateRequestSchema = t.Object(
  {
    source_file_id: t.String({
      example: '12345',
      description: 'The ID of the source file to split.',
    }),
    destination_folder_id: t.String({
      example: '14047816008',
      description: 'The ID of the folder where the resulting files will be uploaded.',
    }),
    input_source: t.UnionEnum(['api', 'box', 'relay', 'salesforce'], {
      example: 'api',
      description: 'The system that initiated the request, used for analytics and\ntraceability.',
      default: undefined,
    }),
    split_input: DocumentSplitCreateRequestTypeSchema,
    external_id: t.Optional(
      t.String({
        maxLength: 255,
        example: 'invoice-48291',
        description:
          'An optional identifier supplied by the caller for this Document Split job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
      }),
    ),
  },
  {
    title: 'Document Split create request',
    description:
      'The request body for creating a Document Split job. The `split_input`\nproperty carries the caller-supplied input that determines how the split\nis performed.',
  },
)

export const DocumentSplitCreateResponseSchema = t.Object(
  {
    type: t.Literal('document_split', {
      example: 'document_split',
      description: 'The value will always be `document_split`.',
    }),
    id: t.String({
      example: '1748426',
      description: 'The unique identifier of the created Document Split job.',
    }),
  },
  {
    title: 'Document Split create response',
    description:
      'A reference to a newly created Document Split job. Returned when a Document\nSplit job is accepted for asynchronous processing. Clients can poll the\nfull job representation using this ID.',
  },
)

export const DocumentSplitsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Optional(
        t.Array(DocumentSplitSchema, { description: 'A list of Document Split jobs.' }),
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
  { title: 'Document Splits', description: 'A paginated list of Document Split jobs.' },
)

export const NotesConvertRequestBodySchema = t.Object(
  {
    content: t.String({
      maxLength: 1048576,
      example: '# My note\\n\\nHello from Markdown.',
      description:
        'The content to convert to a note. See the `content_format` field for supported formats.',
    }),
    content_format: t.Literal('markdown', {
      example: 'markdown',
      description: 'Format of the content to convert.',
    }),
    parent: FolderReferenceSchema,
    name: t.String({
      minLength: 1,
      maxLength: 247,
      example: 'Quarterly plan',
      description:
        'The name for the created note. The `.boxnote` extension is appended automatically.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Notes convert request body',
    description: 'Request body for converting source content into a Box Note file.',
  },
)

export const NotesConvertResponseSchema = t.Object(
  {
    type: t.Literal('file', {
      example: 'file',
      description: 'The Box resource type; always `file` for a Box file.',
    }),
    id: t.String({
      example: '1234567890',
      description: 'Box file ID of the created `.boxnote` file.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Notes convert response',
    description: 'Identifies the created Box Note file.',
  },
)

export const QueryAncestorReferenceSchema = t.Object(
  {
    id: t.String({ example: '789', description: 'The unique identifier of the ancestor entity.' }),
    type: t.String({
      example: 'folder',
      description: 'The type of the ancestor entity. Possible value: folder.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Query ancestor reference',
    description:
      'A reference to an ancestor entity used to restrict query results to that\nentity and its recursive descendants.',
  },
)

export const QueryInsightMetricResultSchema = t.Object(
  {
    type: t.String({ example: 'sum', description: 'The metric type that was computed.' }),
    values: t.Record(t.String(), t.Number(), {
      example: { sum: 50 },
      description:
        'The computed metric result(s), keyed by the metric function (for example\n`sum`, `avg`, `min`, `max`, or `count`).',
    }),
  },
  {
    additionalProperties: false,
    title: 'Query insight metric result',
    description:
      'The computed result for a single metric, including the metric type and its\ncomputed value(s).',
  },
)

export const QueryInsightEntrySchema = t.Object(
  {
    key: t.Array(t.String({ example: 'ContractType1' }), {
      example: ['ContractType1'],
      description:
        'The grouping key values associated with the entry. Contains one value per\n`group_by` field for `group` entries, and is empty for `overall` and\n`other` entries.',
    }),
    type: t.UnionEnum(['group', 'overall', 'other'], {
      example: 'group',
      description:
        'The type of insight entry, indicating how the associated metrics are\naggregated.',
      default: undefined,
    }),
    metrics: t.Record(t.String(), QueryInsightMetricResultSchema, {
      example: {
        totalContractValue: { type: 'sum', values: { sum: 180000 } },
        countContractType: { type: 'count', values: { count: 245 } },
      },
      description:
        'A map of metric aliases to their computed results. For `other` entries, the\ncount is reported under the `totalCountBeyondTopGroups` key.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Query insight entry',
    description:
      'A single computed insight entry, containing its grouping keys (if applicable)\nand the computed metrics.',
  },
)

export const QueryInsightsSchema = t.Object(
  {
    insights: t.Array(QueryInsightEntrySchema, {
      description:
        'The list of computed insight entries. Each entry corresponds to a group,\nthe overall dataset, or the aggregate of groups outside the top results.',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'Query insights',
    description: 'The computed results of an insights request, as a list of insight entries.',
  },
)

export const QueryInsightsGroupBySchema = t.Object(
  {
    field: t.String({
      example: 'enterprise_12345678:sales:contractType',
      description:
        'The fully qualified field name to group by. Supports metadata and item\nproperties.',
    }),
    bucket_limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 1,
        maximum: 10,
        example: 3,
        description: 'The maximum number of buckets to return for the grouping. Defaults to `5`.',
        default: 5,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Query insights group by',
    description:
      'Defines a single grouping criterion for an insights request. Currently only a\nsingle grouping field is supported.',
  },
)

export const QueryInsightsMetricDefinitionSchema = t.Object(
  {
    type: t.UnionEnum(['sum', 'avg', 'min', 'max', 'count'], {
      example: 'sum',
      description: 'The aggregation function to apply.',
      default: undefined,
    }),
    field: t.String({
      example: 'enterprise_12345678:sales:contractValue',
      description: 'The fully qualified field name on which the metric is computed.',
    }),
  },
  {
    additionalProperties: false,
    title: 'Query insights metric definition',
    description:
      'Defines a single metric to compute, including the aggregation function and the\nfield it is applied to.',
  },
)

export const QueryInsightsRequestBodySchema = t.Object(
  {
    query: t.Object(
      {
        predicate: t.String({
          example:
            'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
          description:
            'A logical expression used to filter the dataset prior to metric\ncomputation, similar to an SQL `WHERE` clause. May include\nnamed parameters referenced as `:placeholder`.',
        }),
        params: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            example: {
              templateArg: 'enterprise_12345678:sales',
              dateArg1: '2025-06-01T00:00:00-07:00',
              dateArg2: '2025-07-01T00:00:00-07:00',
            },
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
          }),
        ),
        ancestors: t.Optional(
          t.Array(QueryAncestorReferenceSchema, {
            description:
              'Restricts results to items contained within any of the specified\nancestors. The user must have access to every listed ancestor. When\nomitted, insights are computed across all accessible items.',
          }),
        ),
        group_by: t.Optional(
          t.Array(QueryInsightsGroupBySchema, {
            description:
              'Defines how data is grouped for insights computation. Currently only a\nsingle grouping field is supported.',
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'The filtering and grouping definition. Filters are applied first, followed\nby grouping, before metrics are computed.',
      },
    ),
    metrics: t.Record(t.String(), QueryInsightsMetricDefinitionSchema, {
      maxProperties: 10,
      example: {
        totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
        countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
      },
      description:
        'A map of user-defined metric aliases to their definitions. A maximum of 10\nmetrics may be defined. Each alias must be a unique, non-empty string of up\nto 256 characters, containing only letters, digits, `_`, `-`, or `.`, and\nmust not start with a digit, `_`, `-`, or `.`. May be empty to request\nonly a total count.',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'Query insights request body',
    description:
      'Request body describing the filtering, grouping, and metrics for an insights\ncomputation.',
  },
)

export const QueryOrderBySchema = t.Object(
  {
    field_key: t.String({
      example: 'enterprise_12345678:book:purchasePrice',
      description: 'The fully qualified field key to sort by.',
    }),
    direction: t.UnionEnum(['asc', 'desc'], {
      example: 'asc',
      description: 'The direction in which results are ordered.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    title: 'Query order by',
    description:
      'A single sorting criterion applied to the query result set. Multiple criteria\nare applied sequentially in the order specified.',
  },
)

export const QueryRequestBodySchema = t.Object(
  {
    query: t.Object(
      {
        predicate: t.String({
          example: 'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
          description:
            'A logical expression used to filter the dataset, similar to an SQL\n`WHERE` clause. May include named parameters referenced as\n`:placeholder`.',
        }),
        params: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            example: { price: 100, name: 'The Hobbit' },
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
          }),
        ),
        ancestors: t.Optional(
          t.Array(QueryAncestorReferenceSchema, {
            description:
              'Restricts results to the specified ancestor entities and their\nrecursive descendants. The user must have read access to every listed\nancestor.',
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'The query definition, including the filtering predicate and its optional\nparameters and ancestor restrictions.',
      },
    ),
    order_by: t.Optional(
      t.Array(QueryOrderBySchema, {
        description:
          'The sorting criteria for the result set. Entries are applied sequentially\nto define multi-level sorting.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 100,
        example: 1,
        description:
          'The maximum number of results to return. Defaults to `50` when not\nprovided.',
        default: 50,
      }),
    ),
    fields: t.Optional(
      t.Array(t.String({ example: 'box:item:name' }), {
        example: ['box:item:name', 'enterprise_12345678:book'],
        description:
          'Controls which additional fields are included in each result entry. Each\nvalue must be one of: a fully qualified item field key (for example\n`box:item:name`), a metadata template key to hydrate the full template (for\nexample `enterprise_12345678:project`), or a specific metadata template\nfield key to hydrate a single field from the template (for example\n`enterprise_12345678:project:name`). When omitted, entries include only the\nitem type and identifier.',
      }),
    ),
    marker: t.Optional(
      t.String({
        example: 'xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA=',
        description:
          'An opaque token returned from a previous response, used to continue\nretrieval. When provided, all other request parameters must exactly match\nthose of the original request.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      query: {
        predicate: 'enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name',
        params: { price: 100, name: 'The Hobbit' },
        ancestors: [{ id: '789', type: 'folder' }],
      },
      order_by: [{ field_key: 'enterprise_12345678:book:purchasePrice', direction: 'asc' }],
      limit: 1,
      fields: ['box:item:name', 'enterprise_12345678:book'],
    },
    title: 'Query request body',
    description:
      'Request body describing the query to run, including the filtering predicate,\noptional sorting, pagination, and the fields to return for each result.',
  },
)

export const QueryResultEntrySchema = t.Object(
  {
    id: t.String({ example: '12345', description: 'The unique identifier of the matching item.' }),
    type: t.String({ example: 'file', description: 'The type of the matching item.' }),
  },
  {
    additionalProperties: t.Unknown(),
    title: 'Query result entry',
    description:
      'A single item matching the query. Always includes the item `type` and `id`.\nIf a `fields` parameter was specified in the request, then additional item\nand/or metadata fields will be provided.',
  },
)

export const QueryResultsSchema = t.Object(
  {
    entries: t.Array(QueryResultEntrySchema, {
      description: 'The list of items matching the query predicate.',
    }),
    next_marker: t.Union([
      t.String({
        example: 'xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA=',
        description:
          'The marker for the start of the next page of results. When `null`, there\nare no further results available.',
      }),
      t.Null(),
    ]),
    limit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 50,
      description:
        'The limit that was used for this request. This will be the same as the limit query \nparameter unless that value exceeded the maximum value allowed.',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
    title: 'Query results',
    description:
      'A paginated list of items matching the query, using milestone-based marker\npagination.',
  },
)

export const ShuttleAgentCredentialsSchema = t.Object(
  {
    registration_token: t.String({
      example: 'eyJhbGciOi...',
      description:
        'The installation token to paste into the Windows agent installer to\nregister the agent.',
    }),
    expires_at: t.Date({
      example: '2026-03-16T12:00:00Z',
      description: 'When the registration token expires and can no longer be used.',
    }),
  },
  {
    title: 'Shuttle agent credentials',
    description:
      'The installation credentials issued for a Windows shuttle system. The\nregistration token is pasted into the Windows agent installer to register\nthe agent with its system.',
  },
)

export const ShuttleSubjectRoleSchema = t.UnionEnum(
  ['owner', 'creator', 'updater', 'namespace_account', 'sharee', 'account_holder', 'unknown'],
  {
    example: 'owner',
    title: 'Shuttle subject role',
    description: 'A role a source subject holds on the source system.',
    default: undefined,
  },
)

export const ShuttleSubjectSchema = t.Object(
  {
    type: t.UnionEnum(['user', 'group'], {
      example: 'user',
      description: 'Whether this subject is a user or a group.',
      default: undefined,
    }),
    id: t.Optional(
      t.Union([
        t.String({
          example: 'sp-user-001',
          description:
            'The platform-native identifier of the subject. `null` when the system\ndoes not provide one.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'user@example.com',
          description: 'The email address of the subject. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Jane Doe',
          description: 'The display name of the subject. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
    roles: t.Optional(
      t.Union([
        t.Array(ShuttleSubjectRoleSchema, {
          example: ['owner'],
          description: 'Roles this subject holds on the source. `null` when no roles are known.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle subject',
    description: 'A subject discovered on the source migration system, such as a user or\ngroup.',
  },
)

export const ShuttleTargetSubjectSchema = t.Object(
  {
    type: t.UnionEnum(['user', 'group'], {
      example: 'user',
      description: 'Whether the Box target is a user or a group.',
      default: undefined,
    }),
    id: t.Optional(
      t.Union([
        t.String({
          example: '12345678',
          description:
            'The Box user or group ID. `null` when the mapping was not created\nthrough this API and is identified by email (user) or name (group)\ninstead. Skip is represented by `target: null`, not a missing `id`.\nCreate and update always send `id`.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'user@example.com',
          description: 'The email address of the target. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Jane Doe',
          description: 'The display name of the target. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle target subject',
    description: 'A Box user or group that a source subject is mapped to.',
  },
)

export const ShuttleDiscoveredSubjectSchema = t.Object(
  {
    id: t.String({
      example: '6a315c0754833bfc5df067bf',
      description: 'The unique identifier for the discovered subject.',
    }),
    type: t.Literal('shuttle_discovered_subject', {
      example: 'shuttle_discovered_subject',
      description: 'The value will always be `shuttle_discovered_subject`.',
    }),
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this subject belongs to.',
    }),
    revision: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 3,
      description: 'The scan revision this discovered subject belongs to.',
    }),
    source: t.Intersect([ShuttleSubjectSchema, t.Unknown()]),
    suggested_target: t.Optional(
      t.Union(
        [
          ShuttleTargetSubjectSchema,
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
        ],
        {
          example: { type: 'user', id: '12345678', email: 'user@example.com', name: 'Jane Doe' },
          description:
            'A suggested Box target inferred during the scan. `null` when no\nsuggestion was made.',
        },
      ),
    ),
  },
  {
    title: 'Shuttle discovered subject',
    description:
      'A subject discovered on the source system during a scan, with an optional\nsuggested Box target.',
  },
)

export const ShuttleDiscoveredSubjectsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttleDiscoveredSubjectSchema, {
        description: 'A list of discovered subjects.',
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
  ],
  {
    title: 'Shuttle discovered subjects',
    description: 'A paginated list of subjects discovered on the source system.',
  },
)

export const ShuttleJobPermissionConflictStrategySchema = t.UnionEnum(
  [
    'preserve_structure_restrict_sharing',
    'preserve_structure_expand_sharing',
    'preserve_sharing_modify_structure',
    'warn_permissions_conflicts',
  ],
  {
    example: 'preserve_structure_restrict_sharing',
    title: 'Shuttle job permission conflict strategy',
    description: 'The strategy used to resolve permission conflicts.',
    default: undefined,
  },
)

export const ShuttleJobSchema = t.Object(
  {
    id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier for the shuttle job.',
    }),
    type: t.Literal('shuttle_job', {
      example: 'shuttle_job',
      description: 'The value will always be `shuttle_job`.',
    }),
    name: t.String({
      example: 'Q4 SharePoint to Box',
      description: 'The human-readable name of the shuttle job.',
    }),
    comment: t.Optional(
      t.Union([
        t.String({
          example: 'Migrating the finance department archives.',
          description: 'An optional free-form comment describing the shuttle job.',
        }),
        t.Null(),
      ]),
    ),
    job_type: t.UnionEnum(['transfer', 'analysis'], {
      example: 'transfer',
      description: 'The type of work the shuttle job performs.',
      default: undefined,
    }),
    state: t.String({
      example: 'created',
      description:
        'The current state of the shuttle job. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`created`, `started`, `stopped`, `completed`, `failed`, `invalid`, and\n`unknown`. Clients should treat any value they do not recognize as\n`unknown`.',
    }),
    mapping_state: t.String({
      example: 'awaiting_path_mapping',
      description:
        'The current mapping-preparation state of the job. This is an open string\nwhose set of values is expected to grow; the currently documented values\ninclude `awaiting_path_mapping`, `importing_paths`,\n`paths_import_rejected`, `paths_invalid`, `paths_ready`,\n`scanning_source`, `source_scan_failed`, `source_scan_out_of_date`,\n`awaiting_subject_mapping`, `importing_subjects`,\n`subjects_import_rejected`, `mapping_complete`, `building_map`,\n`map_build_failed`, `map_out_of_date`, and `ready`.\n`paths_import_rejected` means the last path-mapping spreadsheet was\nrejected or failed and the path mappings have not been changed since;\nit clears on the next import or the next manual path-mapping change.\n`subjects_import_rejected` means the last subject-mapping spreadsheet\nwas rejected or failed and the subject mappings have not been changed\nsince; it clears on the next import or the next manual subject-mapping\nchange.',
    }),
    source_system: t.Object(
      {
        type: t.Literal('shuttle_system', {
          example: 'shuttle_system',
          description: 'The value will always be `shuttle_system`.',
        }),
        id: t.String({
          example: '6a3ba68e810d9156194530a1',
          description: 'The unique identifier for the source system.',
        }),
        name: t.String({
          example: 'SharePoint',
          description: 'The human-readable name of the source system.',
        }),
      },
      { description: 'The source system the shuttle job migrates content from.' },
    ),
    account_mapping: t.Optional(
      t.Object(
        {
          is_enabled: t.Boolean({
            example: true,
            description: 'Whether account mapping is enabled for the shuttle job.',
          }),
          permission_conflict_strategy: t.Optional(
            t.Union(
              [
                ShuttleJobPermissionConflictStrategySchema,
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
              ],
              {
                example: 'preserve_structure_restrict_sharing',
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
              },
            ),
          ),
          are_external_shares_mapped: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether external shares are mapped during the migration.',
            }),
          ),
          are_permissions_mapped: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether permissions are mapped during the migration.',
            }),
          ),
        },
        {
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        },
      ),
    ),
    tags: t.Optional(
      t.Array(
        t.String({ example: 'q4', description: 'A single tag associated with the shuttle job.' }),
        {
          example: ['q4', 'hr'],
          description: 'A list of free-form tags associated with the shuttle job.',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          bandwidth_limit_bytes_per_sec: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 10485760,
                description:
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
              }),
              t.Null(),
            ]),
          ),
          are_deletions_mirrored: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether deletions in the source system are mirrored in Box.',
            }),
          ),
          are_file_versions_synced: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether prior file versions are synced during the migration.',
            }),
          ),
          max_file_versions: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: 10,
                description: 'The maximum number of file versions to sync. `null` when unlimited.',
              }),
              t.Null(),
            ]),
          ),
          is_overwrite_enabled: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether existing files in Box are overwritten.',
            }),
          ),
          are_completed_mappings_skipped_on_rerun: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            }),
          ),
          is_content_scanning_enabled: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            }),
          ),
          include_shared_source_folders: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            }),
          ),
          include_shared_destination_folders: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            }),
          ),
        },
        { description: 'The tunable settings that control how the shuttle job runs.' },
      ),
    ),
  },
  {
    title: 'Shuttle job',
    description:
      'A standard representation of a shuttle job. A shuttle job describes a\nmigration of content from a source system into Box, including its current\nstate, mapping-preparation state, and mapping configuration.',
  },
)

export const ShuttleJobCreateRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      example: 'Q4 SharePoint to Box',
      description: 'The human-readable name of the shuttle job.',
    }),
    job_type: t.UnionEnum(['transfer', 'analysis'], {
      example: 'transfer',
      description: 'The type of work the shuttle job performs.',
      default: undefined,
    }),
    source_system_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the source system to migrate from.',
    }),
    comment: t.Optional(
      t.String({
        example: 'Migrating the finance department archives.',
        description: 'An optional free-form comment describing the shuttle job.',
      }),
    ),
    tags: t.Optional(
      t.Array(
        t.String({ example: 'q4', description: 'A single tag associated with the shuttle job.' }),
        {
          example: ['q4', 'hr'],
          description: 'A list of free-form tags associated with the shuttle job.',
        },
      ),
    ),
    account_mapping: t.Optional(
      t.Object(
        {
          is_enabled: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether account mapping is enabled for the shuttle job. Defaults to\n`false` when `account_mapping` is omitted on create.',
            }),
          ),
          permission_conflict_strategy: t.Optional(
            t.Union(
              [
                ShuttleJobPermissionConflictStrategySchema,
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
              ],
              {
                example: 'preserve_structure_restrict_sharing',
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
              },
            ),
          ),
          are_external_shares_mapped: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether external shares are mapped during the migration.',
            }),
          ),
          are_permissions_mapped: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether permissions are mapped during the migration.',
            }),
          ),
        },
        {
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box. When this object is omitted,\nthe job is created with `is_enabled` set to `false`.',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          bandwidth_limit_bytes_per_sec: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 10485760,
                description:
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
              }),
              t.Null(),
            ]),
          ),
          are_deletions_mirrored: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether deletions in the source system are mirrored in Box.',
            }),
          ),
          are_file_versions_synced: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether prior file versions are synced during the migration.',
            }),
          ),
          max_file_versions: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: 10,
                description: 'The maximum number of file versions to sync. `null` when unlimited.',
              }),
              t.Null(),
            ]),
          ),
          is_overwrite_enabled: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether existing files in Box are overwritten.',
            }),
          ),
          are_completed_mappings_skipped_on_rerun: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            }),
          ),
          is_content_scanning_enabled: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            }),
          ),
          include_shared_source_folders: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            }),
          ),
          include_shared_destination_folders: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            }),
          ),
        },
        { description: 'The tunable settings that control how the shuttle job runs.' },
      ),
    ),
  },
  {
    title: 'Shuttle job create request',
    description: 'The request body used to create a new shuttle job.',
  },
)

export const ShuttleJobsSchema = t.Intersect(
  [
    t.Object({ entries: t.Array(ShuttleJobSchema, { description: 'A list of shuttle jobs.' }) }),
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
  ],
  { title: 'Shuttle jobs', description: 'A paginated list of shuttle jobs.' },
)

export const ShuttleJobScheduleTriggerByTimeSchema = t.Object(
  {
    type: t.Literal('by_time', {
      example: 'by_time',
      description: 'The value will always be `by_time`.',
    }),
    start_at: t.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$',
      example: '2026-03-16T09:00:00',
      description:
        'The local wall-clock time when the schedule should first start a\nrun, without an offset or `Z` suffix. Combined with `time_zone` to\ndetermine the instant, including DST.',
    }),
    time_zone: t.String({
      example: 'America/Los_Angeles',
      description:
        'The IANA time zone that gives `start_at` its calendar meaning (for\nexample `America/Los_Angeles`). Recurrence and DST transitions are\nevaluated in this zone.',
    }),
    repeat: t.UnionEnum(['none', 'daily', 'weekly', 'weekdays', 'weekends'], {
      example: 'daily',
      description: 'How often the schedule repeats after `start_at`.',
      default: undefined,
    }),
  },
  {
    title: 'Shuttle job schedule trigger by time',
    description:
      'A time-based trigger that starts the schedule at a wall-clock time and\noptionally repeats.',
  },
)

export const ShuttleJobScheduleTriggerByJobSchema = t.Object(
  {
    type: t.Literal('by_job', {
      example: 'by_job',
      description: 'The value will always be `by_job`.',
    }),
    triggered_by_job_id: t.String({
      example: '8d2ca68e810d9156194530c3',
      description: 'The unique identifier of the shuttle job whose run starts this\nschedule.',
    }),
    last_run_condition: t.UnionEnum(['always', 'on_success', 'on_finish'], {
      example: 'on_success',
      description:
        'When this schedule should start a run relative to the last run of\nthe triggering job.',
      default: undefined,
    }),
  },
  {
    title: 'Shuttle job schedule trigger by job',
    description:
      "A job-based trigger that starts this schedule after another shuttle\njob's run meets a condition.",
  },
)

export const ShuttleJobScheduleTriggerSchema = t.Union(
  [ShuttleJobScheduleTriggerByTimeSchema, ShuttleJobScheduleTriggerByJobSchema],
  {
    title: 'Shuttle job schedule trigger',
    description:
      'When a shuttle job schedule should start a run. Exactly one trigger\nvariant is present, discriminated by `type`.',
  },
)

export const ShuttleJobScheduleSchema = t.Object(
  {
    id: t.String({
      example: '7c1ba68e810d9156194530b2',
      description: 'The unique identifier for the shuttle job schedule.',
    }),
    type: t.Literal('shuttle_job_schedule', {
      example: 'shuttle_job_schedule',
      description: 'The value will always be `shuttle_job_schedule`.',
    }),
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this schedule belongs to.',
    }),
    state: t.UnionEnum(['enabled', 'paused'], {
      example: 'enabled',
      description: 'Whether the schedule is active.',
      default: undefined,
    }),
    run_mode: t.UnionEnum(['transfer', 'simulation', 'analysis'], {
      example: 'transfer',
      description: 'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
      default: undefined,
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Nightly finance share replay.',
          description: 'An optional human-readable description of the schedule.',
        }),
        t.Null(),
      ]),
    ),
    last_attempt_at: t.Optional(
      t.Union([
        t.Date({
          example: '2026-03-16T09:00:12Z',
          description:
            'When the schedule last attempted to start a run. `null` when the\nschedule has never started a run.',
        }),
        t.Null(),
      ]),
    ),
    trigger: ShuttleJobScheduleTriggerSchema,
  },
  {
    title: 'Shuttle job schedule',
    description:
      "A schedule that starts runs of a shuttle job. A schedule is either\ntime-based or triggered by another job's run. Schedules cannot start a\nrun in `scan` mode.",
  },
)

export const ShuttleJobScheduleCreateRequestSchema = t.Object(
  {
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this schedule belongs to.',
    }),
    run_mode: t.UnionEnum(['transfer', 'simulation', 'analysis'], {
      example: 'transfer',
      description: 'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
      default: undefined,
    }),
    state: t.Optional(
      t.UnionEnum(['enabled', 'paused'], {
        example: 'enabled',
        description: 'Whether the schedule is active. When omitted, defaults to `enabled`.',
        default: 'enabled',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Nightly finance share replay.',
          description: 'An optional human-readable description of the schedule.',
        }),
        t.Null(),
      ]),
    ),
    trigger: ShuttleJobScheduleTriggerSchema,
  },
  {
    title: 'Shuttle job schedule create request',
    description: 'The request body used to create a shuttle job schedule.',
  },
)

export const ShuttleJobSchedulesSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttleJobScheduleSchema, {
        description: 'A list of shuttle job schedules.',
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
  ],
  { title: 'Shuttle job schedules', description: 'A paginated list of shuttle job schedules.' },
)

export const ShuttleJobScheduleUpdateRequestSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['enabled', 'paused'], {
        example: 'paused',
        description: 'Whether the schedule is active.',
        default: undefined,
      }),
    ),
    run_mode: t.Optional(
      t.UnionEnum(['transfer', 'simulation', 'analysis'], {
        example: 'simulation',
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Nightly finance share replay.',
          description: 'An optional human-readable description of the schedule.',
        }),
        t.Null(),
      ]),
    ),
    trigger: t.Optional(ShuttleJobScheduleTriggerSchema),
  },
  {
    minProperties: 1,
    title: 'Shuttle job schedule update request',
    description:
      'The request body used to update an existing shuttle job schedule. Only\nthe fields supplied in the request body are changed.',
  },
)

export const ShuttleJobStartRequestSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['transfer', 'simulation', 'scan', 'analysis'], {
        example: 'simulation',
        description: 'The run mode. Defaults to simulation when omitted.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Shuttle job start request',
    description: 'The request body used to start a shuttle job.',
  },
)

export const ShuttleJobUpdateRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        example: 'Q4 SharePoint to Box',
        description: 'The human-readable name of the shuttle job.',
      }),
    ),
    comment: t.Optional(
      t.Union([
        t.String({
          example: 'Migrating the finance department archives.',
          description: 'An optional free-form comment describing the shuttle job.',
        }),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Array(
        t.String({ example: 'q4', description: 'A single tag associated with the shuttle job.' }),
        {
          example: ['q4', 'hr'],
          description: 'A list of free-form tags associated with the shuttle job.',
        },
      ),
    ),
    account_mapping: t.Optional(
      t.Object(
        {
          is_enabled: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether account mapping is enabled for the shuttle job.',
            }),
          ),
          permission_conflict_strategy: t.Optional(
            t.Union(
              [
                ShuttleJobPermissionConflictStrategySchema,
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
              ],
              {
                example: 'preserve_structure_restrict_sharing',
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
              },
            ),
          ),
          are_external_shares_mapped: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether external shares are mapped during the migration.',
            }),
          ),
          are_permissions_mapped: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether permissions are mapped during the migration.',
            }),
          ),
        },
        {
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          bandwidth_limit_bytes_per_sec: t.Optional(
            t.Union([
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 10485760,
                description:
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
              }),
              t.Null(),
            ]),
          ),
          are_deletions_mirrored: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether deletions in the source system are mirrored in Box.',
            }),
          ),
          are_file_versions_synced: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether prior file versions are synced during the migration.',
            }),
          ),
          max_file_versions: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                example: 10,
                description: 'The maximum number of file versions to sync. `null` when unlimited.',
              }),
              t.Null(),
            ]),
          ),
          is_overwrite_enabled: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether existing files in Box are overwritten.',
            }),
          ),
          are_completed_mappings_skipped_on_rerun: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
            }),
          ),
          is_content_scanning_enabled: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
            }),
          ),
          include_shared_source_folders: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
            }),
          ),
          include_shared_destination_folders: t.Optional(
            t.Boolean({
              example: false,
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
            }),
          ),
        },
        { description: 'The tunable settings that control how the shuttle job runs.' },
      ),
    ),
  },
  {
    minProperties: 1,
    title: 'Shuttle job update request',
    description:
      'The request body used to update an existing shuttle job. Only the fields\nsupplied in the request body are changed.',
  },
)

export const ShuttleMappingErrorSchema = t.Object(
  {
    id: t.String({
      example: '6a3ba7c02ea17bc9461eeacf',
      description: 'The unique identifier for the mapping error.',
    }),
    type: t.Literal('shuttle_mapping_error', {
      example: 'shuttle_mapping_error',
      description: 'The value will always be `shuttle_mapping_error`.',
    }),
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this error belongs to.',
    }),
    revision: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      example: 3,
      description: 'The mapping revision this error belongs to.',
    }),
    category: t.String({
      example: 'path',
      description:
        'The category of mapping work that produced the error. This is an open\nstring whose set of values can grow.',
    }),
    path: t.String({
      example: '/Shared Documents/Projects',
      description: 'The path or subject that the mapping error refers to.',
    }),
    messages: t.Array(t.String({ example: 'The source path could not be resolved.' }), {
      minItems: 1,
      example: ['The source path could not be resolved.'],
      description: 'Human-readable messages describing the mapping error.',
    }),
  },
  {
    title: 'Shuttle mapping error',
    description:
      'A problem encountered while preparing path, subject, or permission\nmappings for a shuttle job.',
  },
)

export const ShuttleMappingErrorsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttleMappingErrorSchema, {
        description: 'A list of shuttle mapping errors.',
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
  ],
  { title: 'Shuttle mapping errors', description: 'A paginated list of shuttle mapping errors.' },
)

export const ShuttlePathEntryAccountScopeSchema = t.Object(
  {
    type: t.Literal('account', {
      example: 'account',
      description: 'The value will always be `account`.',
    }),
    id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          description:
            'The platform-native identifier of the account that owns this entry.\n`null` when the system does not provide one. This is not the path\nentry `id`. Maps to `account.id` on an account-scoped path mapping\nlocation.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'user@example.com',
          description:
            'The email of the account that owns this entry. This is a\nsystem-native identifier and is not always an RFC 5322 address.\n`null` when unknown. Maps to `account.email` on an account-scoped\npath mapping location.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Jane Doe',
          description:
            'The display name of the account that owns this entry. `null` when\nunknown. Maps to `account.name` on an account-scoped path mapping\nlocation.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle path entry account scope',
    description:
      'The mapping scope of a path entry that lives under a user or service\naccount. `type` is the discriminator. The remaining fields are the\naccount itself, flattened onto this object — they are not a nested\n`account` wrapper. `id` here is the account identifier, not the path\nentry `id`. Copy these fields onto `account` when creating an\naccount-scoped path mapping.',
  },
)

export const ShuttlePathEntrySharedSpaceScopeSchema = t.Object(
  {
    type: t.Literal('shared_space', {
      example: 'shared_space',
      description: 'The value will always be `shared_space`.',
    }),
    space: t.Optional(
      t.Union([
        t.String({
          example: 'HR Team Site',
          description:
            'The display name of the shared container this entry belongs to.\n`null` when the system has a single implicit container. Maps to\n`space` on a shared-space path mapping location.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle path entry shared space scope',
    description:
      'The mapping scope of a path entry that lives under a shared container\nsuch as a site, team drive, bucket, or file share. `type` is the\ndiscriminator. Copy `space` onto a shared-space path mapping location\nwhen creating a mapping from this row.',
  },
)

export const ShuttlePathEntryScopeSchema = t.Union(
  [ShuttlePathEntryAccountScopeSchema, ShuttlePathEntrySharedSpaceScopeSchema],
  {
    title: 'Shuttle path entry scope',
    description:
      'Which mapping namespace this path entry belongs to. Discriminated by\n`type`: `account` flattens the owning account onto the object;\n`shared_space` carries the shared container name. File versus folder\nis not part of scope. Use `is_directory` on the path entry.',
  },
)

export const ShuttlePathEntrySchema = t.Object(
  {
    id: t.String({
      example: '6a3ba7c02ea17bc9461eeacf',
      description:
        'The unique identifier of this browse row. This is not the account\nidentifier; when `scope.type` is `account`, the account identifier is\n`scope.id`.',
    }),
    type: t.Literal('shuttle_path_entry', {
      example: 'shuttle_path_entry',
      description: 'The value will always be `shuttle_path_entry`.',
    }),
    name: t.String({ example: 'Projects', description: 'The display name of the path entry.' }),
    path: t.String({
      example: '/Shared Documents/Projects',
      description: 'The human-readable path of the entry.',
    }),
    path_id: t.Optional(
      t.Union([
        t.String({
          example: '01ABCDEF23456789',
          description:
            'The system-native identifier of the path. `null` when the selected\nsystem does not provide one. Maps to `path_id` on a path mapping\nlocation.',
        }),
        t.Null(),
      ]),
    ),
    parent_path: t.Optional(
      t.Union([
        t.String({
          example: '/Shared Documents',
          description: 'The human-readable path of the parent entry, or `null` for a root\nentry.',
        }),
        t.Null(),
      ]),
    ),
    scope: t.Intersect([ShuttlePathEntryScopeSchema, t.Unknown()], {
      example: { type: 'shared_space', space: 'HR Team Site' },
    }),
    is_directory: t.Boolean({
      example: true,
      description:
        'Whether the entry is a directory (`true`) or a single file\n(`false`). Maps to `is_directory` on a path mapping location.',
    }),
    can_map: t.Boolean({
      example: true,
      description: 'Whether the entry can be selected in a path mapping.',
    }),
  },
  {
    title: 'Shuttle path entry',
    description:
      'A browsable entry on the source or target system used to build shuttle\npath mappings. Shared fields describe the node. `scope` is a\ndiscriminated object that identifies the mapping namespace so a path\nmapping can be created from this row without extra browse state.',
  },
)

export const ShuttlePathEntriesSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttlePathEntrySchema, { description: 'A list of shuttle path entries.' }),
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
  ],
  { title: 'Shuttle path entries', description: 'A paginated list of shuttle path entries.' },
)

export const ShuttlePathMappingAccountSchema = t.Object(
  {
    id: t.Optional(
      t.Union([
        t.String({
          example: '123456',
          description:
            'The platform-native identifier of the account. `null` when the system\ndoes not provide one.',
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'admin@company.box.com',
          description: 'The email address of the account. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({
          example: 'Box Admin',
          description: 'The display name of the account. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle path mapping account',
    description: 'The account that owns an account-scoped path mapping location.',
  },
)

export const ShuttlePathMappingAccountLocationSchema = t.Object(
  {
    type: t.Literal('account', {
      example: 'account',
      description: 'The value will always be `account`.',
    }),
    path: t.String({
      example: '/HR Migration',
      description: 'The human-readable path relative to the account root.',
    }),
    path_id: t.Optional(
      t.Union([
        t.String({
          example: '1234567890',
          description:
            'The stable identifier of the location. `null` when the system does not\nprovide one.',
        }),
        t.Null(),
      ]),
    ),
    account: t.Optional(t.Intersect([ShuttlePathMappingAccountSchema, t.Unknown()])),
    is_directory: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description: 'Whether the location is a directory. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle path mapping account location',
    description: 'A path mapping location scoped to a user or service account.',
  },
)

export const ShuttlePathMappingSharedSpaceLocationSchema = t.Object(
  {
    type: t.Literal('shared_space', {
      example: 'shared_space',
      description: 'The value will always be `shared_space`.',
    }),
    space: t.Optional(
      t.Union([
        t.String({
          example: 'HR Team Site',
          description:
            'The display name of the shared container. `null` when the system has a\nsingle implicit container.',
        }),
        t.Null(),
      ]),
    ),
    path: t.String({
      example: '/Shared Documents',
      description: 'The human-readable path relative to the shared container.',
    }),
    path_id: t.Optional(
      t.Union([
        t.String({
          example: 'sp-folder-001',
          description:
            'The stable identifier of the location. `null` when the system does not\nprovide one.',
        }),
        t.Null(),
      ]),
    ),
    is_directory: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description: 'Whether the location is a directory. `null` when unknown.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Shuttle path mapping shared space location',
    description:
      'A path mapping location scoped to a shared container such as a site, team\ndrive, bucket, or file share.',
  },
)

export const ShuttlePathMappingLocationSchema = t.Union(
  [ShuttlePathMappingAccountLocationSchema, ShuttlePathMappingSharedSpaceLocationSchema],
  {
    title: 'Shuttle path mapping location',
    description: 'One side of a path mapping. The object shape is determined by `type`.',
  },
)

export const ShuttlePathMappingSchema = t.Object(
  {
    id: t.String({
      example: '6a3ba7a24ea17bc9461eeacd',
      description: 'The unique identifier for the shuttle path mapping.',
    }),
    type: t.Literal('shuttle_path_mapping', {
      example: 'shuttle_path_mapping',
      description: 'The value will always be `shuttle_path_mapping`.',
    }),
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
    }),
    is_path_skipped: t.Boolean({
      example: false,
      description: 'Whether this source path is skipped during the migration.',
    }),
    source: t.Intersect([ShuttlePathMappingLocationSchema, t.Unknown()]),
    target: t.Optional(
      t.Union(
        [
          ShuttlePathMappingLocationSchema,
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
        ],
        {
          example: {
            type: 'account',
            path: '/HR Migration',
            path_id: '1234567890',
            account: { id: '123456', email: 'admin@company.box.com', name: 'Box Admin' },
            is_directory: true,
          },
          description:
            'The destination location. `null` when the source path is skipped or\nthe job has no destination, such as an analysis job.',
        },
      ),
    ),
  },
  {
    title: 'Shuttle path mapping',
    description:
      'A standard representation of a shuttle path mapping. A path mapping\nconnects a source location on the migrated system to a destination in Box,\nor marks the source path as skipped.',
  },
)

export const ShuttlePathMappingAccountInputSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '123456',
        description: 'The platform-native identifier of the account.',
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'admin@company.box.com',
        description: 'The email address of the account.',
      }),
    ),
  },
  {
    minProperties: 1,
    additionalProperties: false,
    title: 'Shuttle path mapping account input',
    description:
      'The account that owns an account-scoped path mapping location. Provide at\nleast one of `id` or `email`.',
  },
)

export const ShuttlePathMappingAccountLocationInputSchema = t.Object(
  {
    type: t.Literal('account', {
      example: 'account',
      description: 'The value will always be `account`.',
    }),
    path: t.String({
      minLength: 1,
      example: '/Shared Documents',
      description: 'The human-readable path relative to the account root.',
    }),
    path_id: t.Optional(
      t.String({
        example: 'sp-folder-001',
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      }),
    ),
    account: t.Intersect([ShuttlePathMappingAccountInputSchema, t.Unknown()]),
    is_directory: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
      }),
    ),
  },
  {
    title: 'Shuttle path mapping account location input',
    description:
      'An account-scoped source location supplied when creating or updating a path\nmapping.',
  },
)

export const ShuttlePathMappingAccountLocationTargetInputSchema = t.Object(
  {
    type: t.Literal('account', {
      example: 'account',
      description: 'The value will always be `account`.',
    }),
    path: t.String({
      minLength: 1,
      example: '/HR Migration',
      description: 'The human-readable path relative to the account root.',
    }),
    path_id: t.Optional(
      t.String({
        example: '1234567890',
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      }),
    ),
    account: t.Intersect([ShuttlePathMappingAccountInputSchema, t.Unknown()]),
  },
  {
    title: 'Shuttle path mapping account location target input',
    description:
      'An account-scoped destination location supplied when creating or updating a\npath mapping.',
  },
)

export const ShuttlePathMappingSharedSpaceLocationInputSchema = t.Object(
  {
    type: t.Literal('shared_space', {
      example: 'shared_space',
      description: 'The value will always be `shared_space`.',
    }),
    space: t.Optional(
      t.String({
        example: 'HR Team Site',
        description:
          'The display name of the shared container. Required for systems with\nmultiple containers.',
      }),
    ),
    path: t.String({
      minLength: 1,
      example: '/Shared Documents',
      description: 'The human-readable path relative to the shared container.',
    }),
    path_id: t.Optional(
      t.String({
        example: 'sp-folder-001',
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      }),
    ),
    is_directory: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
      }),
    ),
  },
  {
    title: 'Shuttle path mapping shared space location input',
    description:
      'A shared-container source location supplied when creating or updating a\npath mapping.',
  },
)

export const ShuttlePathMappingLocationInputSchema = t.Union(
  [ShuttlePathMappingAccountLocationInputSchema, ShuttlePathMappingSharedSpaceLocationInputSchema],
  {
    title: 'Shuttle path mapping location input',
    description:
      'A source location supplied when creating or updating a path mapping. The\nobject shape is determined by `type`.',
  },
)

export const ShuttlePathMappingSharedSpaceLocationTargetInputSchema = t.Object(
  {
    type: t.Literal('shared_space', {
      example: 'shared_space',
      description: 'The value will always be `shared_space`.',
    }),
    space: t.Optional(
      t.String({
        example: 'HR Team Site',
        description:
          'The display name of the shared container. Required for systems with\nmultiple containers.',
      }),
    ),
    path: t.String({
      minLength: 1,
      example: '/HR Migration',
      description: 'The human-readable path relative to the shared container.',
    }),
    path_id: t.Optional(
      t.String({
        example: '1234567890',
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
      }),
    ),
  },
  {
    title: 'Shuttle path mapping shared space location target input',
    description:
      'A shared-container destination location supplied when creating or updating\na path mapping.',
  },
)

export const ShuttlePathMappingTargetLocationInputSchema = t.Union(
  [
    ShuttlePathMappingAccountLocationTargetInputSchema,
    ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
  ],
  {
    title: 'Shuttle path mapping target location input',
    description:
      'A destination location supplied when creating or updating a path mapping.\nThe object shape is determined by `type`. Destination input does not\ninclude `is_directory`; that flag is taken from the source.',
  },
)

export const ShuttlePathMappingCreateRequestSchema = t.Object(
  {
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
    }),
    is_path_skipped: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether this source path should be skipped during the migration.\nDefaults to `false`.',
        default: false,
      }),
    ),
    source: t.Intersect([ShuttlePathMappingLocationInputSchema, t.Unknown()]),
    target: t.Optional(
      t.Union(
        [
          ShuttlePathMappingTargetLocationInputSchema,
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
        ],
        {
          example: {
            type: 'account',
            path: '/HR Migration',
            account: { email: 'admin@company.box.com' },
          },
          description:
            'The destination location to migrate to. Omit or set to `null` when the\nsource path is skipped.',
        },
      ),
    ),
  },
  {
    title: 'Shuttle path mapping create request',
    description: 'The request body used to create a new shuttle path mapping.',
  },
)

export const ShuttlePathMappingImportCreateRequestSchema = t.Object(
  {
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job whose path mappings are\nreplaced.',
    }),
    file_id: t.String({
      example: '12345678901',
      description:
        'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
    }),
  },
  {
    title: 'Shuttle path mapping import create request',
    description:
      "The request body used to import a shuttle job's path mappings from a\nspreadsheet already stored in Box.",
  },
)

export const ShuttlePathMappingsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttlePathMappingSchema, {
        description: 'A list of shuttle path mappings.',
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
  ],
  { title: 'Shuttle path mappings', description: 'A paginated list of shuttle path mappings.' },
)

export const ShuttlePathMappingUpdateRequestSchema = t.Object(
  {
    is_path_skipped: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether this source path should be skipped during the migration.',
      }),
    ),
    source: t.Optional(t.Intersect([ShuttlePathMappingLocationInputSchema, t.Unknown()])),
    target: t.Optional(
      t.Union(
        [
          ShuttlePathMappingTargetLocationInputSchema,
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
        ],
        {
          example: {
            type: 'account',
            path: '/HR Migration',
            account: { email: 'admin@company.box.com' },
          },
          description:
            'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
        },
      ),
    ),
  },
  {
    minProperties: 1,
    title: 'Shuttle path mapping update request',
    description:
      'The request body used to update an existing shuttle path mapping. Only the\nfields supplied in the request body are changed. `job_id`, `id`, and `type`\nare immutable.',
  },
)

export const ShuttleReportOutputSchema = t.Object(
  {
    id: t.String({
      example: '12345678',
      description: 'The unique identifier of the generated Box file or folder.',
    }),
    type: t.UnionEnum(['file', 'folder'], {
      example: 'file',
      description: 'The Box object type of the generated file or folder.',
      default: undefined,
    }),
  },
  {
    title: 'Shuttle report output',
    description: 'A reference to the generated Box file or folder.',
  },
)

export const ShuttleReportSchema = t.Object(
  {
    id: t.String({
      example: '6a3ba8d14f2c91e8370b4d12',
      description: 'The unique identifier for the shuttle report.',
    }),
    type: t.Literal('shuttle_report', {
      example: 'shuttle_report',
      description: 'The value will always be `shuttle_report`.',
    }),
    run_id: t.String({
      example: '6a3ba68e810d9156194530a1:42',
      description: 'The unique identifier of the shuttle run this report was generated\nfor.',
    }),
    status: t.String({
      example: 'complete',
      description:
        'The generation status of the report. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`pending`, `processing`, `complete`, `failed`, `canceled`, and\n`unknown`. Keep polling `pending` and `processing`. Stop on\n`complete`, `failed`, `canceled`, and `unknown`. Treat any value that\nis not recognized the same as `unknown`: do not fail parsing, and do\nnot keep polling.',
    }),
    format: t.UnionEnum(['xlsx', 'csv'], {
      example: 'xlsx',
      description: 'The output file format of the report.',
      default: undefined,
    }),
    sections: t.Optional(
      t.Array(
        t.String({ example: 'event_log', description: 'A section included in the report.' }),
        {
          minItems: 1,
          example: ['event_log', 'transfer_overview'],
          description:
            'The sections included in the report. Echoes the sections requested on\ncreate. This is an open list whose set of values is expected to grow;\nthe currently documented values include `files_and_folders`,\n`event_log`, `transfer_overview`, `source_users`, `target_users`,\n`source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`. Omitted on\nolder reports that have no stored section list. New reports always\ninclude this field.',
        },
      ),
    ),
    users_scope: t.Optional(
      t.UnionEnum(['migrated', 'all'], {
        example: 'migrated',
        description: 'Which users are included in user-related report sections.',
        default: undefined,
      }),
    ),
    output: t.Union(
      [
        ShuttleReportOutputSchema,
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
      ],
      {
        example: { id: '12345678', type: 'file' },
        description:
          'The generated Box file or folder. Always present; `null` until\n`status` is `complete`.',
      },
    ),
    created_at: t.Optional(
      t.Date({
        example: '2026-03-15T06:35:00Z',
        description: 'When report generation was requested.',
      }),
    ),
    completed_at: t.Union([
      t.Date({
        example: '2026-03-15T06:36:12Z',
        description:
          'When report generation finished. Always present; `null` while\ngeneration is still in progress.',
      }),
      t.Null(),
    ]),
  },
  {
    title: 'Shuttle report',
    description:
      'A report generated asynchronously for a shuttle job run. Keep polling\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. The generated Box file\nor folder is `null` until generation finishes.',
  },
)

export const ShuttleReportCreateRequestSchema = t.Object(
  {
    run_id: t.String({
      example: '6a3ba68e810d9156194530a1:42',
      description: 'The unique identifier of the shuttle run to generate a report for.',
    }),
    format: t.UnionEnum(['xlsx', 'csv'], {
      example: 'xlsx',
      description: 'The output file format of the report.',
      default: undefined,
    }),
    sections: t.Array(
      t.String({ example: 'event_log', description: 'A section to include in the report.' }),
      {
        minItems: 1,
        example: ['event_log', 'transfer_overview'],
        description:
          "The sections to include in the report. Must be a non-empty subset of\nthe run's `available_report_sections`. This is an open list whose set\nof values is expected to grow; the currently documented values include\n`files_and_folders`, `event_log`, `transfer_overview`, `source_users`,\n`target_users`, `source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`.",
      },
    ),
    users_scope: t.Optional(
      t.UnionEnum(['migrated', 'all'], {
        example: 'migrated',
        description:
          'Which users to include in user-related report sections. Defaults to\n`migrated` when omitted.',
        default: 'migrated',
      }),
    ),
  },
  {
    title: 'Shuttle report create request',
    description:
      'The request body used to generate a report for a shuttle run. Generation\nis asynchronous: the created report is returned immediately in `pending`\nor `processing` status. Poll `GET /shuttle_reports/{shuttle_report_id}`\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. Repeating this request\nwith the same parameters reuses the existing report instead of creating\na duplicate.',
  },
)

export const ShuttleReportsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttleReportSchema, { description: 'A list of shuttle reports.' }),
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
  ],
  { title: 'Shuttle reports', description: 'A paginated list of shuttle reports.' },
)

export const ShuttleRunSchema = t.Object(
  {
    id: t.String({
      example: '6a3ba68e810d9156194530a1:42',
      description:
        'The unique identifier for the shuttle run, in the form\n`{job_id}:{run_number}`.',
    }),
    type: t.Literal('shuttle_run', {
      example: 'shuttle_run',
      description: 'The value will always be `shuttle_run`.',
    }),
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this run belongs to.',
    }),
    run_mode: t.String({
      example: 'transfer',
      description:
        'The mode the run was started in. This is an open string whose set of\nvalues is expected to grow; the currently documented values include\n`transfer`, `simulation`, `analysis`, `scan`, and `unknown`. Clients\nshould treat any value they do not recognize as `unknown`.',
    }),
    state: t.String({
      example: 'completed',
      description:
        'The current state of the shuttle run. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`running`, `stopping`, `completed`, `completed_with_errors`, `stopped`,\n`failed`, `timed_out`, and `unknown`. Clients should treat any value\nthey do not recognize as `unknown`.',
    }),
    started_at: t.Optional(
      t.Date({ example: '2026-03-15T02:00:00Z', description: 'When the run started.' }),
    ),
    ended_at: t.Optional(
      t.Union([
        t.Date({
          example: '2026-03-15T06:30:00Z',
          description: 'When the run ended. `null` while the run is still in progress.',
        }),
        t.Null(),
      ]),
    ),
    duration_seconds: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 16200,
          description:
            'Total duration of the run in seconds. `null` while the run is still in\nprogress.',
        }),
        t.Null(),
      ]),
    ),
    stats: t.Optional(
      t.Object(
        {
          bytes_sent: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1073741824,
              description: 'Bytes transferred during the run.',
            }),
          ),
          files_sent: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 4200,
              description: 'Files transferred during the run.',
            }),
          ),
          folders_created: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 350,
              description: 'Folders created on the destination during the run.',
            }),
          ),
          is_estimated: t.Optional(
            t.Boolean({
              example: false,
              description: 'Whether these figures are estimates rather than final counts.',
            }),
          ),
        },
        { description: 'Transfer statistics collected during the run.' },
      ),
    ),
    created_by: t.Optional(
      t.Union(
        [
          UserBaseSchema,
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
        ],
        {
          example: { id: '11446498', type: 'user' },
          description:
            'The user who started the run. `null` for schedule- or system-initiated\nruns.',
        },
      ),
    ),
    available_report_sections: t.Optional(
      t.Array(
        t.String({ example: 'event_log', description: 'A report section available for this run.' }),
        {
          example: ['event_log', 'files_and_folders'],
          description:
            'Report sections that can be requested for this run. This is an open\nlist whose set of values is expected to grow; the currently documented\nvalues include `files_and_folders`, `event_log`, `transfer_overview`,\n`source_users`, `target_users`, `source_collaborators`,\n`target_collaborators`, `source_collaborations`, and\n`target_collaborations`.',
        },
      ),
    ),
  },
  {
    title: 'Shuttle run',
    description:
      'A historical instance of a shuttle job run. A run is created each time\na job is started. Run IDs have the form `{job_id}:{run_number}`.',
  },
)

export const ShuttleRunsSchema = t.Intersect(
  [
    t.Object({ entries: t.Array(ShuttleRunSchema, { description: 'A list of shuttle runs.' }) }),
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
  ],
  { title: 'Shuttle runs', description: 'A paginated list of shuttle runs.' },
)

export const ShuttleSubjectMappingSchema = t.Object(
  {
    id: t.String({
      example: '6a3ba7b12ea17bc9461eeace',
      description: 'The unique identifier for the shuttle subject mapping.',
    }),
    type: t.Literal('shuttle_subject_mapping', {
      example: 'shuttle_subject_mapping',
      description: 'The value will always be `shuttle_subject_mapping`.',
    }),
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
    }),
    discovered_subject_id: t.Optional(
      t.Union([
        t.String({
          example: '6a3ba7c02ea17bc9461eeacf',
          description:
            'The unique identifier of the discovered subject this mapping applies to.\n`null` for legacy mappings created before this field was tracked.',
        }),
        t.Null(),
      ]),
    ),
    revision: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 3,
          description:
            'The discovery-requirements revision this mapping was resolved against.\n`null` for legacy mappings.',
        }),
        t.Null(),
      ]),
    ),
    is_subject_skipped: t.Boolean({
      example: false,
      description: 'Whether this subject is skipped during the migration.',
    }),
    source: t.Intersect([ShuttleSubjectSchema, t.Unknown()]),
    target: t.Optional(
      t.Union(
        [
          ShuttleTargetSubjectSchema,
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
        ],
        {
          example: {
            type: 'user',
            id: '12345678',
            email: 'jane.doe@company.box.com',
            name: 'Jane Doe',
          },
          description:
            'The Box target subject. `null` when the subject is skipped or not yet\nassigned.',
        },
      ),
    ),
  },
  {
    title: 'Shuttle subject mapping',
    description:
      'A standard representation of a shuttle subject mapping. A subject mapping\nconnects a discovered source subject to a Box user or group, or marks the\nsubject as skipped.',
  },
)

export const ShuttleTargetSubjectInputSchema = t.Object(
  {
    type: t.UnionEnum(['user', 'group'], {
      example: 'user',
      description: 'Whether the Box target is a user or a group.',
      default: undefined,
    }),
    id: t.String({ example: '12345678', description: 'The identifier of the target Box subject.' }),
  },
  {
    title: 'Shuttle target subject input',
    description: 'A Box user or group to map a source subject to.',
  },
)

export const ShuttleSubjectMappingCreateRequestSchema = t.Object(
  {
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
    }),
    discovered_subject_id: t.String({
      example: '6a3ba7c02ea17bc9461eeacf',
      description: 'The unique identifier of the discovered subject to map.',
    }),
    revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3,
        description:
          'The discovery-requirements revision to resolve against. Omit to use the\nlatest revision.',
      }),
    ),
    is_subject_skipped: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether this subject should be skipped during the migration. Defaults\nto `false`.',
        default: false,
      }),
    ),
    target: t.Optional(
      t.Union(
        [
          ShuttleTargetSubjectInputSchema,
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
        ],
        {
          example: { type: 'user', id: '12345678' },
          description:
            'The Box target to map to. Omit or set to `null` when the subject is\nskipped.',
        },
      ),
    ),
  },
  {
    title: 'Shuttle subject mapping create request',
    description: 'The request body used to create a new shuttle subject mapping.',
  },
)

export const ShuttleSubjectMappingImportCreateRequestSchema = t.Object(
  {
    job_id: t.String({
      example: '6a3ba68e810d9156194530a1',
      description: 'The unique identifier of the shuttle job whose subject mappings are\nreplaced.',
    }),
    file_id: t.String({
      example: '12345678901',
      description:
        'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
    }),
  },
  {
    title: 'Shuttle subject mapping import create request',
    description:
      "The request body used to import a shuttle job's subject mappings from a\nspreadsheet already stored in Box.",
  },
)

export const ShuttleSubjectMappingsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttleSubjectMappingSchema, {
        description: 'A list of shuttle subject mappings.',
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
  ],
  {
    title: 'Shuttle subject mappings',
    description: 'A paginated list of shuttle subject mappings.',
  },
)

export const ShuttleSubjectMappingUpdateRequestSchema = t.Object(
  {
    is_subject_skipped: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether this subject should be skipped during the migration.',
      }),
    ),
    target: t.Optional(
      t.Union(
        [
          ShuttleTargetSubjectInputSchema,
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
        ],
        {
          example: { type: 'user', id: '12345678' },
          description:
            'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
        },
      ),
    ),
  },
  {
    minProperties: 1,
    title: 'Shuttle subject mapping update request',
    description:
      'The request body used to update an existing shuttle subject mapping. Only\nthe fields supplied in the request body are changed. `job_id`, `id`,\n`type`, `source`, `discovered_subject_id`, and `revision` are immutable.',
  },
)

export const ShuttleSystemSchema = t.Object(
  {
    id: t.String({
      example: '6a315c0754833bfc5df067bf',
      description: 'The unique identifier for the shuttle system.',
    }),
    type: t.Literal('shuttle_system', {
      example: 'shuttle_system',
      description: 'The value will always be `shuttle_system`.',
    }),
    name: t.String({ example: 'BoxProd', description: 'The display name of the shuttle system.' }),
    system_type: t.String({
      example: 'box',
      description:
        'Identifies the kind of source or destination this system represents, for\nexample `box`, `windows`, `sharepoint`, or `amazon_s3`. New system types\nare added over time, so clients must tolerate values they do not\nrecognize rather than treating this as a fixed set.',
    }),
    label: t.Optional(
      t.String({
        example: 'Box (Production)',
        description: 'A server-computed display label for the system.',
      }),
    ),
    state: t.UnionEnum(['connected', 'disconnected', 'unknown'], {
      example: 'connected',
      description: 'The current connection state of the shuttle system.',
      default: undefined,
    }),
  },
  {
    title: 'Shuttle system',
    description:
      'A standard representation of a shuttle system. A shuttle system describes a\nsource or destination that Shuttle can migrate content to or from, along\nwith its current connection state.',
  },
)

export const ShuttleSystemCreateRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      example: 'NYC File Server',
      description: 'The display name for the new shuttle system.',
    }),
    system_type: t.Literal('windows', {
      example: 'windows',
      description:
        'The public system type identifier for the new shuttle system. Only\n`windows` is currently supported through the public API.',
    }),
  },
  {
    title: 'Shuttle system create request',
    description:
      'The request body for creating a shuttle system. Only Windows agent systems\ncan be created through the public API, so `system_type` must be `windows`.',
  },
)

export const ShuttleSystemsSchema = t.Intersect(
  [
    t.Object({
      entries: t.Array(ShuttleSystemSchema, { description: 'A list of shuttle systems.' }),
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
  ],
  { title: 'Shuttle systems', description: 'A paginated list of shuttle systems.' },
)

export const ShuttleSystemUpdateRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        minLength: 1,
        example: 'NYC File Server (Primary)',
        description: 'The updated display name for the shuttle system.',
      }),
    ),
  },
  {
    minProperties: 1,
    title: 'Shuttle system update request',
    description:
      'The request body for updating a shuttle system. Only the fields supplied are\nchanged.',
  },
)
