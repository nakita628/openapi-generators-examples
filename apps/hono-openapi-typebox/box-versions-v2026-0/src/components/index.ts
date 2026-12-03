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

export const AiSessionSchema = Type.Object(
  {
    type: Type.Literal('ai_session', {
      description: 'The value is always `ai_session`.',
      examples: ['ai_session'],
    }),
    id: Type.String({
      description:
        'The unique identifier for the AI session. This is also the A2A\n`contextId` for the conversation. Treat the value as opaque.',
      examples: ['23489723'],
    }),
    name: Type.Union([
      Type.String({
        description:
          'The display name of the AI session. Sessions created through the A2A API\nare named automatically. The value is `null` only when no name was\nrecorded.',
        examples: ['a2a-126bda90-ae78-4c81-b55f-c7ed9b678a8f'],
      }),
      Type.Null(),
    ]),
    source: Type.Literal('api', {
      description:
        'The origin of the AI session. Currently always `api`. New values\nmay be added, so clients must tolerate values they do not recognize.',
      examples: ['api'],
    }),
    client_id: Type.Union([
      Type.String({
        description:
          'The OAuth client ID of the application that created the AI session, as\nshown in the Developer Console. The value is `null` if the application is\nnot known.',
        examples: ['ly1nj6n11vionaie65emwzk575hnnmrk'],
      }),
      Type.Null(),
    ]),
    created_by: Type.Intersect([
      UserBaseSchema,
      Type.Any({ description: 'The user who created the AI session.' }),
    ]),
    updated_by: Type.Intersect([
      UserBaseSchema,
      Type.Any({ description: 'The user whose action last updated the AI session.' }),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the AI session was created.',
      examples: ['2026-09-01T10:30:00Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the AI session was last updated. It advances on\neach turn of session activity, so it also serves as the most recently\nused ordering.',
      examples: ['2026-09-18T14:22:00Z'],
    }),
  },
  {
    ref: 'AiSession',
    description:
      'A standard representation of an AI session. An AI session holds the\nconversation state for a series of interactions with a Box AI agent. Its `id`\nis the A2A context identifier for that conversation.',
  },
)

export type AiSession = Static<typeof AiSessionSchema>

export const AiSessionsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(AiSessionSchema, {
        description: 'A list of AI sessions. The list is empty when there are no results.',
      }),
      limit: Type.Unknown(),
      next_marker: Type.Unknown(),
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
  { ref: 'AiSessions', description: 'A paginated list of AI sessions.' },
)

export type AiSessions = Static<typeof AiSessionsSchema>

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

export const AutomateWorkflowReferenceSchema = Type.Object(
  {
    id: Type.String({
      description: 'The identifier for the Automate workflow instance.',
      examples: ['545'],
    }),
    type: Type.Literal('workflow', { description: 'The object type.', examples: ['workflow'] }),
    name: Type.Optional(
      Type.String({
        description: 'The display name for the Automate workflow.',
        examples: ['Contract approval workflow'],
      }),
    ),
  },
  { ref: 'AutomateWorkflowReference', description: 'A reference to an Automate workflow.' },
)

export type AutomateWorkflowReference = Static<typeof AutomateWorkflowReferenceSchema>

export const AutomateWorkflowActionSchema = Type.Object(
  {
    id: Type.String({ description: 'The identifier for the Automate action.', examples: ['981'] }),
    type: Type.Literal('workflow_action', {
      description: 'The object type for this workflow action wrapper.',
      examples: ['workflow_action'],
    }),
    action_type: Type.Literal('run_workflow', {
      description: 'The type that defines the behavior of this action.',
      examples: ['run_workflow'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A human-readable description of the workflow action.',
        examples: ['Runs workflow execution for selected files'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the action was created.',
        examples: ['2026-04-01T10:00:00.000Z'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the action was last updated.',
        examples: ['2026-04-02T11:00:00.000Z'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that created the action.' }),
      ]),
    ),
    updated_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user that last updated the action.' }),
      ]),
    ),
    workflow: AutomateWorkflowReferenceSchema,
  },
  { ref: 'AutomateWorkflowAction', description: 'An Automate action that can start a workflow.' },
)

export type AutomateWorkflowAction = Static<typeof AutomateWorkflowActionSchema>

export const AutomateWorkflowsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(AutomateWorkflowActionSchema, {
          description: 'Workflow actions available for manual start.',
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
  { ref: 'AutomateWorkflows', description: 'A list of Automate workflow actions.' },
)

export type AutomateWorkflows = Static<typeof AutomateWorkflowsSchema>

export const AutomateWorkflowStartRequestSchema = Type.Object(
  {
    workflow_action_id: Type.String({
      description: 'The callable action ID used to trigger the selected workflow.',
      examples: ['981'],
    }),
    file_ids: Type.Array(Type.String({ examples: ['123'] }), {
      minItems: 1,
      description: 'The files to process with the selected workflow.',
      examples: [['123']],
    }),
  },
  {
    ref: 'AutomateWorkflowStartRequest',
    description: 'Request body to start an Automate workflow.',
  },
)

export type AutomateWorkflowStartRequest = Static<typeof AutomateWorkflowStartRequestSchema>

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

export const DocumentFailuresSchema = Type.Object(
  {
    errors: Type.Array(Type.String(), {
      description: 'A list of errors that occurred during the document job.',
      examples: [['The source file could not be processed.']],
    }),
    warnings: Type.Array(Type.String(), {
      description: 'A list of warnings that occurred during the document job.',
      examples: [['Some pages were skipped because they were blank.']],
    }),
  },
  {
    ref: 'DocumentFailures',
    description: 'Errors and warnings that occurred during a document job.',
  },
)

export type DocumentFailures = Static<typeof DocumentFailuresSchema>

export const FileReferenceSchema = Type.Object(
  {
    type: Type.Literal('file', {
      description: 'The value will always be `file`.',
      examples: ['file'],
    }),
    id: Type.String({ description: 'ID of the file.', examples: ['42037322'] }),
  },
  { ref: 'FileReference', description: 'File reference.' },
)

export type FileReference = Static<typeof FileReferenceSchema>

export const DocumentSplitPageRangeSchema = Type.Object(
  {
    start: Type.Integer({
      minimum: 1,
      description: 'The first page (inclusive) included in this slice.',
      examples: [1],
    }),
    end: Type.Integer({
      minimum: 1,
      description: 'The last page (inclusive) included in this slice.',
      examples: [10],
    }),
  },
  {
    ref: 'DocumentSplitPageRange',
    additionalProperties: false,
    description: 'An inclusive page range used to define one slice of a manual Document Split job.',
  },
)

export type DocumentSplitPageRange = Static<typeof DocumentSplitPageRangeSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DocumentSplitCreateRequestManualSchema = Type.Object(
  {
    split_type: Type.Literal('manual', {
      description: 'Discriminator. Must be `manual` for this variant.',
      examples: ['manual'],
    }),
    version: Type.Optional(
      Type.Literal('v_1', {
        description:
          'The version of the manual split input format. Omitted or `v_1` is the\nlegacy `split_definition` format. Existing clients may omit this field.',
        examples: ['v_1'],
      }),
    ),
    split_definition: Type.Array(DocumentSplitPageRangeSchema, {
      minItems: 1,
      description:
        'Page ranges that define the split. Each entry produces one output file\ncontaining the inclusive page range `[start, end]`.',
      examples: [
        [
          { start: 1, end: 5 },
          { start: 6, end: 14 },
        ],
      ],
    }),
  },
  {
    ref: 'DocumentSplitCreateRequestManual',
    description:
      'Validation rules for creating a Document Split job using caller-supplied page\nranges.',
  },
)

export type DocumentSplitCreateRequestManual = Static<typeof DocumentSplitCreateRequestManualSchema>

export const DocumentSplitPageSelectionSinglePageSchema = Type.Object(
  {
    type: Type.Literal('single_page', {
      description: 'Discriminator. Must be `single_page` for this variant.',
      examples: ['single_page'],
    }),
    page: Type.Integer({
      minimum: 1,
      description: 'A single page number to include.',
      examples: [4],
    }),
  },
  {
    ref: 'DocumentSplitPageSelectionSinglePage',
    additionalProperties: false,
    description: 'A page selection segment that includes a single page from the source\ndocument.',
  },
)

export type DocumentSplitPageSelectionSinglePage = Static<
  typeof DocumentSplitPageSelectionSinglePageSchema
>

export const DocumentSplitPageSelectionPageRangeSchema = Type.Object(
  {
    type: Type.Literal('page_range', {
      description: 'Discriminator. Must be `page_range` for this variant.',
      examples: ['page_range'],
    }),
    start: Type.Integer({
      minimum: 1,
      description: 'The first page (inclusive) included in this segment.',
      examples: [6],
    }),
    end: Type.Integer({
      minimum: 1,
      description: 'The last page (inclusive) included in this segment.',
      examples: [8],
    }),
  },
  {
    ref: 'DocumentSplitPageSelectionPageRange',
    additionalProperties: false,
    description:
      'A page selection segment that includes an inclusive page range from the\nsource document.',
  },
)

export type DocumentSplitPageSelectionPageRange = Static<
  typeof DocumentSplitPageSelectionPageRangeSchema
>

export const DocumentSplitPageSelectionSegmentSchema = Type.Union(
  [DocumentSplitPageSelectionSinglePageSchema, DocumentSplitPageSelectionPageRangeSchema],
  {
    ref: 'DocumentSplitPageSelectionSegment',
    description:
      'A single page segment within a page selection item. The `type` field\nidentifies whether the segment is a single page or an inclusive page range.',
  },
)

export type DocumentSplitPageSelectionSegment = Static<
  typeof DocumentSplitPageSelectionSegmentSchema
>

export const DocumentSplitPageSelectionItemSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'Optional name for the output file (without extension). When omitted the\nsystem generates a sequential name based on the source file name.',
        examples: ['exhibits'],
      }),
    ),
    segments: Type.Array(DocumentSplitPageSelectionSegmentSchema, {
      minItems: 1,
      description:
        'An ordered list of page segments to include in this output file. Each\nsegment specifies either a single page or a contiguous page range.',
      examples: [
        [
          { type: 'single_page', page: 4 },
          { type: 'page_range', start: 6, end: 8 },
        ],
      ],
    }),
  },
  {
    ref: 'DocumentSplitPageSelectionItem',
    description:
      'A single output file definition within a page selection request. Each item\nproduces one PDF containing the pages specified by its segments array.',
  },
)

export type DocumentSplitPageSelectionItem = Static<typeof DocumentSplitPageSelectionItemSchema>

export const DocumentSplitPageSelectionSchema = Type.Array(DocumentSplitPageSelectionItemSchema, {
  ref: 'DocumentSplitPageSelection',
  minItems: 1,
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

export type DocumentSplitPageSelection = Static<typeof DocumentSplitPageSelectionSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DocumentSplitCreateRequestPageSelectionSchema = Type.Object(
  {
    split_type: Type.Literal('page_selection', {
      description: 'Discriminator. Must be `page_selection` for this variant.',
      examples: ['page_selection'],
    }),
    version: Type.Optional(
      Type.Literal('v_2', {
        description:
          'The version of the page selection input format. Optional. When provided\nmust be `v_2`.',
        examples: ['v_2'],
      }),
    ),
    page_selection: DocumentSplitPageSelectionSchema,
  },
  {
    ref: 'DocumentSplitCreateRequestPageSelection',
    description:
      'Validation rules for creating a Document Split job using non-linear page\nselections. Each item produces one output file from the declared page\nsegments.',
  },
)

export type DocumentSplitCreateRequestPageSelection = Static<
  typeof DocumentSplitCreateRequestPageSelectionSchema
>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const DocumentSplitCreateRequestSmartSchema = Type.Object(
  {
    split_type: Type.Literal('smart', {
      description: 'Discriminator. Must be `smart` for this variant.',
      examples: ['smart'],
    }),
    prompt: Type.String({
      minLength: 1,
      description: 'A natural language prompt that guides automatic page range detection.',
      examples: ['Split this contract into one file per signed section.'],
    }),
  },
  {
    ref: 'DocumentSplitCreateRequestSmart',
    description:
      'Validation rules for creating a Document Split job using Box-generated page\nranges guided by a caller-supplied prompt.',
  },
)

export type DocumentSplitCreateRequestSmart = Static<typeof DocumentSplitCreateRequestSmartSchema>

export const DocumentSplitCreateRequestTypeSchema = Type.Union(
  [
    DocumentSplitCreateRequestManualSchema,
    DocumentSplitCreateRequestPageSelectionSchema,
    DocumentSplitCreateRequestSmartSchema,
  ],
  {
    ref: 'DocumentSplitCreateRequestType',
    description: 'Validation rules for the supported Document Split create request types.',
  },
)

export type DocumentSplitCreateRequestType = Static<typeof DocumentSplitCreateRequestTypeSchema>

export const DocumentSplitOutputSchema = Type.Object(
  {
    generated_files: Type.Optional(
      Type.Array(FileReferenceSchema, {
        description: 'References to the files that were created by the split.',
      }),
    ),
    split_definition: Type.Optional(
      Type.Union([
        Type.Array(DocumentSplitPageRangeSchema, {
          description:
            'The page ranges that Box produced for a `smart` split. Each entry\ncorresponds to one generated file with the inclusive page range\n`[start, end]`. Omitted or `null` for `manual` splits, where the\ncaller-supplied ranges are available in `split_input.split_definition`.\nOmitted for `page_selection` splits, where the caller-supplied page\nlayout is available in `split_input.page_selection`.',
          examples: [
            [
              { start: 1, end: 10 },
              { start: 11, end: 25 },
            ],
          ],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DocumentSplitOutput',
    description: 'The set of files produced by a completed Document Split job.',
  },
)

export type DocumentSplitOutput = Static<typeof DocumentSplitOutputSchema>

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

export const EnterpriseReferenceSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for this enterprise.',
      examples: ['1910967'],
    }),
    type: Type.Literal('enterprise', {
      description: 'The value will always be `enterprise`.',
      examples: ['enterprise'],
    }),
  },
  {
    ref: 'EnterpriseReference',
    description: 'A reference to an enterprise, used when\nnested within another resource.',
  },
)

export type EnterpriseReference = Static<typeof EnterpriseReferenceSchema>

export const DocumentSplitFailuresSchema = DocumentFailuresSchema

export type DocumentSplitFailures = Static<typeof DocumentSplitFailuresSchema>

export const DocumentSplitSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the Document Split job.',
      examples: ['1748426'],
    }),
    type: Type.Literal('document_split', {
      description: 'The value will always be `document_split`.',
      examples: ['document_split'],
    }),
    source_file: Type.Intersect([
      FileReferenceSchema,
      Type.Any({ description: 'The file to split.' }),
    ]),
    status: Type.Union(
      [
        Type.Literal('submitted'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('completed_with_error'),
      ],
      { description: 'The current state of the Document Split job.', examples: ['submitted'] },
    ),
    split_input: Type.Intersect([
      DocumentSplitCreateRequestTypeSchema,
      Type.Any({
        description:
          'The caller-supplied input that was used to perform the split. The\nshape mirrors the request: for a `manual` split, `split_input`\ncontains `split_type` and `split_definition`; for a `page_selection`\nsplit, `split_input` contains `split_type` and `page_selection`; for\na `smart` split, `split_input` contains `split_type` and the\ncaller-supplied `prompt`. For smart splits, the page ranges that Box\nproduced are exposed under `output.split_definition`.',
      }),
    ]),
    output: Type.Optional(
      Type.Union(
        [
          DocumentSplitOutputSchema,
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
        ],
        {
          description:
            'The result of the Document Split job. `null` until the job has produced\noutput.',
        },
      ),
    ),
    destination_folder: Type.Intersect([
      FolderReferenceSchema,
      Type.Any({ description: 'The folder that received the generated files.' }),
    ]),
    input_source: Type.Union(
      [Type.Literal('api'), Type.Literal('box'), Type.Literal('relay'), Type.Literal('salesforce')],
      {
        description: 'The system that initiated the request, used for analytics and\ntraceability.',
        examples: ['api'],
      },
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the Document Split job was created.',
        examples: ['2023-10-26T15:30:00Z'],
      }),
    ),
    created_by: Type.Optional(
      Type.Intersect([
        UserMiniSchema,
        Type.Any({ description: 'The user who created the Document Split job.' }),
      ]),
    ),
    enterprise: Type.Optional(
      Type.Intersect([
        EnterpriseReferenceSchema,
        Type.Any({ description: 'The enterprise that owns the Document Split job.' }),
      ]),
    ),
    failures: Type.Optional(
      Type.Union(
        [
          DocumentSplitFailuresSchema,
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
        ],
        {
          description:
            'Errors and warnings that occurred during the document split. `null` when\nno failures were recorded.',
        },
      ),
    ),
    external_id: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'An optional identifier supplied by the caller when the Document Split\njob was created. Returned for correlation only. It is not a Box\nresource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        examples: ['invoice-48291'],
      }),
    ),
  },
  {
    ref: 'DocumentSplit',
    description:
      'A standard representation of a Document Split job. The job represents a\nrequest to split a paginated source document into multiple files based on\neither a manual set of page ranges, a non-linear page selection, or a\nsmart prompt-driven analysis.',
  },
)

export type DocumentSplit = Static<typeof DocumentSplitSchema>

export const DocumentSplitCreateRequestSchema = Type.Object(
  {
    source_file_id: Type.String({
      description: 'The ID of the source file to split.',
      examples: ['12345'],
    }),
    destination_folder_id: Type.String({
      description: 'The ID of the folder where the resulting files will be uploaded.',
      examples: ['14047816008'],
    }),
    input_source: Type.Union(
      [Type.Literal('api'), Type.Literal('box'), Type.Literal('relay'), Type.Literal('salesforce')],
      {
        description: 'The system that initiated the request, used for analytics and\ntraceability.',
        examples: ['api'],
      },
    ),
    split_input: DocumentSplitCreateRequestTypeSchema,
    external_id: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'An optional identifier supplied by the caller for this Document Split job.\nThe value is returned on job responses for correlation only. It is not\na Box resource ID, is not required to be unique, and cannot be used to\nlook up the job.',
        examples: ['invoice-48291'],
      }),
    ),
  },
  {
    ref: 'DocumentSplitCreateRequest',
    description:
      'The request body for creating a Document Split job. The `split_input`\nproperty carries the caller-supplied input that determines how the split\nis performed.',
  },
)

export type DocumentSplitCreateRequest = Static<typeof DocumentSplitCreateRequestSchema>

export const DocumentSplitCreateResponseSchema = Type.Object(
  {
    type: Type.Literal('document_split', {
      description: 'The value will always be `document_split`.',
      examples: ['document_split'],
    }),
    id: Type.String({
      description: 'The unique identifier of the created Document Split job.',
      examples: ['1748426'],
    }),
  },
  {
    ref: 'DocumentSplitCreateResponse',
    description:
      'A reference to a newly created Document Split job. Returned when a Document\nSplit job is accepted for asynchronous processing. Clients can poll the\nfull job representation using this ID.',
  },
)

export type DocumentSplitCreateResponse = Static<typeof DocumentSplitCreateResponseSchema>

export const DocumentSplitsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Optional(
        Type.Array(DocumentSplitSchema, { description: 'A list of Document Split jobs.' }),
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
  { ref: 'DocumentSplits', description: 'A paginated list of Document Split jobs.' },
)

export type DocumentSplits = Static<typeof DocumentSplitsSchema>

export const NotesConvertRequestBodySchema = Type.Object(
  {
    content: Type.String({
      maxLength: 1048576,
      description:
        'The content to convert to a note. See the `content_format` field for supported formats.',
      examples: ['# My note\\n\\nHello from Markdown.'],
    }),
    content_format: Type.Literal('markdown', {
      description: 'Format of the content to convert.',
      examples: ['markdown'],
    }),
    parent: FolderReferenceSchema,
    name: Type.String({
      minLength: 1,
      maxLength: 247,
      description:
        'The name for the created note. The `.boxnote` extension is appended automatically.',
      examples: ['Quarterly plan'],
    }),
  },
  {
    ref: 'NotesConvertRequestBody',
    additionalProperties: false,
    description: 'Request body for converting source content into a Box Note file.',
  },
)

export type NotesConvertRequestBody = Static<typeof NotesConvertRequestBodySchema>

export const NotesConvertResponseSchema = Type.Object(
  {
    type: Type.Literal('file', {
      description: 'The Box resource type; always `file` for a Box file.',
      examples: ['file'],
    }),
    id: Type.String({
      description: 'Box file ID of the created `.boxnote` file.',
      examples: ['1234567890'],
    }),
  },
  {
    ref: 'NotesConvertResponse',
    additionalProperties: false,
    description: 'Identifies the created Box Note file.',
  },
)

export type NotesConvertResponse = Static<typeof NotesConvertResponseSchema>

export const QueryAncestorReferenceSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the ancestor entity.',
      examples: ['789'],
    }),
    type: Type.String({
      description: 'The type of the ancestor entity. Possible value: folder.',
      examples: ['folder'],
    }),
  },
  {
    ref: 'QueryAncestorReference',
    additionalProperties: false,
    description:
      'A reference to an ancestor entity used to restrict query results to that\nentity and its recursive descendants.',
  },
)

export type QueryAncestorReference = Static<typeof QueryAncestorReferenceSchema>

export const QueryInsightMetricResultSchema = Type.Object(
  {
    type: Type.String({ description: 'The metric type that was computed.', examples: ['sum'] }),
    values: Type.Record(Type.String(), Type.Number(), {
      description:
        'The computed metric result(s), keyed by the metric function (for example\n`sum`, `avg`, `min`, `max`, or `count`).',
      examples: [{ sum: 50 }],
    }),
  },
  {
    ref: 'QueryInsightMetricResult',
    additionalProperties: false,
    description:
      'The computed result for a single metric, including the metric type and its\ncomputed value(s).',
  },
)

export type QueryInsightMetricResult = Static<typeof QueryInsightMetricResultSchema>

export const QueryInsightEntrySchema = Type.Object(
  {
    key: Type.Array(Type.String({ examples: ['ContractType1'] }), {
      description:
        'The grouping key values associated with the entry. Contains one value per\n`group_by` field for `group` entries, and is empty for `overall` and\n`other` entries.',
      examples: [['ContractType1']],
    }),
    type: Type.Union([Type.Literal('group'), Type.Literal('overall'), Type.Literal('other')], {
      description:
        'The type of insight entry, indicating how the associated metrics are\naggregated.',
      examples: ['group'],
    }),
    metrics: Type.Record(Type.String(), QueryInsightMetricResultSchema, {
      description:
        'A map of metric aliases to their computed results. For `other` entries, the\ncount is reported under the `totalCountBeyondTopGroups` key.',
      examples: [
        {
          totalContractValue: { type: 'sum', values: { sum: 180000 } },
          countContractType: { type: 'count', values: { count: 245 } },
        },
      ],
    }),
  },
  {
    ref: 'QueryInsightEntry',
    additionalProperties: false,
    description:
      'A single computed insight entry, containing its grouping keys (if applicable)\nand the computed metrics.',
  },
)

export type QueryInsightEntry = Static<typeof QueryInsightEntrySchema>

export const QueryInsightsSchema = Type.Object(
  {
    insights: Type.Array(QueryInsightEntrySchema, {
      description:
        'The list of computed insight entries. Each entry corresponds to a group,\nthe overall dataset, or the aggregate of groups outside the top results.',
    }),
  },
  {
    ref: 'QueryInsights',
    additionalProperties: false,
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
  },
)

export type QueryInsights = Static<typeof QueryInsightsSchema>

export const QueryInsightsGroupBySchema = Type.Object(
  {
    field: Type.String({
      description:
        'The fully qualified field name to group by. Supports metadata and item\nproperties.',
      examples: ['enterprise_12345678:sales:contractType'],
    }),
    bucket_limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description: 'The maximum number of buckets to return for the grouping. Defaults to `5`.',
        examples: [3],
        default: 5,
      }),
    ),
  },
  {
    ref: 'QueryInsightsGroupBy',
    additionalProperties: false,
    description:
      'Defines a single grouping criterion for an insights request. Currently only a\nsingle grouping field is supported.',
  },
)

export type QueryInsightsGroupBy = Static<typeof QueryInsightsGroupBySchema>

export const QueryInsightsMetricDefinitionSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('sum'),
        Type.Literal('avg'),
        Type.Literal('min'),
        Type.Literal('max'),
        Type.Literal('count'),
      ],
      { description: 'The aggregation function to apply.', examples: ['sum'] },
    ),
    field: Type.String({
      description: 'The fully qualified field name on which the metric is computed.',
      examples: ['enterprise_12345678:sales:contractValue'],
    }),
  },
  {
    ref: 'QueryInsightsMetricDefinition',
    additionalProperties: false,
    description:
      'Defines a single metric to compute, including the aggregation function and the\nfield it is applied to.',
  },
)

export type QueryInsightsMetricDefinition = Static<typeof QueryInsightsMetricDefinitionSchema>

export const QueryInsightsRequestBodySchema = Type.Object(
  {
    query: Type.Object(
      {
        predicate: Type.String({
          description:
            'A logical expression used to filter the dataset prior to metric\ncomputation, similar to an SQL `WHERE` clause. May include\nnamed parameters referenced as `:placeholder`.',
          examples: [
            'EXISTS(:templateArg) AND box:item:created_at >= :dateArg1 AND box:item:created_at < :dateArg2',
          ],
        }),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            examples: [
              {
                templateArg: 'enterprise_12345678:sales',
                dateArg1: '2025-06-01T00:00:00-07:00',
                dateArg2: '2025-07-01T00:00:00-07:00',
              },
            ],
          }),
        ),
        ancestors: Type.Optional(
          Type.Array(QueryAncestorReferenceSchema, {
            description:
              'Restricts results to items contained within any of the specified\nancestors. The user must have access to every listed ancestor. When\nomitted, insights are computed across all accessible items.',
          }),
        ),
        group_by: Type.Optional(
          Type.Array(QueryInsightsGroupBySchema, {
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
    metrics: Type.Record(Type.String(), QueryInsightsMetricDefinitionSchema, {
      maxProperties: 10,
      description:
        'A map of user-defined metric aliases to their definitions. A maximum of 10\nmetrics may be defined. Each alias must be a unique, non-empty string of up\nto 256 characters, containing only letters, digits, `_`, `-`, or `.`, and\nmust not start with a digit, `_`, `-`, or `.`. May be empty to request\nonly a total count.',
      examples: [
        {
          totalContractValue: { type: 'sum', field: 'enterprise_12345678:sales:contractValue' },
          countContractType: { type: 'count', field: 'enterprise_12345678:sales:contractType' },
        },
      ],
    }),
  },
  {
    ref: 'QueryInsightsRequestBody',
    additionalProperties: false,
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
  },
)

export type QueryInsightsRequestBody = Static<typeof QueryInsightsRequestBodySchema>

export const QueryOrderBySchema = Type.Object(
  {
    field_key: Type.String({
      description: 'The fully qualified field key to sort by.',
      examples: ['enterprise_12345678:book:purchasePrice'],
    }),
    direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
      description: 'The direction in which results are ordered.',
      examples: ['asc'],
    }),
  },
  {
    ref: 'QueryOrderBy',
    additionalProperties: false,
    description:
      'A single sorting criterion applied to the query result set. Multiple criteria\nare applied sequentially in the order specified.',
  },
)

export type QueryOrderBy = Static<typeof QueryOrderBySchema>

export const QueryRequestBodySchema = Type.Object(
  {
    query: Type.Object(
      {
        predicate: Type.String({
          description:
            'A logical expression used to filter the dataset, similar to an SQL\n`WHERE` clause. May include named parameters referenced as\n`:placeholder`.',
          examples: ['enterprise_12345678:book:purchasePrice >= :price AND box:item:name = :name'],
        }),
        params: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description:
              'A map of placeholder names (without the `:` prefix) to their values.\nRequired only when the predicate contains parameter placeholders. The\ntype of each value must match the type of the field it is compared to.',
            examples: [{ price: 100, name: 'The Hobbit' }],
          }),
        ),
        ancestors: Type.Optional(
          Type.Array(QueryAncestorReferenceSchema, {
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
    order_by: Type.Optional(
      Type.Array(QueryOrderBySchema, {
        description:
          'The sorting criteria for the result set. Entries are applied sequentially\nto define multi-level sorting.',
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'The maximum number of results to return. Defaults to `50` when not\nprovided.',
        examples: [1],
        default: 50,
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String({ examples: ['box:item:name'] }), {
        description:
          'Controls which additional fields are included in each result entry. Each\nvalue must be one of: a fully qualified item field key (for example\n`box:item:name`), a metadata template key to hydrate the full template (for\nexample `enterprise_12345678:project`), or a specific metadata template\nfield key to hydrate a single field from the template (for example\n`enterprise_12345678:project:name`). When omitted, entries include only the\nitem type and identifier.',
        examples: [['box:item:name', 'enterprise_12345678:book']],
      }),
    ),
    marker: Type.Optional(
      Type.String({
        description:
          'An opaque token returned from a previous response, used to continue\nretrieval. When provided, all other request parameters must exactly match\nthose of the original request.',
        examples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='],
      }),
    ),
  },
  {
    ref: 'QueryRequestBody',
    additionalProperties: false,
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
  },
)

export type QueryRequestBody = Static<typeof QueryRequestBodySchema>

export const QueryResultEntrySchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the matching item.',
      examples: ['12345'],
    }),
    type: Type.String({ description: 'The type of the matching item.', examples: ['file'] }),
  },
  {
    ref: 'QueryResultEntry',
    additionalProperties: Type.Any(),
    description:
      'A single item matching the query. Always includes the item `type` and `id`.\nIf a `fields` parameter was specified in the request, then additional item\nand/or metadata fields will be provided.',
  },
)

export type QueryResultEntry = Static<typeof QueryResultEntrySchema>

export const QueryResultsSchema = Type.Object(
  {
    entries: Type.Array(QueryResultEntrySchema, {
      description: 'The list of items matching the query predicate.',
    }),
    next_marker: Type.Union([
      Type.String({
        description:
          'The marker for the start of the next page of results. When `null`, there\nare no further results available.',
        examples: ['xppy0jjG1kBRSc7NBBSgQmBz1Gk6VaQdg5Vyb+Ob0iA='],
      }),
      Type.Null(),
    ]),
    limit: Type.Integer({
      description:
        'The limit that was used for this request. This will be the same as the limit query \nparameter unless that value exceeded the maximum value allowed.',
      examples: [50],
    }),
  },
  {
    ref: 'QueryResults',
    additionalProperties: false,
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
  },
)

export type QueryResults = Static<typeof QueryResultsSchema>

export const ShuttleAgentCredentialsSchema = Type.Object(
  {
    registration_token: Type.String({
      description:
        'The installation token to paste into the Windows agent installer to\nregister the agent.',
      examples: ['eyJhbGciOi...'],
    }),
    expires_at: Type.String({
      format: 'date-time',
      description: 'When the registration token expires and can no longer be used.',
      examples: ['2026-03-16T12:00:00Z'],
    }),
  },
  {
    ref: 'ShuttleAgentCredentials',
    description:
      'The installation credentials issued for a Windows shuttle system. The\nregistration token is pasted into the Windows agent installer to register\nthe agent with its system.',
  },
)

export type ShuttleAgentCredentials = Static<typeof ShuttleAgentCredentialsSchema>

export const ShuttleSubjectRoleSchema = Type.Union(
  [
    Type.Literal('owner'),
    Type.Literal('creator'),
    Type.Literal('updater'),
    Type.Literal('namespace_account'),
    Type.Literal('sharee'),
    Type.Literal('account_holder'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'ShuttleSubjectRole',
    description: 'A role a source subject holds on the source system.',
    examples: ['owner'],
  },
)

export type ShuttleSubjectRole = Static<typeof ShuttleSubjectRoleSchema>

export const ShuttleSubjectSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('group')], {
      description: 'Whether this subject is a user or a group.',
      examples: ['user'],
    }),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The platform-native identifier of the subject. `null` when the system\ndoes not provide one.',
          examples: ['sp-user-001'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The email address of the subject. `null` when unknown.',
          examples: ['user@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The display name of the subject. `null` when unknown.',
          examples: ['Jane Doe'],
        }),
        Type.Null(),
      ]),
    ),
    roles: Type.Optional(
      Type.Union([
        Type.Array(ShuttleSubjectRoleSchema, {
          description: 'Roles this subject holds on the source. `null` when no roles are known.',
          examples: [['owner']],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttleSubject',
    description: 'A subject discovered on the source migration system, such as a user or\ngroup.',
  },
)

export type ShuttleSubject = Static<typeof ShuttleSubjectSchema>

export const ShuttleTargetSubjectSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('group')], {
      description: 'Whether the Box target is a user or a group.',
      examples: ['user'],
    }),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Box user or group ID. `null` when the mapping was not created\nthrough this API and is identified by email (user) or name (group)\ninstead. Skip is represented by `target: null`, not a missing `id`.\nCreate and update always send `id`.',
          examples: ['12345678'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The email address of the target. `null` when unknown.',
          examples: ['user@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The display name of the target. `null` when unknown.',
          examples: ['Jane Doe'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttleTargetSubject',
    description: 'A Box user or group that a source subject is mapped to.',
  },
)

export type ShuttleTargetSubject = Static<typeof ShuttleTargetSubjectSchema>

export const ShuttleDiscoveredSubjectSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the discovered subject.',
      examples: ['6a315c0754833bfc5df067bf'],
    }),
    type: Type.Literal('shuttle_discovered_subject', {
      description: 'The value will always be `shuttle_discovered_subject`.',
      examples: ['shuttle_discovered_subject'],
    }),
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this subject belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    revision: Type.Integer({
      description: 'The scan revision this discovered subject belongs to.',
      examples: [3],
    }),
    source: Type.Intersect([
      ShuttleSubjectSchema,
      Type.Any({ description: 'The source subject as discovered.' }),
    ]),
    suggested_target: Type.Optional(
      Type.Union(
        [
          ShuttleTargetSubjectSchema,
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
        ],
        {
          description:
            'A suggested Box target inferred during the scan. `null` when no\nsuggestion was made.',
          examples: [{ type: 'user', id: '12345678', email: 'user@example.com', name: 'Jane Doe' }],
        },
      ),
    ),
  },
  {
    ref: 'ShuttleDiscoveredSubject',
    description:
      'A subject discovered on the source system during a scan, with an optional\nsuggested Box target.',
  },
)

export type ShuttleDiscoveredSubject = Static<typeof ShuttleDiscoveredSubjectSchema>

export const ShuttleDiscoveredSubjectsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleDiscoveredSubjectSchema, {
        description: 'A list of discovered subjects.',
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
  ],
  {
    ref: 'ShuttleDiscoveredSubjects',
    description: 'A paginated list of subjects discovered on the source system.',
  },
)

export type ShuttleDiscoveredSubjects = Static<typeof ShuttleDiscoveredSubjectsSchema>

export const ShuttleJobPermissionConflictStrategySchema = Type.Union(
  [
    Type.Literal('preserve_structure_restrict_sharing'),
    Type.Literal('preserve_structure_expand_sharing'),
    Type.Literal('preserve_sharing_modify_structure'),
    Type.Literal('warn_permissions_conflicts'),
  ],
  {
    ref: 'ShuttleJobPermissionConflictStrategy',
    description: 'The strategy used to resolve permission conflicts.',
    examples: ['preserve_structure_restrict_sharing'],
  },
)

export type ShuttleJobPermissionConflictStrategy = Static<
  typeof ShuttleJobPermissionConflictStrategySchema
>

export const ShuttleJobSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the shuttle job.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    type: Type.Literal('shuttle_job', {
      description: 'The value will always be `shuttle_job`.',
      examples: ['shuttle_job'],
    }),
    name: Type.String({
      description: 'The human-readable name of the shuttle job.',
      examples: ['Q4 SharePoint to Box'],
    }),
    comment: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional free-form comment describing the shuttle job.',
          examples: ['Migrating the finance department archives.'],
        }),
        Type.Null(),
      ]),
    ),
    job_type: Type.Union([Type.Literal('transfer'), Type.Literal('analysis')], {
      description: 'The type of work the shuttle job performs.',
      examples: ['transfer'],
    }),
    state: Type.String({
      description:
        'The current state of the shuttle job. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`created`, `started`, `stopped`, `completed`, `failed`, `invalid`, and\n`unknown`. Clients should treat any value they do not recognize as\n`unknown`.',
      examples: ['created'],
    }),
    mapping_state: Type.String({
      description:
        'The current mapping-preparation state of the job. This is an open string\nwhose set of values is expected to grow; the currently documented values\ninclude `awaiting_path_mapping`, `importing_paths`,\n`paths_import_rejected`, `paths_invalid`, `paths_ready`,\n`scanning_source`, `source_scan_failed`, `source_scan_out_of_date`,\n`awaiting_subject_mapping`, `importing_subjects`,\n`subjects_import_rejected`, `mapping_complete`, `building_map`,\n`map_build_failed`, `map_out_of_date`, and `ready`.\n`paths_import_rejected` means the last path-mapping spreadsheet was\nrejected or failed and the path mappings have not been changed since;\nit clears on the next import or the next manual path-mapping change.\n`subjects_import_rejected` means the last subject-mapping spreadsheet\nwas rejected or failed and the subject mappings have not been changed\nsince; it clears on the next import or the next manual subject-mapping\nchange.',
      examples: ['awaiting_path_mapping'],
    }),
    source_system: Type.Object(
      {
        type: Type.Literal('shuttle_system', {
          description: 'The value will always be `shuttle_system`.',
          examples: ['shuttle_system'],
        }),
        id: Type.String({
          description: 'The unique identifier for the source system.',
          examples: ['6a3ba68e810d9156194530a1'],
        }),
        name: Type.String({
          description: 'The human-readable name of the source system.',
          examples: ['SharePoint'],
        }),
      },
      { description: 'The source system the shuttle job migrates content from.' },
    ),
    account_mapping: Type.Optional(
      Type.Object(
        {
          is_enabled: Type.Boolean({
            description: 'Whether account mapping is enabled for the shuttle job.',
            examples: [true],
          }),
          permission_conflict_strategy: Type.Optional(
            Type.Union(
              [
                ShuttleJobPermissionConflictStrategySchema,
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
              ],
              {
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
                examples: ['preserve_structure_restrict_sharing'],
              },
            ),
          ),
          are_external_shares_mapped: Type.Optional(
            Type.Boolean({
              description: 'Whether external shares are mapped during the migration.',
              examples: [false],
            }),
          ),
          are_permissions_mapped: Type.Optional(
            Type.Boolean({
              description: 'Whether permissions are mapped during the migration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        },
      ),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.String({
          description: 'A single tag associated with the shuttle job.',
          examples: ['q4'],
        }),
        {
          description: 'A list of free-form tags associated with the shuttle job.',
          examples: [['q4', 'hr']],
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          bandwidth_limit_bytes_per_sec: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
                examples: [10485760],
              }),
              Type.Null(),
            ]),
          ),
          are_deletions_mirrored: Type.Optional(
            Type.Boolean({
              description: 'Whether deletions in the source system are mirrored in Box.',
              examples: [false],
            }),
          ),
          are_file_versions_synced: Type.Optional(
            Type.Boolean({
              description: 'Whether prior file versions are synced during the migration.',
              examples: [true],
            }),
          ),
          max_file_versions: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The maximum number of file versions to sync. `null` when unlimited.',
                examples: [10],
              }),
              Type.Null(),
            ]),
          ),
          is_overwrite_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether existing files in Box are overwritten.',
              examples: [false],
            }),
          ),
          are_completed_mappings_skipped_on_rerun: Type.Optional(
            Type.Boolean({
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
              examples: [true],
            }),
          ),
          is_content_scanning_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
              examples: [false],
            }),
          ),
          include_shared_source_folders: Type.Optional(
            Type.Boolean({
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
              examples: [true],
            }),
          ),
          include_shared_destination_folders: Type.Optional(
            Type.Boolean({
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
              examples: [false],
            }),
          ),
        },
        { description: 'The tunable settings that control how the shuttle job runs.' },
      ),
    ),
  },
  {
    ref: 'ShuttleJob',
    description:
      'A standard representation of a shuttle job. A shuttle job describes a\nmigration of content from a source system into Box, including its current\nstate, mapping-preparation state, and mapping configuration.',
  },
)

export type ShuttleJob = Static<typeof ShuttleJobSchema>

export const ShuttleJobCreateRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      description: 'The human-readable name of the shuttle job.',
      examples: ['Q4 SharePoint to Box'],
    }),
    job_type: Type.Union([Type.Literal('transfer'), Type.Literal('analysis')], {
      description: 'The type of work the shuttle job performs.',
      examples: ['transfer'],
    }),
    source_system_id: Type.String({
      description: 'The unique identifier of the source system to migrate from.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    comment: Type.Optional(
      Type.String({
        description: 'An optional free-form comment describing the shuttle job.',
        examples: ['Migrating the finance department archives.'],
      }),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.String({
          description: 'A single tag associated with the shuttle job.',
          examples: ['q4'],
        }),
        {
          description: 'A list of free-form tags associated with the shuttle job.',
          examples: [['q4', 'hr']],
        },
      ),
    ),
    account_mapping: Type.Optional(
      Type.Object(
        {
          is_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether account mapping is enabled for the shuttle job. Defaults to\n`false` when `account_mapping` is omitted on create.',
              examples: [true],
            }),
          ),
          permission_conflict_strategy: Type.Optional(
            Type.Union(
              [
                ShuttleJobPermissionConflictStrategySchema,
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
              ],
              {
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
                examples: ['preserve_structure_restrict_sharing'],
              },
            ),
          ),
          are_external_shares_mapped: Type.Optional(
            Type.Boolean({
              description: 'Whether external shares are mapped during the migration.',
              examples: [false],
            }),
          ),
          are_permissions_mapped: Type.Optional(
            Type.Boolean({
              description: 'Whether permissions are mapped during the migration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box. When this object is omitted,\nthe job is created with `is_enabled` set to `false`.',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          bandwidth_limit_bytes_per_sec: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
                examples: [10485760],
              }),
              Type.Null(),
            ]),
          ),
          are_deletions_mirrored: Type.Optional(
            Type.Boolean({
              description: 'Whether deletions in the source system are mirrored in Box.',
              examples: [false],
            }),
          ),
          are_file_versions_synced: Type.Optional(
            Type.Boolean({
              description: 'Whether prior file versions are synced during the migration.',
              examples: [true],
            }),
          ),
          max_file_versions: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The maximum number of file versions to sync. `null` when unlimited.',
                examples: [10],
              }),
              Type.Null(),
            ]),
          ),
          is_overwrite_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether existing files in Box are overwritten.',
              examples: [false],
            }),
          ),
          are_completed_mappings_skipped_on_rerun: Type.Optional(
            Type.Boolean({
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
              examples: [true],
            }),
          ),
          is_content_scanning_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
              examples: [false],
            }),
          ),
          include_shared_source_folders: Type.Optional(
            Type.Boolean({
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
              examples: [true],
            }),
          ),
          include_shared_destination_folders: Type.Optional(
            Type.Boolean({
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
              examples: [false],
            }),
          ),
        },
        { description: 'The tunable settings that control how the shuttle job runs.' },
      ),
    ),
  },
  {
    ref: 'ShuttleJobCreateRequest',
    description: 'The request body used to create a new shuttle job.',
  },
)

export type ShuttleJobCreateRequest = Static<typeof ShuttleJobCreateRequestSchema>

export const ShuttleJobsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleJobSchema, { description: 'A list of shuttle jobs.' }),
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
  ],
  { ref: 'ShuttleJobs', description: 'A paginated list of shuttle jobs.' },
)

export type ShuttleJobs = Static<typeof ShuttleJobsSchema>

export const ShuttleJobScheduleTriggerByTimeSchema = Type.Object(
  {
    type: Type.Literal('by_time', {
      description: 'The value will always be `by_time`.',
      examples: ['by_time'],
    }),
    start_at: Type.String({
      pattern: '^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}$',
      description:
        'The local wall-clock time when the schedule should first start a\nrun, without an offset or `Z` suffix. Combined with `time_zone` to\ndetermine the instant, including DST.',
      examples: ['2026-03-16T09:00:00'],
    }),
    time_zone: Type.String({
      description:
        'The IANA time zone that gives `start_at` its calendar meaning (for\nexample `America/Los_Angeles`). Recurrence and DST transitions are\nevaluated in this zone.',
      examples: ['America/Los_Angeles'],
    }),
    repeat: Type.Union(
      [
        Type.Literal('none'),
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('weekdays'),
        Type.Literal('weekends'),
      ],
      { description: 'How often the schedule repeats after `start_at`.', examples: ['daily'] },
    ),
  },
  {
    ref: 'ShuttleJobScheduleTriggerByTime',
    description:
      'A time-based trigger that starts the schedule at a wall-clock time and\noptionally repeats.',
  },
)

export type ShuttleJobScheduleTriggerByTime = Static<typeof ShuttleJobScheduleTriggerByTimeSchema>

export const ShuttleJobScheduleTriggerByJobSchema = Type.Object(
  {
    type: Type.Literal('by_job', {
      description: 'The value will always be `by_job`.',
      examples: ['by_job'],
    }),
    triggered_by_job_id: Type.String({
      description: 'The unique identifier of the shuttle job whose run starts this\nschedule.',
      examples: ['8d2ca68e810d9156194530c3'],
    }),
    last_run_condition: Type.Union(
      [Type.Literal('always'), Type.Literal('on_success'), Type.Literal('on_finish')],
      {
        description:
          'When this schedule should start a run relative to the last run of\nthe triggering job.',
        examples: ['on_success'],
      },
    ),
  },
  {
    ref: 'ShuttleJobScheduleTriggerByJob',
    description:
      "A job-based trigger that starts this schedule after another shuttle\njob's run meets a condition.",
  },
)

export type ShuttleJobScheduleTriggerByJob = Static<typeof ShuttleJobScheduleTriggerByJobSchema>

export const ShuttleJobScheduleTriggerSchema = Type.Union(
  [ShuttleJobScheduleTriggerByTimeSchema, ShuttleJobScheduleTriggerByJobSchema],
  {
    ref: 'ShuttleJobScheduleTrigger',
    description:
      'When a shuttle job schedule should start a run. Exactly one trigger\nvariant is present, discriminated by `type`.',
  },
)

export type ShuttleJobScheduleTrigger = Static<typeof ShuttleJobScheduleTriggerSchema>

export const ShuttleJobScheduleSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the shuttle job schedule.',
      examples: ['7c1ba68e810d9156194530b2'],
    }),
    type: Type.Literal('shuttle_job_schedule', {
      description: 'The value will always be `shuttle_job_schedule`.',
      examples: ['shuttle_job_schedule'],
    }),
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this schedule belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    state: Type.Union([Type.Literal('enabled'), Type.Literal('paused')], {
      description: 'Whether the schedule is active.',
      examples: ['enabled'],
    }),
    run_mode: Type.Union(
      [Type.Literal('transfer'), Type.Literal('simulation'), Type.Literal('analysis')],
      {
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        examples: ['transfer'],
      },
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional human-readable description of the schedule.',
          examples: ['Nightly finance share replay.'],
        }),
        Type.Null(),
      ]),
    ),
    last_attempt_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the schedule last attempted to start a run. `null` when the\nschedule has never started a run.',
          examples: ['2026-03-16T09:00:12Z'],
        }),
        Type.Null(),
      ]),
    ),
    trigger: ShuttleJobScheduleTriggerSchema,
  },
  {
    ref: 'ShuttleJobSchedule',
    description:
      "A schedule that starts runs of a shuttle job. A schedule is either\ntime-based or triggered by another job's run. Schedules cannot start a\nrun in `scan` mode.",
  },
)

export type ShuttleJobSchedule = Static<typeof ShuttleJobScheduleSchema>

export const ShuttleJobScheduleCreateRequestSchema = Type.Object(
  {
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this schedule belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    run_mode: Type.Union(
      [Type.Literal('transfer'), Type.Literal('simulation'), Type.Literal('analysis')],
      {
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        examples: ['transfer'],
      },
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('paused')], {
        description: 'Whether the schedule is active. When omitted, defaults to `enabled`.',
        examples: ['enabled'],
        default: 'enabled',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional human-readable description of the schedule.',
          examples: ['Nightly finance share replay.'],
        }),
        Type.Null(),
      ]),
    ),
    trigger: ShuttleJobScheduleTriggerSchema,
  },
  {
    ref: 'ShuttleJobScheduleCreateRequest',
    description: 'The request body used to create a shuttle job schedule.',
  },
)

export type ShuttleJobScheduleCreateRequest = Static<typeof ShuttleJobScheduleCreateRequestSchema>

export const ShuttleJobSchedulesSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleJobScheduleSchema, {
        description: 'A list of shuttle job schedules.',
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
  ],
  { ref: 'ShuttleJobSchedules', description: 'A paginated list of shuttle job schedules.' },
)

export type ShuttleJobSchedules = Static<typeof ShuttleJobSchedulesSchema>

export const ShuttleJobScheduleUpdateRequestSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('paused')], {
        description: 'Whether the schedule is active.',
        examples: ['paused'],
      }),
    ),
    run_mode: Type.Optional(
      Type.Union([Type.Literal('transfer'), Type.Literal('simulation'), Type.Literal('analysis')], {
        description:
          'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
        examples: ['simulation'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional human-readable description of the schedule.',
          examples: ['Nightly finance share replay.'],
        }),
        Type.Null(),
      ]),
    ),
    trigger: Type.Optional(ShuttleJobScheduleTriggerSchema),
  },
  {
    ref: 'ShuttleJobScheduleUpdateRequest',
    minProperties: 1,
    description:
      'The request body used to update an existing shuttle job schedule. Only\nthe fields supplied in the request body are changed.',
  },
)

export type ShuttleJobScheduleUpdateRequest = Static<typeof ShuttleJobScheduleUpdateRequestSchema>

export const ShuttleJobStartRequestSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('transfer'),
          Type.Literal('simulation'),
          Type.Literal('scan'),
          Type.Literal('analysis'),
        ],
        {
          description: 'The run mode. Defaults to simulation when omitted.',
          examples: ['simulation'],
        },
      ),
    ),
  },
  { ref: 'ShuttleJobStartRequest', description: 'The request body used to start a shuttle job.' },
)

export type ShuttleJobStartRequest = Static<typeof ShuttleJobStartRequestSchema>

export const ShuttleJobUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The human-readable name of the shuttle job.',
        examples: ['Q4 SharePoint to Box'],
      }),
    ),
    comment: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional free-form comment describing the shuttle job.',
          examples: ['Migrating the finance department archives.'],
        }),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Array(
        Type.String({
          description: 'A single tag associated with the shuttle job.',
          examples: ['q4'],
        }),
        {
          description: 'A list of free-form tags associated with the shuttle job.',
          examples: [['q4', 'hr']],
        },
      ),
    ),
    account_mapping: Type.Optional(
      Type.Object(
        {
          is_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether account mapping is enabled for the shuttle job.',
              examples: [true],
            }),
          ),
          permission_conflict_strategy: Type.Optional(
            Type.Union(
              [
                ShuttleJobPermissionConflictStrategySchema,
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
              ],
              {
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
                examples: ['preserve_structure_restrict_sharing'],
              },
            ),
          ),
          are_external_shares_mapped: Type.Optional(
            Type.Boolean({
              description: 'Whether external shares are mapped during the migration.',
              examples: [false],
            }),
          ),
          are_permissions_mapped: Type.Optional(
            Type.Boolean({
              description: 'Whether permissions are mapped during the migration.',
              examples: [true],
            }),
          ),
        },
        {
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          bandwidth_limit_bytes_per_sec: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
                examples: [10485760],
              }),
              Type.Null(),
            ]),
          ),
          are_deletions_mirrored: Type.Optional(
            Type.Boolean({
              description: 'Whether deletions in the source system are mirrored in Box.',
              examples: [false],
            }),
          ),
          are_file_versions_synced: Type.Optional(
            Type.Boolean({
              description: 'Whether prior file versions are synced during the migration.',
              examples: [true],
            }),
          ),
          max_file_versions: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'The maximum number of file versions to sync. `null` when unlimited.',
                examples: [10],
              }),
              Type.Null(),
            ]),
          ),
          is_overwrite_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether existing files in Box are overwritten.',
              examples: [false],
            }),
          ),
          are_completed_mappings_skipped_on_rerun: Type.Optional(
            Type.Boolean({
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
              examples: [true],
            }),
          ),
          is_content_scanning_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
              examples: [false],
            }),
          ),
          include_shared_source_folders: Type.Optional(
            Type.Boolean({
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
              examples: [true],
            }),
          ),
          include_shared_destination_folders: Type.Optional(
            Type.Boolean({
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
              examples: [false],
            }),
          ),
        },
        { description: 'The tunable settings that control how the shuttle job runs.' },
      ),
    ),
  },
  {
    ref: 'ShuttleJobUpdateRequest',
    minProperties: 1,
    description:
      'The request body used to update an existing shuttle job. Only the fields\nsupplied in the request body are changed.',
  },
)

export type ShuttleJobUpdateRequest = Static<typeof ShuttleJobUpdateRequestSchema>

export const ShuttleMappingErrorSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the mapping error.',
      examples: ['6a3ba7c02ea17bc9461eeacf'],
    }),
    type: Type.Literal('shuttle_mapping_error', {
      description: 'The value will always be `shuttle_mapping_error`.',
      examples: ['shuttle_mapping_error'],
    }),
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this error belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    revision: Type.Integer({
      minimum: 0,
      description: 'The mapping revision this error belongs to.',
      examples: [3],
    }),
    category: Type.String({
      description:
        'The category of mapping work that produced the error. This is an open\nstring whose set of values can grow.',
      examples: ['path'],
    }),
    path: Type.String({
      description: 'The path or subject that the mapping error refers to.',
      examples: ['/Shared Documents/Projects'],
    }),
    messages: Type.Array(Type.String({ examples: ['The source path could not be resolved.'] }), {
      minItems: 1,
      description: 'Human-readable messages describing the mapping error.',
      examples: [['The source path could not be resolved.']],
    }),
  },
  {
    ref: 'ShuttleMappingError',
    description:
      'A problem encountered while preparing path, subject, or permission\nmappings for a shuttle job.',
  },
)

export type ShuttleMappingError = Static<typeof ShuttleMappingErrorSchema>

export const ShuttleMappingErrorsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleMappingErrorSchema, {
        description: 'A list of shuttle mapping errors.',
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
  ],
  { ref: 'ShuttleMappingErrors', description: 'A paginated list of shuttle mapping errors.' },
)

export type ShuttleMappingErrors = Static<typeof ShuttleMappingErrorsSchema>

export const ShuttlePathEntryAccountScopeSchema = Type.Object(
  {
    type: Type.Literal('account', {
      description: 'The value will always be `account`.',
      examples: ['account'],
    }),
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The platform-native identifier of the account that owns this entry.\n`null` when the system does not provide one. This is not the path\nentry `id`. Maps to `account.id` on an account-scoped path mapping\nlocation.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The email of the account that owns this entry. This is a\nsystem-native identifier and is not always an RFC 5322 address.\n`null` when unknown. Maps to `account.email` on an account-scoped\npath mapping location.',
          examples: ['user@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The display name of the account that owns this entry. `null` when\nunknown. Maps to `account.name` on an account-scoped path mapping\nlocation.',
          examples: ['Jane Doe'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttlePathEntryAccountScope',
    description:
      'The mapping scope of a path entry that lives under a user or service\naccount. `type` is the discriminator. The remaining fields are the\naccount itself, flattened onto this object — they are not a nested\n`account` wrapper. `id` here is the account identifier, not the path\nentry `id`. Copy these fields onto `account` when creating an\naccount-scoped path mapping.',
  },
)

export type ShuttlePathEntryAccountScope = Static<typeof ShuttlePathEntryAccountScopeSchema>

export const ShuttlePathEntrySharedSpaceScopeSchema = Type.Object(
  {
    type: Type.Literal('shared_space', {
      description: 'The value will always be `shared_space`.',
      examples: ['shared_space'],
    }),
    space: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The display name of the shared container this entry belongs to.\n`null` when the system has a single implicit container. Maps to\n`space` on a shared-space path mapping location.',
          examples: ['HR Team Site'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttlePathEntrySharedSpaceScope',
    description:
      'The mapping scope of a path entry that lives under a shared container\nsuch as a site, team drive, bucket, or file share. `type` is the\ndiscriminator. Copy `space` onto a shared-space path mapping location\nwhen creating a mapping from this row.',
  },
)

export type ShuttlePathEntrySharedSpaceScope = Static<typeof ShuttlePathEntrySharedSpaceScopeSchema>

export const ShuttlePathEntryScopeSchema = Type.Union(
  [ShuttlePathEntryAccountScopeSchema, ShuttlePathEntrySharedSpaceScopeSchema],
  {
    ref: 'ShuttlePathEntryScope',
    description:
      'Which mapping namespace this path entry belongs to. Discriminated by\n`type`: `account` flattens the owning account onto the object;\n`shared_space` carries the shared container name. File versus folder\nis not part of scope. Use `is_directory` on the path entry.',
  },
)

export type ShuttlePathEntryScope = Static<typeof ShuttlePathEntryScopeSchema>

export const ShuttlePathEntrySchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier of this browse row. This is not the account\nidentifier; when `scope.type` is `account`, the account identifier is\n`scope.id`.',
      examples: ['6a3ba7c02ea17bc9461eeacf'],
    }),
    type: Type.Literal('shuttle_path_entry', {
      description: 'The value will always be `shuttle_path_entry`.',
      examples: ['shuttle_path_entry'],
    }),
    name: Type.String({
      description: 'The display name of the path entry.',
      examples: ['Projects'],
    }),
    path: Type.String({
      description: 'The human-readable path of the entry.',
      examples: ['/Shared Documents/Projects'],
    }),
    path_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The system-native identifier of the path. `null` when the selected\nsystem does not provide one. Maps to `path_id` on a path mapping\nlocation.',
          examples: ['01ABCDEF23456789'],
        }),
        Type.Null(),
      ]),
    ),
    parent_path: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The human-readable path of the parent entry, or `null` for a root\nentry.',
          examples: ['/Shared Documents'],
        }),
        Type.Null(),
      ]),
    ),
    scope: Type.Intersect(
      [
        ShuttlePathEntryScopeSchema,
        Type.Any({
          description:
            'The mapping namespace of this entry. Exactly one variant is\npresent, discriminated by `type`. An `account` scope is the\nowning account flattened onto the object. A `shared_space`\nscope carries the container name. Whether the entry is a file\nor a folder is indicated by `is_directory`, not by `scope`.',
        }),
      ],
      { examples: [{ type: 'shared_space', space: 'HR Team Site' }] },
    ),
    is_directory: Type.Boolean({
      description:
        'Whether the entry is a directory (`true`) or a single file\n(`false`). Maps to `is_directory` on a path mapping location.',
      examples: [true],
    }),
    can_map: Type.Boolean({
      description: 'Whether the entry can be selected in a path mapping.',
      examples: [true],
    }),
  },
  {
    ref: 'ShuttlePathEntry',
    description:
      'A browsable entry on the source or target system used to build shuttle\npath mappings. Shared fields describe the node. `scope` is a\ndiscriminated object that identifies the mapping namespace so a path\nmapping can be created from this row without extra browse state.',
  },
)

export type ShuttlePathEntry = Static<typeof ShuttlePathEntrySchema>

export const ShuttlePathEntriesSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttlePathEntrySchema, {
        description: 'A list of shuttle path entries.',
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
  ],
  { ref: 'ShuttlePathEntries', description: 'A paginated list of shuttle path entries.' },
)

export type ShuttlePathEntries = Static<typeof ShuttlePathEntriesSchema>

export const ShuttlePathMappingAccountSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The platform-native identifier of the account. `null` when the system\ndoes not provide one.',
          examples: ['123456'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The email address of the account. `null` when unknown.',
          examples: ['admin@company.box.com'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The display name of the account. `null` when unknown.',
          examples: ['Box Admin'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttlePathMappingAccount',
    description: 'The account that owns an account-scoped path mapping location.',
  },
)

export type ShuttlePathMappingAccount = Static<typeof ShuttlePathMappingAccountSchema>

export const ShuttlePathMappingAccountLocationSchema = Type.Object(
  {
    type: Type.Literal('account', {
      description: 'The value will always be `account`.',
      examples: ['account'],
    }),
    path: Type.String({
      description: 'The human-readable path relative to the account root.',
      examples: ['/HR Migration'],
    }),
    path_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The stable identifier of the location. `null` when the system does not\nprovide one.',
          examples: ['1234567890'],
        }),
        Type.Null(),
      ]),
    ),
    account: Type.Optional(
      Type.Intersect([
        ShuttlePathMappingAccountSchema,
        Type.Any({ description: 'The account that owns this location.' }),
      ]),
    ),
    is_directory: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the location is a directory. `null` when unknown.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttlePathMappingAccountLocation',
    description: 'A path mapping location scoped to a user or service account.',
  },
)

export type ShuttlePathMappingAccountLocation = Static<
  typeof ShuttlePathMappingAccountLocationSchema
>

export const ShuttlePathMappingSharedSpaceLocationSchema = Type.Object(
  {
    type: Type.Literal('shared_space', {
      description: 'The value will always be `shared_space`.',
      examples: ['shared_space'],
    }),
    space: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The display name of the shared container. `null` when the system has a\nsingle implicit container.',
          examples: ['HR Team Site'],
        }),
        Type.Null(),
      ]),
    ),
    path: Type.String({
      description: 'The human-readable path relative to the shared container.',
      examples: ['/Shared Documents'],
    }),
    path_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The stable identifier of the location. `null` when the system does not\nprovide one.',
          examples: ['sp-folder-001'],
        }),
        Type.Null(),
      ]),
    ),
    is_directory: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the location is a directory. `null` when unknown.',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ShuttlePathMappingSharedSpaceLocation',
    description:
      'A path mapping location scoped to a shared container such as a site, team\ndrive, bucket, or file share.',
  },
)

export type ShuttlePathMappingSharedSpaceLocation = Static<
  typeof ShuttlePathMappingSharedSpaceLocationSchema
>

export const ShuttlePathMappingLocationSchema = Type.Union(
  [ShuttlePathMappingAccountLocationSchema, ShuttlePathMappingSharedSpaceLocationSchema],
  {
    ref: 'ShuttlePathMappingLocation',
    description: 'One side of a path mapping. The object shape is determined by `type`.',
  },
)

export type ShuttlePathMappingLocation = Static<typeof ShuttlePathMappingLocationSchema>

export const ShuttlePathMappingSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the shuttle path mapping.',
      examples: ['6a3ba7a24ea17bc9461eeacd'],
    }),
    type: Type.Literal('shuttle_path_mapping', {
      description: 'The value will always be `shuttle_path_mapping`.',
      examples: ['shuttle_path_mapping'],
    }),
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    is_path_skipped: Type.Boolean({
      description: 'Whether this source path is skipped during the migration.',
      examples: [false],
    }),
    source: Type.Intersect([
      ShuttlePathMappingLocationSchema,
      Type.Any({ description: 'The source location being mapped.' }),
    ]),
    target: Type.Optional(
      Type.Union(
        [
          ShuttlePathMappingLocationSchema,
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
        ],
        {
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
        },
      ),
    ),
  },
  {
    ref: 'ShuttlePathMapping',
    description:
      'A standard representation of a shuttle path mapping. A path mapping\nconnects a source location on the migrated system to a destination in Box,\nor marks the source path as skipped.',
  },
)

export type ShuttlePathMapping = Static<typeof ShuttlePathMappingSchema>

export const ShuttlePathMappingAccountInputSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The platform-native identifier of the account.',
        examples: ['123456'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email address of the account.',
        examples: ['admin@company.box.com'],
      }),
    ),
  },
  {
    ref: 'ShuttlePathMappingAccountInput',
    additionalProperties: false,
    minProperties: 1,
    description:
      'The account that owns an account-scoped path mapping location. Provide at\nleast one of `id` or `email`.',
  },
)

export type ShuttlePathMappingAccountInput = Static<typeof ShuttlePathMappingAccountInputSchema>

export const ShuttlePathMappingAccountLocationInputSchema = Type.Object(
  {
    type: Type.Literal('account', {
      description: 'The value will always be `account`.',
      examples: ['account'],
    }),
    path: Type.String({
      minLength: 1,
      description: 'The human-readable path relative to the account root.',
      examples: ['/Shared Documents'],
    }),
    path_id: Type.Optional(
      Type.String({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['sp-folder-001'],
      }),
    ),
    account: Type.Intersect([
      ShuttlePathMappingAccountInputSchema,
      Type.Any({
        description:
          'The account that owns this location. Provide at least one of `id`\nor `email`.',
      }),
    ]),
    is_directory: Type.Optional(
      Type.Boolean({
        description:
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'ShuttlePathMappingAccountLocationInput',
    description:
      'An account-scoped source location supplied when creating or updating a path\nmapping.',
  },
)

export type ShuttlePathMappingAccountLocationInput = Static<
  typeof ShuttlePathMappingAccountLocationInputSchema
>

export const ShuttlePathMappingAccountLocationTargetInputSchema = Type.Object(
  {
    type: Type.Literal('account', {
      description: 'The value will always be `account`.',
      examples: ['account'],
    }),
    path: Type.String({
      minLength: 1,
      description: 'The human-readable path relative to the account root.',
      examples: ['/HR Migration'],
    }),
    path_id: Type.Optional(
      Type.String({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['1234567890'],
      }),
    ),
    account: Type.Intersect([
      ShuttlePathMappingAccountInputSchema,
      Type.Any({
        description:
          'The account that owns this location. Provide at least one of `id`\nor `email`.',
      }),
    ]),
  },
  {
    ref: 'ShuttlePathMappingAccountLocationTargetInput',
    description:
      'An account-scoped destination location supplied when creating or updating a\npath mapping.',
  },
)

export type ShuttlePathMappingAccountLocationTargetInput = Static<
  typeof ShuttlePathMappingAccountLocationTargetInputSchema
>

export const ShuttlePathMappingSharedSpaceLocationInputSchema = Type.Object(
  {
    type: Type.Literal('shared_space', {
      description: 'The value will always be `shared_space`.',
      examples: ['shared_space'],
    }),
    space: Type.Optional(
      Type.String({
        description:
          'The display name of the shared container. Required for systems with\nmultiple containers.',
        examples: ['HR Team Site'],
      }),
    ),
    path: Type.String({
      minLength: 1,
      description: 'The human-readable path relative to the shared container.',
      examples: ['/Shared Documents'],
    }),
    path_id: Type.Optional(
      Type.String({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['sp-folder-001'],
      }),
    ),
    is_directory: Type.Optional(
      Type.Boolean({
        description:
          'Whether the location is a directory. When set, the destination must be\nthe same kind of object.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'ShuttlePathMappingSharedSpaceLocationInput',
    description:
      'A shared-container source location supplied when creating or updating a\npath mapping.',
  },
)

export type ShuttlePathMappingSharedSpaceLocationInput = Static<
  typeof ShuttlePathMappingSharedSpaceLocationInputSchema
>

export const ShuttlePathMappingLocationInputSchema = Type.Union(
  [ShuttlePathMappingAccountLocationInputSchema, ShuttlePathMappingSharedSpaceLocationInputSchema],
  {
    ref: 'ShuttlePathMappingLocationInput',
    description:
      'A source location supplied when creating or updating a path mapping. The\nobject shape is determined by `type`.',
  },
)

export type ShuttlePathMappingLocationInput = Static<typeof ShuttlePathMappingLocationInputSchema>

export const ShuttlePathMappingSharedSpaceLocationTargetInputSchema = Type.Object(
  {
    type: Type.Literal('shared_space', {
      description: 'The value will always be `shared_space`.',
      examples: ['shared_space'],
    }),
    space: Type.Optional(
      Type.String({
        description:
          'The display name of the shared container. Required for systems with\nmultiple containers.',
        examples: ['HR Team Site'],
      }),
    ),
    path: Type.String({
      minLength: 1,
      description: 'The human-readable path relative to the shared container.',
      examples: ['/HR Migration'],
    }),
    path_id: Type.Optional(
      Type.String({
        description: 'An optional stable identifier of the location, when obtained from\nbrowsing.',
        examples: ['1234567890'],
      }),
    ),
  },
  {
    ref: 'ShuttlePathMappingSharedSpaceLocationTargetInput',
    description:
      'A shared-container destination location supplied when creating or updating\na path mapping.',
  },
)

export type ShuttlePathMappingSharedSpaceLocationTargetInput = Static<
  typeof ShuttlePathMappingSharedSpaceLocationTargetInputSchema
>

export const ShuttlePathMappingTargetLocationInputSchema = Type.Union(
  [
    ShuttlePathMappingAccountLocationTargetInputSchema,
    ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
  ],
  {
    ref: 'ShuttlePathMappingTargetLocationInput',
    description:
      'A destination location supplied when creating or updating a path mapping.\nThe object shape is determined by `type`. Destination input does not\ninclude `is_directory`; that flag is taken from the source.',
  },
)

export type ShuttlePathMappingTargetLocationInput = Static<
  typeof ShuttlePathMappingTargetLocationInputSchema
>

export const ShuttlePathMappingCreateRequestSchema = Type.Object(
  {
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    is_path_skipped: Type.Optional(
      Type.Boolean({
        description:
          'Whether this source path should be skipped during the migration.\nDefaults to `false`.',
        examples: [false],
        default: false,
      }),
    ),
    source: Type.Intersect([
      ShuttlePathMappingLocationInputSchema,
      Type.Any({ description: 'The source location to migrate from.' }),
    ]),
    target: Type.Optional(
      Type.Union(
        [
          ShuttlePathMappingTargetLocationInputSchema,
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
        ],
        {
          description:
            'The destination location to migrate to. Omit or set to `null` when the\nsource path is skipped.',
          examples: [
            { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
          ],
        },
      ),
    ),
  },
  {
    ref: 'ShuttlePathMappingCreateRequest',
    description: 'The request body used to create a new shuttle path mapping.',
  },
)

export type ShuttlePathMappingCreateRequest = Static<typeof ShuttlePathMappingCreateRequestSchema>

export const ShuttlePathMappingImportCreateRequestSchema = Type.Object(
  {
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job whose path mappings are\nreplaced.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    file_id: Type.String({
      description:
        'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
      examples: ['12345678901'],
    }),
  },
  {
    ref: 'ShuttlePathMappingImportCreateRequest',
    description:
      "The request body used to import a shuttle job's path mappings from a\nspreadsheet already stored in Box.",
  },
)

export type ShuttlePathMappingImportCreateRequest = Static<
  typeof ShuttlePathMappingImportCreateRequestSchema
>

export const ShuttlePathMappingsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttlePathMappingSchema, {
        description: 'A list of shuttle path mappings.',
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
  ],
  { ref: 'ShuttlePathMappings', description: 'A paginated list of shuttle path mappings.' },
)

export type ShuttlePathMappings = Static<typeof ShuttlePathMappingsSchema>

export const ShuttlePathMappingUpdateRequestSchema = Type.Object(
  {
    is_path_skipped: Type.Optional(
      Type.Boolean({
        description: 'Whether this source path should be skipped during the migration.',
        examples: [true],
      }),
    ),
    source: Type.Optional(
      Type.Intersect([
        ShuttlePathMappingLocationInputSchema,
        Type.Any({ description: 'The source location to migrate from.' }),
      ]),
    ),
    target: Type.Optional(
      Type.Union(
        [
          ShuttlePathMappingTargetLocationInputSchema,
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
        ],
        {
          description:
            'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
          examples: [
            { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
          ],
        },
      ),
    ),
  },
  {
    ref: 'ShuttlePathMappingUpdateRequest',
    minProperties: 1,
    description:
      'The request body used to update an existing shuttle path mapping. Only the\nfields supplied in the request body are changed. `job_id`, `id`, and `type`\nare immutable.',
  },
)

export type ShuttlePathMappingUpdateRequest = Static<typeof ShuttlePathMappingUpdateRequestSchema>

export const ShuttleReportOutputSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the generated Box file or folder.',
      examples: ['12345678'],
    }),
    type: Type.Union([Type.Literal('file'), Type.Literal('folder')], {
      description: 'The Box object type of the generated file or folder.',
      examples: ['file'],
    }),
  },
  { ref: 'ShuttleReportOutput', description: 'A reference to the generated Box file or folder.' },
)

export type ShuttleReportOutput = Static<typeof ShuttleReportOutputSchema>

export const ShuttleReportSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the shuttle report.',
      examples: ['6a3ba8d14f2c91e8370b4d12'],
    }),
    type: Type.Literal('shuttle_report', {
      description: 'The value will always be `shuttle_report`.',
      examples: ['shuttle_report'],
    }),
    run_id: Type.String({
      description: 'The unique identifier of the shuttle run this report was generated\nfor.',
      examples: ['6a3ba68e810d9156194530a1:42'],
    }),
    status: Type.String({
      description:
        'The generation status of the report. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`pending`, `processing`, `complete`, `failed`, `canceled`, and\n`unknown`. Keep polling `pending` and `processing`. Stop on\n`complete`, `failed`, `canceled`, and `unknown`. Treat any value that\nis not recognized the same as `unknown`: do not fail parsing, and do\nnot keep polling.',
      examples: ['complete'],
    }),
    format: Type.Union([Type.Literal('xlsx'), Type.Literal('csv')], {
      description: 'The output file format of the report.',
      examples: ['xlsx'],
    }),
    sections: Type.Optional(
      Type.Array(
        Type.String({ description: 'A section included in the report.', examples: ['event_log'] }),
        {
          minItems: 1,
          description:
            'The sections included in the report. Echoes the sections requested on\ncreate. This is an open list whose set of values is expected to grow;\nthe currently documented values include `files_and_folders`,\n`event_log`, `transfer_overview`, `source_users`, `target_users`,\n`source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`. Omitted on\nolder reports that have no stored section list. New reports always\ninclude this field.',
          examples: [['event_log', 'transfer_overview']],
        },
      ),
    ),
    users_scope: Type.Optional(
      Type.Union([Type.Literal('migrated'), Type.Literal('all')], {
        description: 'Which users are included in user-related report sections.',
        examples: ['migrated'],
      }),
    ),
    output: Type.Union(
      [
        ShuttleReportOutputSchema,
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
      ],
      {
        description:
          'The generated Box file or folder. Always present; `null` until\n`status` is `complete`.',
        examples: [{ id: '12345678', type: 'file' }],
      },
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When report generation was requested.',
        examples: ['2026-03-15T06:35:00Z'],
      }),
    ),
    completed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'When report generation finished. Always present; `null` while\ngeneration is still in progress.',
        examples: ['2026-03-15T06:36:12Z'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ShuttleReport',
    description:
      'A report generated asynchronously for a shuttle job run. Keep polling\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. The generated Box file\nor folder is `null` until generation finishes.',
  },
)

export type ShuttleReport = Static<typeof ShuttleReportSchema>

export const ShuttleReportCreateRequestSchema = Type.Object(
  {
    run_id: Type.String({
      description: 'The unique identifier of the shuttle run to generate a report for.',
      examples: ['6a3ba68e810d9156194530a1:42'],
    }),
    format: Type.Union([Type.Literal('xlsx'), Type.Literal('csv')], {
      description: 'The output file format of the report.',
      examples: ['xlsx'],
    }),
    sections: Type.Array(
      Type.String({ description: 'A section to include in the report.', examples: ['event_log'] }),
      {
        minItems: 1,
        description:
          "The sections to include in the report. Must be a non-empty subset of\nthe run's `available_report_sections`. This is an open list whose set\nof values is expected to grow; the currently documented values include\n`files_and_folders`, `event_log`, `transfer_overview`, `source_users`,\n`target_users`, `source_collaborators`, `target_collaborators`,\n`source_collaborations`, and `target_collaborations`.",
        examples: [['event_log', 'transfer_overview']],
      },
    ),
    users_scope: Type.Optional(
      Type.Union([Type.Literal('migrated'), Type.Literal('all')], {
        description:
          'Which users to include in user-related report sections. Defaults to\n`migrated` when omitted.',
        examples: ['migrated'],
        default: 'migrated',
      }),
    ),
  },
  {
    ref: 'ShuttleReportCreateRequest',
    description:
      'The request body used to generate a report for a shuttle run. Generation\nis asynchronous: the created report is returned immediately in `pending`\nor `processing` status. Poll `GET /shuttle_reports/{shuttle_report_id}`\nwhile `status` is `pending` or `processing`. Stop when `status` is\n`complete`, `failed`, `canceled`, or `unknown`. Repeating this request\nwith the same parameters reuses the existing report instead of creating\na duplicate.',
  },
)

export type ShuttleReportCreateRequest = Static<typeof ShuttleReportCreateRequestSchema>

export const ShuttleReportsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleReportSchema, { description: 'A list of shuttle reports.' }),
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
  ],
  { ref: 'ShuttleReports', description: 'A paginated list of shuttle reports.' },
)

export type ShuttleReports = Static<typeof ShuttleReportsSchema>

export const ShuttleRunSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for the shuttle run, in the form\n`{job_id}:{run_number}`.',
      examples: ['6a3ba68e810d9156194530a1:42'],
    }),
    type: Type.Literal('shuttle_run', {
      description: 'The value will always be `shuttle_run`.',
      examples: ['shuttle_run'],
    }),
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this run belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    run_mode: Type.String({
      description:
        'The mode the run was started in. This is an open string whose set of\nvalues is expected to grow; the currently documented values include\n`transfer`, `simulation`, `analysis`, `scan`, and `unknown`. Clients\nshould treat any value they do not recognize as `unknown`.',
      examples: ['transfer'],
    }),
    state: Type.String({
      description:
        'The current state of the shuttle run. This is an open string whose set\nof values is expected to grow; the currently documented values include\n`running`, `stopping`, `completed`, `completed_with_errors`, `stopped`,\n`failed`, `timed_out`, and `unknown`. Clients should treat any value\nthey do not recognize as `unknown`.',
      examples: ['completed'],
    }),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the run started.',
        examples: ['2026-03-15T02:00:00Z'],
      }),
    ),
    ended_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the run ended. `null` while the run is still in progress.',
          examples: ['2026-03-15T06:30:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    duration_seconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Total duration of the run in seconds. `null` while the run is still in\nprogress.',
          examples: [16200],
        }),
        Type.Null(),
      ]),
    ),
    stats: Type.Optional(
      Type.Object(
        {
          bytes_sent: Type.Optional(
            Type.Integer({
              description: 'Bytes transferred during the run.',
              examples: [1073741824],
            }),
          ),
          files_sent: Type.Optional(
            Type.Integer({ description: 'Files transferred during the run.', examples: [4200] }),
          ),
          folders_created: Type.Optional(
            Type.Integer({
              description: 'Folders created on the destination during the run.',
              examples: [350],
            }),
          ),
          is_estimated: Type.Optional(
            Type.Boolean({
              description: 'Whether these figures are estimates rather than final counts.',
              examples: [false],
            }),
          ),
        },
        { description: 'Transfer statistics collected during the run.' },
      ),
    ),
    created_by: Type.Optional(
      Type.Union(
        [
          UserBaseSchema,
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
        ],
        {
          description:
            'The user who started the run. `null` for schedule- or system-initiated\nruns.',
          examples: [{ id: '11446498', type: 'user' }],
        },
      ),
    ),
    available_report_sections: Type.Optional(
      Type.Array(
        Type.String({
          description: 'A report section available for this run.',
          examples: ['event_log'],
        }),
        {
          description:
            'Report sections that can be requested for this run. This is an open\nlist whose set of values is expected to grow; the currently documented\nvalues include `files_and_folders`, `event_log`, `transfer_overview`,\n`source_users`, `target_users`, `source_collaborators`,\n`target_collaborators`, `source_collaborations`, and\n`target_collaborations`.',
          examples: [['event_log', 'files_and_folders']],
        },
      ),
    ),
  },
  {
    ref: 'ShuttleRun',
    description:
      'A historical instance of a shuttle job run. A run is created each time\na job is started. Run IDs have the form `{job_id}:{run_number}`.',
  },
)

export type ShuttleRun = Static<typeof ShuttleRunSchema>

export const ShuttleRunsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleRunSchema, { description: 'A list of shuttle runs.' }),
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
  ],
  { ref: 'ShuttleRuns', description: 'A paginated list of shuttle runs.' },
)

export type ShuttleRuns = Static<typeof ShuttleRunsSchema>

export const ShuttleSubjectMappingSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the shuttle subject mapping.',
      examples: ['6a3ba7b12ea17bc9461eeace'],
    }),
    type: Type.Literal('shuttle_subject_mapping', {
      description: 'The value will always be `shuttle_subject_mapping`.',
      examples: ['shuttle_subject_mapping'],
    }),
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    discovered_subject_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The unique identifier of the discovered subject this mapping applies to.\n`null` for legacy mappings created before this field was tracked.',
          examples: ['6a3ba7c02ea17bc9461eeacf'],
        }),
        Type.Null(),
      ]),
    ),
    revision: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The discovery-requirements revision this mapping was resolved against.\n`null` for legacy mappings.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    is_subject_skipped: Type.Boolean({
      description: 'Whether this subject is skipped during the migration.',
      examples: [false],
    }),
    source: Type.Intersect([
      ShuttleSubjectSchema,
      Type.Any({ description: 'The source subject being mapped.' }),
    ]),
    target: Type.Optional(
      Type.Union(
        [
          ShuttleTargetSubjectSchema,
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
        ],
        {
          description:
            'The Box target subject. `null` when the subject is skipped or not yet\nassigned.',
          examples: [
            { type: 'user', id: '12345678', email: 'jane.doe@company.box.com', name: 'Jane Doe' },
          ],
        },
      ),
    ),
  },
  {
    ref: 'ShuttleSubjectMapping',
    description:
      'A standard representation of a shuttle subject mapping. A subject mapping\nconnects a discovered source subject to a Box user or group, or marks the\nsubject as skipped.',
  },
)

export type ShuttleSubjectMapping = Static<typeof ShuttleSubjectMappingSchema>

export const ShuttleTargetSubjectInputSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('user'), Type.Literal('group')], {
      description: 'Whether the Box target is a user or a group.',
      examples: ['user'],
    }),
    id: Type.String({
      description: 'The identifier of the target Box subject.',
      examples: ['12345678'],
    }),
  },
  {
    ref: 'ShuttleTargetSubjectInput',
    description: 'A Box user or group to map a source subject to.',
  },
)

export type ShuttleTargetSubjectInput = Static<typeof ShuttleTargetSubjectInputSchema>

export const ShuttleSubjectMappingCreateRequestSchema = Type.Object(
  {
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job this mapping belongs to.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    discovered_subject_id: Type.String({
      description: 'The unique identifier of the discovered subject to map.',
      examples: ['6a3ba7c02ea17bc9461eeacf'],
    }),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The discovery-requirements revision to resolve against. Omit to use the\nlatest revision.',
        examples: [3],
      }),
    ),
    is_subject_skipped: Type.Optional(
      Type.Boolean({
        description:
          'Whether this subject should be skipped during the migration. Defaults\nto `false`.',
        examples: [false],
        default: false,
      }),
    ),
    target: Type.Optional(
      Type.Union(
        [
          ShuttleTargetSubjectInputSchema,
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
        ],
        {
          description:
            'The Box target to map to. Omit or set to `null` when the subject is\nskipped.',
          examples: [{ type: 'user', id: '12345678' }],
        },
      ),
    ),
  },
  {
    ref: 'ShuttleSubjectMappingCreateRequest',
    description: 'The request body used to create a new shuttle subject mapping.',
  },
)

export type ShuttleSubjectMappingCreateRequest = Static<
  typeof ShuttleSubjectMappingCreateRequestSchema
>

export const ShuttleSubjectMappingImportCreateRequestSchema = Type.Object(
  {
    job_id: Type.String({
      description: 'The unique identifier of the shuttle job whose subject mappings are\nreplaced.',
      examples: ['6a3ba68e810d9156194530a1'],
    }),
    file_id: Type.String({
      description:
        'The unique identifier of the Box file holding the mapping workbook. The\nfile is read as the calling user, so it must live somewhere that user can\ndownload from.',
      examples: ['12345678901'],
    }),
  },
  {
    ref: 'ShuttleSubjectMappingImportCreateRequest',
    description:
      "The request body used to import a shuttle job's subject mappings from a\nspreadsheet already stored in Box.",
  },
)

export type ShuttleSubjectMappingImportCreateRequest = Static<
  typeof ShuttleSubjectMappingImportCreateRequestSchema
>

export const ShuttleSubjectMappingsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleSubjectMappingSchema, {
        description: 'A list of shuttle subject mappings.',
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
  ],
  { ref: 'ShuttleSubjectMappings', description: 'A paginated list of shuttle subject mappings.' },
)

export type ShuttleSubjectMappings = Static<typeof ShuttleSubjectMappingsSchema>

export const ShuttleSubjectMappingUpdateRequestSchema = Type.Object(
  {
    is_subject_skipped: Type.Optional(
      Type.Boolean({
        description: 'Whether this subject should be skipped during the migration.',
        examples: [true],
      }),
    ),
    target: Type.Optional(
      Type.Union(
        [
          ShuttleTargetSubjectInputSchema,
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
        ],
        {
          description:
            'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
          examples: [{ type: 'user', id: '12345678' }],
        },
      ),
    ),
  },
  {
    ref: 'ShuttleSubjectMappingUpdateRequest',
    minProperties: 1,
    description:
      'The request body used to update an existing shuttle subject mapping. Only\nthe fields supplied in the request body are changed. `job_id`, `id`,\n`type`, `source`, `discovered_subject_id`, and `revision` are immutable.',
  },
)

export type ShuttleSubjectMappingUpdateRequest = Static<
  typeof ShuttleSubjectMappingUpdateRequestSchema
>

export const ShuttleSystemSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the shuttle system.',
      examples: ['6a315c0754833bfc5df067bf'],
    }),
    type: Type.Literal('shuttle_system', {
      description: 'The value will always be `shuttle_system`.',
      examples: ['shuttle_system'],
    }),
    name: Type.String({
      description: 'The display name of the shuttle system.',
      examples: ['BoxProd'],
    }),
    system_type: Type.String({
      description:
        'Identifies the kind of source or destination this system represents, for\nexample `box`, `windows`, `sharepoint`, or `amazon_s3`. New system types\nare added over time, so clients must tolerate values they do not\nrecognize rather than treating this as a fixed set.',
      examples: ['box'],
    }),
    label: Type.Optional(
      Type.String({
        description: 'A server-computed display label for the system.',
        examples: ['Box (Production)'],
      }),
    ),
    state: Type.Union(
      [Type.Literal('connected'), Type.Literal('disconnected'), Type.Literal('unknown')],
      {
        description: 'The current connection state of the shuttle system.',
        examples: ['connected'],
      },
    ),
  },
  {
    ref: 'ShuttleSystem',
    description:
      'A standard representation of a shuttle system. A shuttle system describes a\nsource or destination that Shuttle can migrate content to or from, along\nwith its current connection state.',
  },
)

export type ShuttleSystem = Static<typeof ShuttleSystemSchema>

export const ShuttleSystemCreateRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      description: 'The display name for the new shuttle system.',
      examples: ['NYC File Server'],
    }),
    system_type: Type.Literal('windows', {
      description:
        'The public system type identifier for the new shuttle system. Only\n`windows` is currently supported through the public API.',
      examples: ['windows'],
    }),
  },
  {
    ref: 'ShuttleSystemCreateRequest',
    description:
      'The request body for creating a shuttle system. Only Windows agent systems\ncan be created through the public API, so `system_type` must be `windows`.',
  },
)

export type ShuttleSystemCreateRequest = Static<typeof ShuttleSystemCreateRequestSchema>

export const ShuttleSystemsSchema = Type.Intersect(
  [
    Type.Object({
      entries: Type.Array(ShuttleSystemSchema, { description: 'A list of shuttle systems.' }),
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
  ],
  { ref: 'ShuttleSystems', description: 'A paginated list of shuttle systems.' },
)

export type ShuttleSystems = Static<typeof ShuttleSystemsSchema>

export const ShuttleSystemUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        minLength: 1,
        description: 'The updated display name for the shuttle system.',
        examples: ['NYC File Server (Primary)'],
      }),
    ),
  },
  {
    ref: 'ShuttleSystemUpdateRequest',
    minProperties: 1,
    description:
      'The request body for updating a shuttle system. Only the fields supplied are\nchanged.',
  },
)

export type ShuttleSystemUpdateRequest = Static<typeof ShuttleSystemUpdateRequestSchema>

export const BoxVersionHeaderParamsSchema = resolver(toStandardSchemaV1(Type.Literal('2026.0')))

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
