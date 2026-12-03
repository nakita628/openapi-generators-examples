import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddDatasetLabelToDatasetResponseBodySchema,
  AgentSessionConflictErrorSchema,
  AnnotateSessionsRequestBodySchema,
  AnnotateSessionsResponseBodySchema,
  AnnotateSpanDocumentsRequestBodySchema,
  AnnotateSpanDocumentsResponseBodySchema,
  AnnotateSpansRequestBodySchema,
  AnnotateSpansResponseBodySchema,
  AnnotateTracesRequestBodySchema,
  AnnotateTracesResponseBodySchema,
  AssignAnnotationConfigToProjectResponseBodySchema,
  ChatCompletionSchema,
  ChatCompletionErrorResponseSchema,
  ChatRequestBodySchema,
  CompactAgentSessionRequestBodySchema,
  CompactAgentSessionResponseBodySchema,
  CreateAgentSessionRequestBodySchema,
  CreateAgentSessionResponseBodySchema,
  CreateAnnotationConfigDataSchema,
  CreateAnnotationConfigResponseBodySchema,
  CreateApiKeyRequestBodySchema,
  CreateApiKeyResponseBodySchema,
  CreateChatCompletionRequestBodySchema,
  CreateDatasetLabelRequestBodySchema,
  CreateDatasetLabelResponseBodySchema,
  CreateDatasetSplitRequestBodySchema,
  CreateDatasetSplitResponseBodySchema,
  CreateExperimentRequestBodySchema,
  CreateExperimentResponseBodySchema,
  CreateExperimentRunRequestBodySchema,
  CreateExperimentRunResponseBodySchema,
  CreateProjectRequestBodySchema,
  CreateProjectResponseBodySchema,
  CreatePromptRequestBodySchema,
  CreatePromptResponseBodySchema,
  CreatePromptVersionRequestBodySchema,
  CreatePromptVersionResponseBodySchema,
  CreateSessionNoteRequestBodySchema,
  CreateSessionNoteResponseBodySchema,
  CreateSpanNoteRequestBodySchema,
  CreateSpanNoteResponseBodySchema,
  CreateSpansRequestBodySchema,
  CreateSpansResponseBodySchema,
  CreateTraceNoteRequestBodySchema,
  CreateTraceNoteResponseBodySchema,
  CreateUserRequestBodySchema,
  CreateUserResponseBodySchema,
  DeleteAnnotationConfigResponseBodySchema,
  DeleteSessionsRequestBodySchema,
  GetAgentSessionResponseBodySchema,
  GetAllUserApiKeysResponseBodySchema,
  GetAnnotationConfigResponseBodySchema,
  GetAnnotationConfigsResponseBodySchema,
  GetApiKeysResponseBodySchema,
  GetCustomModelProvidersResponseBodySchema,
  GetDatasetLabelResponseBodySchema,
  GetDatasetLabelsResponseBodySchema,
  GetDatasetResponseBodySchema,
  GetExperimentResponseBodySchema,
  GetIncompleteEvaluationsResponseBodySchema,
  GetIncompleteExperimentRunsResponseBodySchema,
  GetModelProvidersResponseBodySchema,
  GetProjectAnnotationConfigsResponseBodySchema,
  GetProjectResponseBodySchema,
  GetProjectsResponseBodySchema,
  GetPromptResponseBodySchema,
  GetPromptVersionTagsResponseBodySchema,
  GetPromptVersionsResponseBodySchema,
  GetPromptsResponseBodySchema,
  GetSessionResponseBodySchema,
  GetSessionsResponseBodySchema,
  GetSpanResponseBodySchema,
  GetTracesResponseBodySchema,
  GetUsersResponseBodySchema,
  GetViewerResponseBodySchema,
  HTTPValidationErrorSchema,
  ListAgentSessionMessagesResponseBodySchema,
  ListAgentSessionsResponseBodySchema,
  ListDatasetExamplesResponseBodySchema,
  ListDatasetLabelsForDatasetResponseBodySchema,
  ListDatasetSplitsResponseBodySchema,
  ListDatasetVersionsResponseBodySchema,
  ListDatasetsResponseBodySchema,
  ListExperimentRunsResponseBodySchema,
  ListExperimentTagsResponseBodySchema,
  ListExperimentsResponseBodySchema,
  OtlpSpansResponseBodySchema,
  PatchAgentSessionRequestBodySchema,
  PatchAgentSessionResponseBodySchema,
  PatchPromptRequestBodySchema,
  PatchPromptResponseBodySchema,
  PromptVersionTagDataSchema,
  ResponseBodyUpsertOrDeleteSecretsResultSchema,
  SessionAnnotationsResponseBodySchema,
  SetDatasetLabelsForDatasetResponseBodySchema,
  SetDatasetLabelsRequestBodySchema,
  SetExperimentTagRequestBodySchema,
  SetExperimentTagResponseBodySchema,
  SetProjectAnnotationConfigsRequestBodySchema,
  SetProjectAnnotationConfigsResponseBodySchema,
  SetProjectRetentionPolicyRequestBodySchema,
  SetProjectRetentionPolicyResponseBodySchema,
  SpanAnnotationsResponseBodySchema,
  SpansResponseBodySchema,
  SubmitAgentSessionToolApprovalsRequestBodySchema,
  SubmitAgentSessionToolApprovalsResponseBodySchema,
  SubmitAgentSessionToolOutputsRequestBodySchema,
  SubmitAgentSessionToolOutputsResponseBodySchema,
  TraceAnnotationsResponseBodySchema,
  TransferTracesRequestBodySchema,
  TransferTracesResponseBodySchema,
  UpdateAnnotationConfigResponseBodySchema,
  UpdateDatasetLabelRequestBodySchema,
  UpdateDatasetLabelResponseBodySchema,
  UpdateDatasetSplitRequestBodySchema,
  UpdateDatasetSplitResponseBodySchema,
  UpdateExperimentRequestBodySchema,
  UpdateExperimentResponseBodySchema,
  UpdateProjectRequestBodySchema,
  UpdateProjectResponseBodySchema,
  UploadDatasetResponseBodySchema,
  UpsertExperimentEvaluationRequestBodySchema,
  UpsertExperimentEvaluationResponseBodySchema,
  UpsertOrDeleteSecretsRequestSchema,
} from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/annotation_configs',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'List annotation configurations',
      description: 'Retrieve a paginated list of all annotation configurations in the system.',
      operationId: 'listAnnotationConfigs',
      responses: {
        '200': {
          description: 'A list of annotation configurations with pagination information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAnnotationConfigsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded annotation config ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/annotation_configs',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Create an annotation configuration',
      operationId: 'createAnnotationConfig',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAnnotationConfigResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateAnnotationConfigDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/annotation_configs/:config_identifier',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Get an annotation configuration by ID or name',
      operationId: 'getAnnotationConfig',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAnnotationConfigResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          config_identifier: Type.String({
            description: 'ID or name of the annotation configuration',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/annotation_configs/:config_id',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Update an annotation configuration',
      operationId: 'updateAnnotationConfig',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateAnnotationConfigResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          config_id: Type.String({ description: 'ID of the annotation configuration' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateAnnotationConfigDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/annotation_configs/:config_id',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Delete an annotation configuration',
      operationId: 'deleteAnnotationConfig',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteAnnotationConfigResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          config_id: Type.String({ description: 'ID of the annotation configuration' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/annotation_configs',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'List annotation configurations assigned to a project',
      description:
        'Retrieve a paginated list of the annotation configurations assigned to a project, identified by either project ID or project name.',
      operationId: 'getProjectAnnotationConfigs',
      responses: {
        '200': {
          description:
            "A list of the project's annotation configurations with pagination information",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectAnnotationConfigsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded annotation config ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Replace the set of annotation configurations assigned to a project',
      description:
        "Replace the project's entire set of assigned annotation configurations with the provided set. The server diffs the desired set against the current set: configs in the body but not assigned are added, and configs assigned but not in the body are removed. An empty array clears all assignments.",
      operationId: 'setProjectAnnotationConfigs',
      responses: {
        '200': {
          description: 'The resulting set of annotation configurations assigned to the project',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetProjectAnnotationConfigsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetProjectAnnotationConfigsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Assign an annotation configuration to a project',
      description:
        'Assign an annotation configuration to a project. This operation is idempotent: re-assigning a config that is already assigned is a no-op that returns the config. Both the project and the config are identified by either ID or name.',
      operationId: 'assignAnnotationConfigToProject',
      responses: {
        '200': {
          description: 'The annotation configuration assigned to the project',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AssignAnnotationConfigToProjectResponseBodySchema),
              ),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
          config_identifier: Type.String({
            description: 'The annotation configuration identifier: either ID or name.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    describeRoute({
      tags: ['annotation_configs'],
      summary: 'Unassign an annotation configuration from a project',
      description:
        'Unassign an annotation configuration from a project. This operation is idempotent: unassigning a config that is not currently assigned is a no-op. The underlying annotation config is not deleted. Both the project and the config are identified by either ID or name.',
      operationId: 'unassignAnnotationConfigFromProject',
      responses: {
        '204': { description: 'No content returned on successful unassignment' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
          config_identifier: Type.String({
            description: 'The annotation configuration identifier: either ID or name.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/span_annotations',
    describeRoute({
      tags: ['annotations'],
      summary: 'Get span annotations filtered by span_ids and/or identifier.',
      description:
        'Return span annotations for a project, filtered by `span_ids`, `identifier`, or both. At least one of `span_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      operationId: 'listSpanAnnotationsBySpanIds',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SpanAnnotationsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Project or spans not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid parameters',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          span_ids: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            }),
          ),
          identifier: Type.Optional(
            Type.Union([Type.Array(Type.String({ minLength: 1 })), Type.Null()], {
              description:
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
            }),
          ),
          include_annotation_names: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            }),
          ),
          exclude_annotation_names: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Optional list of annotation names to exclude from results.',
            }),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'A cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/span_annotations',
    describeRoute({
      tags: ['annotations'],
      summary: 'Delete span annotations in a project that match the supplied filter.',
      description:
        'Hard-delete span annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      operationId: 'deleteSpanAnnotations',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Project not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid parameters',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
              description:
                'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            }),
          ),
          identifier: Type.Optional(
            Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
              description:
                'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            }),
          ),
          annotator_kind: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Literal('LLM'),
                  Type.Literal('CODE'),
                  Type.Literal('HUMAN'),
                  Type.Literal('DECISION'),
                  Type.Literal('AGENT'),
                ]),
                Type.Null(),
              ],
              {
                description:
                  'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
              },
            ),
          ),
          start_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description:
                'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            }),
          ),
          end_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description:
                'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            }),
          ),
          delete_all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/trace_annotations',
    describeRoute({
      tags: ['annotations'],
      summary: 'Get trace annotations filtered by trace_ids and/or identifier.',
      description:
        'Return trace annotations for a project, filtered by `trace_ids`, `identifier`, or both. At least one of `trace_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      operationId: 'listTraceAnnotationsByTraceIds',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TraceAnnotationsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Project or traces not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid parameters',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          trace_ids: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            }),
          ),
          identifier: Type.Optional(
            Type.Union([Type.Array(Type.String({ minLength: 1 })), Type.Null()], {
              description:
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
            }),
          ),
          include_annotation_names: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            }),
          ),
          exclude_annotation_names: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Optional list of annotation names to exclude from results.',
            }),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'A cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/trace_annotations',
    describeRoute({
      tags: ['annotations'],
      summary: 'Delete trace annotations in a project that match the supplied filter.',
      description:
        'Hard-delete trace annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      operationId: 'deleteTraceAnnotations',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Project not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid parameters',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
              description:
                'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            }),
          ),
          identifier: Type.Optional(
            Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
              description:
                'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            }),
          ),
          annotator_kind: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Literal('LLM'),
                  Type.Literal('CODE'),
                  Type.Literal('HUMAN'),
                  Type.Literal('DECISION'),
                  Type.Literal('AGENT'),
                ]),
                Type.Null(),
              ],
              {
                description:
                  'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
              },
            ),
          ),
          start_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description:
                'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            }),
          ),
          end_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description:
                'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            }),
          ),
          delete_all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/session_annotations',
    describeRoute({
      tags: ['annotations'],
      summary: 'Get session annotations filtered by session_ids and/or identifier.',
      description:
        'Return session annotations for a project, filtered by `session_ids`, `identifier`, or both. At least one of `session_ids` or `identifier` must be supplied. When both are supplied, results are the AND-intersection of the two filters.',
      operationId: 'listSessionAnnotationsBySessionIds',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SessionAnnotationsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Project or sessions not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid parameters',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          session_ids: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            }),
          ),
          identifier: Type.Optional(
            Type.Union([Type.Array(Type.String({ minLength: 1 })), Type.Null()], {
              description:
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
            }),
          ),
          include_annotation_names: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            }),
          ),
          exclude_annotation_names: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Optional list of annotation names to exclude from results.',
            }),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'A cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/session_annotations',
    describeRoute({
      tags: ['annotations'],
      summary: 'Delete session annotations in a project that match the supplied filter.',
      description:
        'Hard-delete session annotations within the named project that match the\nsupplied filter.\n\n- The request must either supply both `start_time` AND `end_time`\n  to bound the delete to a `[start_time, end_time)` time window,\n  OR set `delete_all=true` to acknowledge an unbounded sweep. A request\n  that satisfies neither is rejected with 422.\n- `name`, `identifier`, and `annotator_kind` are optional narrowing\n  filters; on their own they do NOT authorize the request — they only\n  narrow within an already-authorized request (bounded time range or\n  `delete_all=true`).\n- All supplied filters are combined with AND. `name` and `identifier`,\n  when present, must be non-empty.\n- `start_time` is inclusive (`>=`); `end_time` is exclusive\n  (`<`). When both are supplied, `start_time` must be strictly earlier\n  than `end_time` (else 422). A half-bounded range (only one of\n  the two) does NOT satisfy the gate and is rejected unless\n  `delete_all=true` is also set. Naive datetimes are interpreted as UTC.\n- The endpoint is idempotent: a request that matches no rows still\n  returns 204.\n- When authentication is enabled, non-admin callers can only delete rows\n  they own (`user_id == current_user.id`); admins delete all matching\n  rows.',
      operationId: 'deleteSessionAnnotations',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Project not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid parameters',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
              description:
                'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            }),
          ),
          identifier: Type.Optional(
            Type.Union([Type.String({ minLength: 1 }), Type.Null()], {
              description:
                'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            }),
          ),
          annotator_kind: Type.Optional(
            Type.Union(
              [
                Type.Union([
                  Type.Literal('LLM'),
                  Type.Literal('CODE'),
                  Type.Literal('HUMAN'),
                  Type.Literal('DECISION'),
                  Type.Literal('AGENT'),
                ]),
                Type.Null(),
              ],
              {
                description:
                  'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
              },
            ),
          ),
          start_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description:
                'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            }),
          ),
          end_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description:
                'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            }),
          ),
          delete_all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset_labels',
    describeRoute({
      tags: ['datasets'],
      summary: 'List dataset labels',
      description: 'Retrieve a paginated list of all dataset labels in the system.',
      operationId: 'listDatasetLabels',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDatasetLabelsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (a dataset label GlobalID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dataset_labels',
    describeRoute({
      tags: ['datasets'],
      summary: 'Create a dataset label',
      operationId: 'createDatasetLabel',
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDatasetLabelResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'A dataset label with the same name already exists',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request body',
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateDatasetLabelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset_labels/:label_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Get a dataset label by ID',
      operationId: 'getDatasetLabel',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDatasetLabelResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset label not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset label ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ label_id: Type.String({ description: 'The ID of the dataset label' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dataset_labels/:label_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Delete a dataset label by ID',
      description:
        'Delete a dataset label. This also removes the label from every dataset it is applied to.',
      operationId: 'deleteDatasetLabel',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset label not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset label ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ label_id: Type.String({ description: 'The ID of the dataset label' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dataset_labels/:label_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Update a dataset label by ID',
      description:
        "Partially update a dataset label's name, color, and/or description. Only the fields included in the request body are changed; omitted fields are left as-is.",
      operationId: 'updateDatasetLabel',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDatasetLabelResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset label not found',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'A dataset label with the same name already exists',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset label ID or request body',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ label_id: Type.String({ description: 'The ID of the dataset label' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDatasetLabelRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/labels',
    describeRoute({
      tags: ['datasets'],
      summary: 'List the labels applied to a dataset',
      operationId: 'listDatasetLabelsForDataset',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatasetLabelsForDatasetResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset identifier',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels',
    describeRoute({
      tags: ['datasets'],
      summary: 'Replace the set of labels applied to a dataset',
      description:
        'Replace the entire set of labels applied to a dataset. Labels present in the request but not currently applied are added; labels currently applied but absent from the request are removed. An empty list removes all labels.',
      operationId: 'setDatasetLabelsForDataset',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetDatasetLabelsForDatasetResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset or one or more dataset labels not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset identifier or request body',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetDatasetLabelsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Apply a label to a dataset',
      description:
        'Apply an existing label to a dataset. This operation is idempotent: applying a label that is already applied is a no-op that returns the label.',
      operationId: 'addDatasetLabelToDataset',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AddDatasetLabelToDatasetResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset or dataset label not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset identifier or dataset label ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
          label_id: Type.String({ description: 'The ID of the dataset label to apply' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Remove a label from a dataset',
      description:
        'Remove a label from a dataset without deleting the label itself. This operation is idempotent: removing a label that is not applied is a no-op.',
      operationId: 'removeDatasetLabelFromDataset',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset identifier or dataset label ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
          }),
          label_id: Type.String({ description: 'The ID of the dataset label to remove' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets',
    describeRoute({
      tags: ['datasets'],
      summary: 'List datasets',
      operationId: 'listDatasets',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatasetsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination' }),
          ),
          name: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'An optional dataset name to filter by',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Get dataset by ID',
      operationId: 'getDataset',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDatasetResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Delete dataset by ID',
      operationId: 'deleteDatasetById',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset to delete.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/versions',
    describeRoute({
      tags: ['datasets'],
      summary: 'List dataset versions',
      operationId: 'listDatasetVersionsByDatasetId',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatasetVersionsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/upload',
    describeRoute({
      tags: ['datasets'],
      summary: 'Upload dataset from JSON, JSONL, CSV, or PyArrow',
      operationId: 'uploadDataset',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([UploadDatasetResponseBodySchema, Type.Null()])),
              ),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset with the given name already exists (action=create).',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request body',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('create'), Type.Literal('append'), Type.Literal('update')]),
          ),
          name: Type.String(),
          description: Type.Optional(Type.String()),
          inputs: Type.Array(Type.Object({})),
          outputs: Type.Optional(Type.Array(Type.Object({}))),
          metadata: Type.Optional(Type.Array(Type.Object({}))),
          splits: Type.Optional(
            Type.Array(Type.Union([Type.String(), Type.Array(Type.String()), Type.Null()]), {
              description: 'Split per example: string, string array, or null',
            }),
          ),
          span_ids: Type.Optional(
            Type.Array(Type.Union([Type.String(), Type.Null()]), {
              description: 'Span IDs to link examples back to spans',
            }),
          ),
          example_ids: Type.Optional(
            Type.Array(Type.Union([Type.String(), Type.Null()]), {
              description:
                "Optional example ID per example. If provided, it is used as the example's stable public ID.",
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(
            Type.Union([Type.Literal('create'), Type.Literal('append'), Type.Literal('update')]),
          ),
          name: Type.String(),
          description: Type.Optional(Type.String()),
          'input_keys[]': Type.Array(Type.String(), { uniqueItems: true }),
          'output_keys[]': Type.Array(Type.String(), { uniqueItems: true }),
          'metadata_keys[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          'split_keys[]': Type.Optional(
            Type.Array(Type.String(), {
              uniqueItems: true,
              description:
                'Deprecated: use split_key instead. Column names for auto-assigning examples to splits',
            }),
          ),
          split_key: Type.Optional(
            Type.String({
              description:
                'Single column name containing split names (plain string or JSON list) per row',
            }),
          ),
          'flatten_keys[]': Type.Optional(
            Type.Array(Type.String(), {
              uniqueItems: true,
              description:
                'Column names whose object values should be flattened into their selected bucket',
            }),
          ),
          span_id_key: Type.Optional(
            Type.String({ description: 'Column name for span IDs to link examples back to spans' }),
          ),
          example_id_key: Type.Optional(
            Type.String({
              description:
                'Column name containing stable IDs for examples. When provided, examples with matching IDs are updated in place when their content changes.',
            }),
          ),
          file: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/examples',
    describeRoute({
      tags: ['datasets'],
      summary: 'Get examples from a dataset',
      operationId: 'getDatasetExamples',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatasetExamplesResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
          split: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'List of dataset split identifiers (GlobalIDs or names) to filter by',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id/examples',
    describeRoute({
      tags: ['datasets'],
      summary: 'Permanently delete examples from a dataset',
      description:
        'Permanently delete examples and all of their revisions from every version of the dataset. The experiment runs on these examples, their evaluations, their task and evaluator traces, and their experiment logs are deleted too. The dataset, its versions, its experiments, and its other examples are kept. This cannot be undone. Example IDs that are not in the dataset are skipped, so a repeated request succeeds. Wait for experiments on the dataset to finish first, because runs and traces that arrive after the request are kept.',
      operationId: 'deleteDatasetExamples',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset ID, no example IDs, or too many example IDs',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          example_ids: Type.Array(Type.String(), {
            maxItems: 100,
            description:
              'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/splits',
    describeRoute({
      tags: ['datasets'],
      summary: 'List dataset splits',
      operationId: 'listDatasetSplits',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDatasetSplitsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_identifier/splits',
    describeRoute({
      tags: ['datasets'],
      summary: 'Create a dataset split',
      operationId: 'createDatasetSplit',
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDatasetSplitResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset or example not found',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'A dataset split with the given name already exists',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateDatasetSplitRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Delete a dataset split',
      operationId: 'deleteDatasetSplit',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset or split not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset split ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
          split_id: Type.String({ description: 'The ID (GlobalID) of the dataset split.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    describeRoute({
      tags: ['datasets'],
      summary: 'Update a dataset split',
      operationId: 'updateDatasetSplit',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateDatasetSplitResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset, split, or example not found',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'A dataset split with the given name already exists',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dataset_identifier: Type.String({
            description: 'The dataset identifier: either dataset ID or dataset name.',
          }),
          split_id: Type.String({ description: 'The ID (GlobalID) of the dataset split.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateDatasetSplitRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/csv',
    describeRoute({
      tags: ['datasets'],
      summary: 'Download dataset examples as CSV file',
      operationId: 'getDatasetCsv',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl',
    describeRoute({
      tags: ['datasets'],
      summary: 'Download dataset examples as JSONL file',
      operationId: 'getDatasetJSONL',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset or version ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_ft',
    describeRoute({
      tags: ['datasets'],
      summary: 'Download dataset examples as OpenAI fine-tuning JSONL file',
      operationId: 'getDatasetJSONLOpenAIFineTuning',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset or version ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_evals',
    describeRoute({
      tags: ['datasets'],
      summary: 'Download dataset examples as OpenAI evals JSONL file',
      operationId: 'getDatasetJSONLOpenAIEvals',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid dataset or version ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          version_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'The ID of the dataset version (if omitted, returns data from the latest version)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_id/experiments',
    describeRoute({
      tags: ['experiments'],
      summary: 'List experiments by dataset',
      description: 'Retrieve a paginated list of experiments for the specified dataset.',
      operationId: 'listExperiments',
      responses: {
        '200': {
          description: 'Paginated list of experiments for the dataset',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListExperimentsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dataset_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded experiment ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_id/experiments',
    describeRoute({
      tags: ['experiments'],
      summary: 'Create experiment on a dataset',
      operationId: 'createExperiment',
      responses: {
        '200': {
          description: 'Experiment retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateExperimentResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Dataset or DatasetVersion not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dataset_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateExperimentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id',
    describeRoute({
      tags: ['experiments'],
      summary: 'Get experiment by ID',
      operationId: 'getExperiment',
      responses: {
        '200': {
          description: 'Experiment retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetExperimentResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id',
    describeRoute({
      tags: ['experiments'],
      summary: 'Delete experiment by ID',
      operationId: 'deleteExperiment',
      responses: {
        '204': { description: 'Experiment deleted successfully' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          delete_project: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/experiments/:experiment_id',
    describeRoute({
      tags: ['experiments'],
      summary: 'Update an experiment by ID',
      description:
        "Partially update an experiment's name, description, and/or metadata. Only the fields included in the request body are changed; omitted fields are left as-is. Patching an ephemeral experiment refreshes its last-update timestamp, which extends the window before it is swept away.",
      operationId: 'updateExperiment',
      responses: {
        '200': {
          description: 'Experiment updated successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateExperimentResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid experiment ID or request body',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateExperimentRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-runs',
    describeRoute({
      tags: ['experiments'],
      summary: 'Get incomplete runs for an experiment',
      description:
        'Get runs that need to be completed for this experiment.\n\nReturns all incomplete runs, including both missing runs (not yet attempted)\nand failed runs (attempted but have errors).\n\nArgs:\n    experiment_id: The ID of the experiment\n    cursor: Cursor for pagination\n    limit: Maximum number of results to return\n\nReturns:\n    Paginated list of incomplete runs grouped by dataset example,\n    with repetition numbers that need to be run',
      operationId: 'getIncompleteExperimentRuns',
      responses: {
        '200': {
          description: 'Incomplete runs retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIncompleteExperimentRunsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid cursor format',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/json',
    describeRoute({
      tags: ['experiments'],
      summary: 'Download experiment runs as a JSON file',
      operationId: 'getExperimentJSON',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/csv',
    describeRoute({
      tags: ['experiments'],
      summary: 'Download experiment runs as a CSV file',
      operationId: 'getExperimentCSV',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: {} },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/tags',
    describeRoute({
      tags: ['experiments'],
      summary: 'List the tags applied to an experiment',
      description:
        "List the tags currently pointing at this experiment. Tags are scoped to the experiment's dataset, so a tag appears here only while this experiment owns it.",
      operationId: 'listExperimentTags',
      responses: {
        '200': {
          description: 'The tags currently applied to the experiment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListExperimentTagsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid experiment ID',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ experiment_id: Type.String({ description: 'The ID of the experiment' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/tags',
    describeRoute({
      tags: ['experiments'],
      summary: 'Assign a tag to an experiment',
      description:
        "Assign a tag to an experiment. Tags are scoped to the experiment's dataset and each tag name points at a single experiment, so assigning a tag that another experiment on the same dataset owns atomically moves the tag to this experiment. Re-assigning a tag the experiment already owns is idempotent and replaces the description. Assigning the reserved 'baseline' tag makes this experiment the dataset's baseline; ephemeral experiments cannot become the baseline.",
      operationId: 'setExperimentTag',
      responses: {
        '200': {
          description: 'The tag as it now applies to the experiment',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetExperimentTagResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description:
            'Invalid experiment ID or request body, or the experiment is ephemeral and cannot be tagged as the baseline',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ experiment_id: Type.String({ description: 'The ID of the experiment' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetExperimentTagRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id/tags/:tag_identifier',
    describeRoute({
      tags: ['experiments'],
      summary: 'Remove a tag from an experiment',
      description:
        'Remove a tag, identified by its node ID or name, from the experiment that owns it. This operation is idempotent and never steals a tag from another experiment: if the experiment does not currently own the tag, the request is a no-op.',
      operationId: 'deleteExperimentTag',
      responses: {
        '204': { description: 'No content returned on successful tag removal' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid experiment ID or tag identifier',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          experiment_id: Type.String({ description: 'The ID of the experiment' }),
          tag_identifier: Type.String({ description: 'The node ID or name of the tag to remove' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/runs',
    describeRoute({
      tags: ['experiments'],
      summary: 'List runs for an experiment',
      description: 'Retrieve a paginated list of runs for an experiment',
      operationId: 'listExperimentRuns',
      responses: {
        '200': {
          description: 'Experiment runs retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListExperimentRunsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid cursor format',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded experiment run ID)',
            }),
          ),
          limit: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) > 0,
                    () => 'must be > 0',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              {
                description:
                  'The max number of experiment runs to return at a time. If not specified, returns all results.',
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/runs',
    describeRoute({
      tags: ['experiments'],
      summary: 'Create run for an experiment',
      operationId: 'createExperimentRun',
      responses: {
        '200': {
          description: 'Experiment run created successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateExperimentRunResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment or dataset example not found',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description:
            'Experiment run already exists with a successful result and cannot be updated',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateExperimentRunRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-evaluations',
    describeRoute({
      tags: ['experiments'],
      summary: 'Get incomplete evaluations for an experiment',
      description:
        'Get experiment runs that have incomplete evaluations.\n\nReturns runs with:\n- Missing evaluations (evaluator has not been run)\n- Failed evaluations (evaluator ran but has errors)\n\nArgs:\n    experiment_id: The ID of the experiment\n    evaluation_name: List of evaluation names to check (required, at least one)\n    cursor: Cursor for pagination\n    limit: Maximum number of results to return\n\nReturns:\n    Paginated list of runs with incomplete evaluations',
      operationId: 'getIncompleteExperimentEvaluations',
      responses: {
        '200': {
          description: 'Incomplete evaluations retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetIncompleteEvaluationsResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'No evaluator names provided',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Experiment not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid cursor format',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ experiment_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          evaluation_name: Type.Optional(
            Type.Array(Type.String(), { description: 'Evaluation names to check', default: [] }),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Cursor for pagination' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiment_evaluations',
    describeRoute({
      tags: ['experiments'],
      summary: 'Create or update evaluation for an experiment run',
      operationId: 'upsertExperimentEvaluation',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpsertExperimentEvaluationResponseBodySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Experiment run not found',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UpsertExperimentEvaluationRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/traces',
    describeRoute({
      tags: ['traces'],
      summary: 'List traces for a project',
      operationId: 'listProjectTraces',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetTracesResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'Inclusive lower bound on trace start time (ISO 8601)',
            }),
          ),
          end_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'Exclusive upper bound on trace start time (ISO 8601)',
            }),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('start_time'), Type.Literal('latency_ms')], {
              description: 'Sort field',
              default: 'start_time',
            }),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction',
              default: 'desc',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Pagination cursor returned by a previous request',
            }),
          ),
          include_spans: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          session_identifier: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
            }),
          ),
          error: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                Type.Null(),
              ],
              {
                description:
                  'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
                deprecated: true,
              },
            ),
          ),
          min_latency_ms: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              {
                description:
                  'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
                deprecated: true,
              },
            ),
          ),
          max_latency_ms: Type.Optional(
            Type.Union(
              [
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ],
              {
                description:
                  'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
                deprecated: true,
              },
            ),
          ),
          filter: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/traces',
    describeRoute({
      tags: ['traces'],
      summary: 'Delete traces from a project',
      description:
        'Delete traces from a project without deleting the project or its configuration. Only traces whose start time is within the required `[start_time, end_time)` interval are deleted. Associated spans are cascade deleted, and project sessions left with no remaining traces are also deleted. Naive datetimes are interpreted as UTC.',
      operationId: 'deleteProjectTraces',
      responses: {
        '204': { description: 'No content returned after the matching traces are deleted' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_time: Type.String({
            format: 'date-time',
            description: 'Required inclusive lower bound on trace start time (ISO 8601).',
          }),
          end_time: Type.String({
            format: 'date-time',
            description: 'Required exclusive upper bound on trace start time (ISO 8601).',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trace_annotations',
    describeRoute({
      tags: ['traces'],
      summary: 'Create trace annotations',
      operationId: 'annotateTraces',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnnotateTracesResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Trace not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnnotateTracesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trace_notes',
    describeRoute({
      tags: ['traces'],
      summary: 'Create a trace note',
      description:
        "Add a note annotation to a trace. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same trace. Callers may supply a non-empty `identifier` to upsert on (trace_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      operationId: 'createTraceNote',
      responses: {
        '200': {
          description: 'Trace note created successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTraceNoteResponseBodySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Trace not found',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateTraceNoteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/traces/transfer',
    describeRoute({
      tags: ['traces'],
      summary: 'Transfer traces to a project',
      description:
        'Move traces into a different project. This re-parents the traces rather than copying them, so they no longer appear under their original project. All traces must currently belong to the same source project.',
      operationId: 'transferTraces',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransferTracesResponseBodySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Destination project or trace not found',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Invalid request',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(TransferTracesRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/traces/:trace_identifier',
    describeRoute({
      tags: ['traces'],
      summary: 'Delete a trace by identifier',
      description:
        'Delete an entire trace by its identifier. The identifier can be either:\n1. A Relay node ID (base64-encoded)\n2. An OpenTelemetry trace_id (hex string)\n\nThis will permanently remove all spans in the trace and their associated data.',
      operationId: 'deleteTrace',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          trace_identifier: Type.String({
            description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans/otlpv1',
    describeRoute({
      tags: ['spans'],
      summary: 'Search spans with simple filters (no DSL)',
      description:
        'Return spans within a project filtered by time range. Supports cursor-based pagination.',
      operationId: 'spanSearch',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OtlpSpansResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Pagination cursor: the next_cursor of a previous response with the same sort',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('id'),
                Type.Literal('start_time'),
                Type.Literal('end_time'),
                Type.Literal('latency_ms'),
                Type.Literal('name'),
                Type.Literal('cumulative_llm_token_count_total'),
                Type.Literal('status_code'),
              ],
              {
                description:
                  "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
                default: 'id',
              },
            ),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction',
              default: 'desc',
            }),
          ),
          start_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'Inclusive lower bound time',
            }),
          ),
          end_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'Exclusive upper bound time',
            }),
          ),
          trace_id: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by one or more trace IDs',
            }),
          ),
          span_id: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by one or more span IDs',
            }),
          ),
          parent_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Filter by parent span ID. Use "null" to get root spans only.',
            }),
          ),
          name: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by span name(s)',
            }),
          ),
          status_code: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by status code(s). Values: OK, ERROR, UNSET',
            }),
          ),
          attribute: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans',
    describeRoute({
      tags: ['spans'],
      summary: 'List spans with simple filters (no DSL)',
      description:
        'Return spans within a project filtered by time range. Supports cursor-based pagination.',
      operationId: 'getSpans',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SpansResponseBodySchema)) },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Pagination cursor: the next_cursor of a previous response with the same sort',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('id'),
                Type.Literal('start_time'),
                Type.Literal('end_time'),
                Type.Literal('latency_ms'),
                Type.Literal('name'),
                Type.Literal('cumulative_llm_token_count_total'),
                Type.Literal('status_code'),
              ],
              {
                description:
                  "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
                default: 'id',
              },
            ),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: 'Sort direction',
              default: 'desc',
            }),
          ),
          start_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'Inclusive lower bound time',
            }),
          ),
          end_time: Type.Optional(
            Type.Union([Type.String({ format: 'date-time' }), Type.Null()], {
              description: 'Exclusive upper bound time',
            }),
          ),
          trace_id: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by one or more trace IDs',
            }),
          ),
          span_id: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by one or more span IDs',
            }),
          ),
          parent_id: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Filter by parent span ID. Use "null" to get root spans only.',
            }),
          ),
          name: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by span name(s)',
            }),
          ),
          span_kind: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
            }),
          ),
          status_code: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description: 'Filter by status code(s). Values: OK, ERROR, UNSET',
            }),
          ),
          attribute: Type.Optional(
            Type.Union([Type.Array(Type.String()), Type.Null()], {
              description:
                'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_identifier/spans',
    describeRoute({
      tags: ['spans'],
      summary: 'Create spans',
      description:
        'Submit spans to be inserted into a project. If any spans are invalid or duplicates, no spans will be inserted.',
      operationId: 'createSpans',
      responses: {
        '202': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSpansResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '503': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Span ingestion queue is at capacity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSpansRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/span_annotations',
    describeRoute({
      tags: ['spans'],
      summary: 'Create span annotations',
      operationId: 'annotateSpans',
      responses: {
        '200': {
          description: 'Span annotations inserted successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnnotateSpansResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Span not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnnotateSpansRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/span_notes',
    describeRoute({
      tags: ['spans'],
      summary: 'Create a span note',
      description:
        "Add a note annotation to a span. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same span. Callers may supply a non-empty `identifier` to upsert on (span_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      operationId: 'createSpanNote',
      responses: {
        '200': {
          description: 'Span note created successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSpanNoteResponseBodySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Span not found',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateSpanNoteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/spans/:span_identifier',
    describeRoute({
      tags: ['spans'],
      summary: 'Get a single span by span_identifier',
      description:
        'Fetch a single span by identifier. The identifier may be either a Global ID or an OpenTelemetry span_id. Returns the span in the same shape as the elements of the list-spans endpoint.',
      operationId: 'getSpan',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSpanResponseBodySchema)) },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          span_identifier: Type.String({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/spans/:span_identifier',
    describeRoute({
      tags: ['spans'],
      summary: 'Delete a span by span_identifier',
      description:
        'Delete a single span by identifier.\n\n        **Important**: This operation deletes ONLY the specified span itself and does NOT\n        delete its descendants/children. All child spans will remain in the trace and\n        become orphaned (their parent_id will point to a non-existent span).\n\n        Behavior:\n        - Deletes only the target span (preserves all descendant spans)\n        - If this was the last span in the trace, the trace record is also deleted\n        - If the deleted span had a parent, its cumulative metrics (error count, token counts)\n          are subtracted from all ancestor spans in the chain\n\n        **Note**: This operation is irreversible and may create orphaned spans.',
      operationId: 'deleteSpan',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          span_identifier: Type.String({
            description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts',
    describeRoute({
      tags: ['prompts'],
      summary: 'List all prompts',
      description:
        'Retrieve a paginated list of all prompts in the system. A prompt can have multiple versions.',
      operationId: 'getPrompts',
      responses: {
        '200': {
          description: 'A list of prompts with pagination information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPromptsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded prompt ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompts',
    describeRoute({
      tags: ['prompts'],
      summary: 'Create a new prompt',
      description:
        'Create a new prompt and its initial version. A prompt can have multiple versions.',
      operationId: 'postPromptVersion',
      responses: {
        '200': {
          description: 'The newly created prompt version',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePromptResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreatePromptRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/versions',
    describeRoute({
      tags: ['prompts'],
      summary: 'List prompt versions',
      description:
        'Retrieve all versions of a specific prompt with pagination support. Each prompt can have multiple versions with different configurations.',
      operationId: 'listPromptVersions',
      responses: {
        '200': {
          description: 'A list of prompt versions with pagination information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPromptVersionsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_identifier: Type.String({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded promptVersion ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompts/:prompt_identifier/versions',
    describeRoute({
      tags: ['prompts'],
      summary: 'Create prompt version',
      description: 'Create a new version for an existing prompt by identifier.',
      operationId: 'createPromptVersion',
      responses: {
        '201': {
          description: 'The created prompt version',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePromptVersionResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_identifier: Type.String({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreatePromptVersionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id',
    describeRoute({
      tags: ['prompts'],
      summary: 'Get prompt version by ID',
      description:
        'Retrieve a specific prompt version using its unique identifier. A prompt version contains the actual template and configuration.',
      operationId: 'getPromptVersionByPromptVersionId',
      responses: {
        '200': {
          description: 'The requested prompt version',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPromptResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/tags/:tag_name',
    describeRoute({
      tags: ['prompts'],
      summary: 'Get prompt version by tag',
      description:
        'Retrieve a specific prompt version using its tag name. Tags are used to identify specific versions of a prompt.',
      operationId: 'getPromptVersionByTagName',
      responses: {
        '200': {
          description: 'The prompt version with the specified tag',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPromptResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_identifier: Type.String({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
          tag_name: Type.String({ description: 'The tag of the prompt version' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/latest',
    describeRoute({
      tags: ['prompts'],
      summary: 'Get latest prompt version',
      description: 'Retrieve the most recent version of a specific prompt.',
      operationId: 'getPromptVersionLatest',
      responses: {
        '200': {
          description: 'The latest version of the specified prompt',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPromptResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_identifier: Type.String({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id/tags',
    describeRoute({
      tags: ['prompts'],
      summary: 'List prompt version tags',
      description:
        'Retrieve all tags associated with a specific prompt version. Tags are used to identify and categorize different versions of a prompt.',
      operationId: 'getPromptVersionTags',
      responses: {
        '200': {
          description: 'A list of tags associated with the prompt version',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPromptVersionTagsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (base64-encoded promptVersionTag ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompt_versions/:prompt_version_id/tags',
    describeRoute({
      tags: ['prompts'],
      summary: 'Add tag to prompt version',
      description:
        'Add a new tag to a specific prompt version. Tags help identify and categorize different versions of a prompt.',
      operationId: 'createPromptVersionTag',
      responses: {
        '204': { description: 'No content returned on successful tag creation' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PromptVersionTagDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompt_versions/:prompt_version_id/tags/:tag_name',
    describeRoute({
      tags: ['prompts'],
      summary: 'Delete a tag from a prompt version',
      description:
        'Delete a tag from a specific prompt version by tag name. The tag is resolved within the scope of the prompt linked to the version.',
      operationId: 'deletePromptVersionTag',
      responses: {
        '204': { description: 'No content returned on successful tag deletion' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
          tag_name: Type.String({ description: 'The name of the tag to delete.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompts/:prompt_identifier',
    describeRoute({
      tags: ['prompts'],
      summary: 'Delete a prompt',
      description:
        'Delete a prompt and all its versions, tags, and labels by identifier. Returns 409 if one or more LLM evaluators use the prompt.',
      operationId: 'deletePrompt',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Prompt is in use by one or more LLM evaluators',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_identifier: Type.String({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/prompts/:prompt_identifier',
    describeRoute({
      tags: ['prompts'],
      summary: 'Update prompt metadata',
      description: "Update a prompt's description and metadata by identifier.",
      operationId: 'patchPrompt',
      responses: {
        '200': {
          description: 'The updated prompt',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PatchPromptResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          prompt_identifier: Type.String({
            description: 'The identifier of the prompt, i.e. name or ID.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchPromptRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    describeRoute({
      tags: ['projects'],
      summary: 'List all projects',
      description: 'Retrieve a paginated list of all projects in the system.',
      operationId: 'getProjects',
      responses: {
        '200': {
          description: 'A list of projects with pagination information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (project ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_experiment_projects: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_dataset_evaluator_projects: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          name_contains: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Return only projects whose name contains this substring (case-insensitive).',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    describeRoute({
      tags: ['projects'],
      summary: 'Create a new project',
      description: 'Create a new project with the specified configuration.',
      operationId: 'createProject',
      responses: {
        '200': {
          description: 'The newly created project',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateProjectResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Conflict',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateProjectRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier',
    describeRoute({
      tags: ['projects'],
      summary: 'Get project by ID or name',
      description:
        'Retrieve a specific project using its unique identifier: either project ID or project name. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      operationId: 'getProject',
      responses: {
        '200': {
          description: 'The requested project',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetProjectResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier',
    describeRoute({
      tags: ['projects'],
      summary: 'Update a project by ID or name',
      description:
        'Update an existing project with new configuration. Project names cannot be changed. The project identifier is either project ID or project name. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      operationId: 'updateProject',
      responses: {
        '200': {
          description: 'The updated project',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateProjectResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateProjectRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier',
    describeRoute({
      tags: ['projects'],
      summary: 'Delete a project by ID or name',
      description:
        'Delete an existing project and all its associated data. The project identifier is either project ID or project name. The default project cannot be deleted. Note: When using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
      operationId: 'deleteProject',
      responses: {
        '204': { description: 'No content returned on successful deletion' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description:
              'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_identifier/retention',
    describeRoute({
      tags: ['projects'],
      summary: "Set a project's trace retention policy",
      description:
        'Assign an existing trace retention policy to a project, or reset the project to the default policy with a null `policy_id`. Retention policies are standalone, reusable entities: this endpoint only changes which policy the project points at, and never creates, edits, or deletes a policy.',
      operationId: 'setProjectRetentionPolicy',
      responses: {
        '200': {
          description: "The project's retention policy assignment",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetProjectRetentionPolicyResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetProjectRetentionPolicyRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/model_providers',
    describeRoute({
      tags: ['model_providers'],
      summary: 'List built-in model provider families',
      description:
        'Retrieve the built-in model provider families available to this deployment. Built-in families are a fixed enum rather than stored records, so this list is not paginated; it is narrowed by the PHOENIX_ALLOWED_PROVIDERS environment variable when that is set. User-defined providers are listed separately by `GET /v1/custom_model_providers`.',
      operationId: 'getModelProviders',
      responses: {
        '200': {
          description: 'A list of built-in model provider families',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetModelProvidersResponseBodySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/custom_model_providers',
    describeRoute({
      tags: ['model_providers'],
      summary: 'List custom model providers',
      description:
        'Retrieve a paginated list of user-defined custom model providers. Encrypted provider credentials are never returned. Built-in provider families are listed separately by `GET /v1/model_providers`.',
      operationId: 'getCustomModelProviders',
      responses: {
        '200': {
          description: 'A list of custom model providers with pagination information',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCustomModelProvidersResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (custom provider ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sessions/:session_identifier',
    describeRoute({
      tags: ['sessions'],
      summary: 'Get session by ID or session_id',
      operationId: 'getSession',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSessionResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          session_identifier: Type.String({
            description:
              'The session identifier: either a GlobalID or user-provided session_id string.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sessions/:session_identifier',
    describeRoute({
      tags: ['sessions'],
      summary: 'Delete a session by identifier',
      description:
        'Delete a session by its identifier. The identifier can be either:\n1. A global ID (base64-encoded)\n2. A user-provided session_id string\n\nThis will permanently remove the session and all associated traces, spans, and annotations via cascade delete.',
      operationId: 'deleteSession',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          session_identifier: Type.String({
            description:
              'The session identifier: either a GlobalID or user-provided session_id string.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sessions/delete',
    describeRoute({
      tags: ['sessions'],
      summary: 'Bulk delete sessions',
      description:
        'Delete multiple sessions by their identifiers (GlobalIDs or session_id strings). All identifiers in a single request must be the same type. Non-existent IDs are silently skipped. All associated traces, spans, and annotations are cascade deleted.',
      operationId: 'deleteSessions',
      responses: {
        '204': { description: 'Successful Response' },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(DeleteSessionsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/sessions',
    describeRoute({
      tags: ['sessions'],
      summary: 'List sessions for a project',
      operationId: 'listProjectSessions',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSessionsResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_identifier: Type.String({
            description: 'The project identifier: either project ID or project name.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (session ID)',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
              description: "Sort order by ID: 'asc' (ascending) or 'desc' (descending).",
              default: 'asc',
            }),
          ),
          filter: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description:
                'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/session_annotations',
    describeRoute({
      tags: ['sessions'],
      summary: 'Create session annotations',
      operationId: 'annotateSessions',
      responses: {
        '200': {
          description: 'Session annotations inserted successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnnotateSessionsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Session not found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnnotateSessionsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/session_notes',
    describeRoute({
      tags: ['sessions'],
      summary: 'Create a session note',
      description:
        "Add a note annotation to a session. By default each call appends a new note with an auto-generated UUIDv4 identifier, so multiple notes accumulate on the same session. Callers may supply a non-empty `identifier` to upsert on (session_id, name='note', identifier) — repeated calls with the same identifier overwrite the existing note, matching the semantics of structured annotations.",
      operationId: 'createSessionNote',
      responses: {
        '200': {
          description: 'Session note created successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateSessionNoteResponseBodySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Session not found',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateSessionNoteRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/document_annotations',
    describeRoute({
      tags: ['spans'],
      summary: 'Create span document annotations',
      operationId: 'annotateSpanDocuments',
      responses: {
        '200': {
          description: 'Span document annotation inserted successfully',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AnnotateSpanDocumentsResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Span not found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Invalid request - non-empty identifier not supported',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sync: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnnotateSpanDocumentsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user',
    describeRoute({
      tags: ['users'],
      summary: 'Get the authenticated user',
      description:
        'Returns the profile of the currently authenticated user. When authentication is disabled, returns an anonymous user representation.',
      operationId: 'getViewer',
      responses: {
        '200': {
          description: "The authenticated user's profile.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetViewerResponseBodySchema)),
            },
          },
        },
        '401': {
          description: 'User not found.',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    describeRoute({
      tags: ['users'],
      summary: 'List all users',
      description: 'Retrieve a paginated list of all users in the system.',
      operationId: 'getUsers',
      responses: {
        '200': {
          description: 'A list of users.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetUsersResponseBodySchema)),
            },
          },
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Cursor for pagination (base64-encoded user ID)' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) > 0,
                () => 'must be > 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users',
    describeRoute({
      tags: ['users'],
      summary: 'Create a new user',
      description: 'Create a new user with the specified configuration.',
      operationId: 'createUser',
      responses: {
        '201': {
          description: 'The newly created user.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateUserResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Role not found.',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '409': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Username or email already exists.',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:user_id',
    describeRoute({
      tags: ['users'],
      summary: 'Delete a user by ID',
      description: 'Delete an existing user by their unique GlobalID.',
      operationId: 'deleteUser',
      responses: {
        '204': { description: 'No content returned on successful deletion.' },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Cannot delete the default admin or system user',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'User not found.',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String({ description: "The GlobalID of the user (e.g. 'VXNlcjox')." }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/secrets',
    describeRoute({
      tags: ['secrets'],
      summary: 'Upsert or delete secrets',
      description:
        'Atomically upsert or delete a batch of secrets. Entries with a non-null `value` are created or updated; entries with `value: null` are deleted. The `value` field is required for every entry, and omitting it returns 422. When the same key appears more than once, the last occurrence wins. Deleting a non-existent key succeeds silently. Secret values are never returned in the response.',
      operationId: 'upsertOrDeleteSecrets',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResponseBodyUpsertOrDeleteSecretsResultSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '507': {
          description: 'Insufficient Storage',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(UpsertOrDeleteSecretsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/api_keys',
    describeRoute({
      tags: ['api_keys'],
      summary: "List the authenticated user's API keys",
      description:
        'Retrieve the API keys belonging to the currently authenticated user. The keys themselves are not recoverable and are never included in the response.',
      operationId: 'getUserApiKeys',
      responses: {
        '200': {
          description: "The authenticated user's API keys.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetApiKeysResponseBodySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user/api_keys',
    describeRoute({
      tags: ['api_keys'],
      summary: 'Create an API key for the authenticated user',
      description:
        "Create a personal API key for the currently authenticated user. The key inherits the user's role, so it grants no more access than the user already has. Creation requires an access-token session; API keys cannot mint replacement keys. The response contains the key itself, which is shown only once and cannot be retrieved afterwards.",
      operationId: 'createUserApiKey',
      responses: {
        '201': {
          description: 'The newly created API key, including the key itself.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateApiKeyResponseBodySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '507': {
          description: 'Insufficient Storage',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateApiKeyRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/api_keys',
    describeRoute({
      tags: ['api_keys'],
      summary: 'List all user API keys',
      description:
        'Retrieve API keys belonging to human users across the organization. System API keys are excluded. Restricted to admins.',
      operationId: 'getAllUserApiKeys',
      responses: {
        '200': {
          description: 'A paginated list of user API keys and their owners.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAllUserApiKeysResponseBodySchema)),
            },
          },
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], {
              description: 'Cursor for pagination (a UserApiKey GlobalID).',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user/api_keys/:api_key_id',
    describeRoute({
      tags: ['api_keys'],
      summary: 'Delete a user API key',
      description:
        'Permanently revoke a user API key. Users can revoke their own keys, and admins can revoke keys belonging to other users. The key stops working immediately.',
      operationId: 'deleteUserApiKey',
      responses: {
        '204': { description: 'No content returned on successful deletion.' },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'API key not found.',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ api_key_id: Type.String({ description: 'The GlobalID of the API key.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/system/api_keys',
    describeRoute({
      tags: ['api_keys'],
      summary: 'List system API keys',
      description:
        'Retrieve all system API keys. System keys belong to the system user rather than to any human, so this endpoint is restricted to admins. The keys themselves are not recoverable and are never included in the response.',
      operationId: 'getSystemApiKeys',
      responses: {
        '200': {
          description: 'The system API keys.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetApiKeysResponseBodySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/system/api_keys',
    describeRoute({
      tags: ['api_keys'],
      summary: 'Create a system API key',
      description:
        'Create a system API key. System keys belong to the system user rather than to any human, so this endpoint is restricted to admins. Creation requires an admin access-token session or the configured admin secret; API keys cannot mint keys. The response contains the key itself, which is shown only once and cannot be retrieved afterwards.',
      operationId: 'createSystemApiKey',
      responses: {
        '201': {
          description: 'The newly created system API key, including the key itself.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateApiKeyResponseBodySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '507': {
          description: 'Insufficient Storage',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateApiKeyRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/system/api_keys/:api_key_id',
    describeRoute({
      tags: ['api_keys'],
      summary: 'Delete a system API key',
      description:
        'Permanently revoke a system API key. The key stops working immediately. Restricted to admins.',
      operationId: 'deleteSystemApiKey',
      responses: {
        '204': { description: 'No content returned on successful deletion.' },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'System API key not found.',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          api_key_id: Type.String({ description: 'The GlobalID of the system API key.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/completions',
    describeRoute({
      tags: ['chat_completions'],
      summary: 'OpenAI-compatible chat completions',
      description:
        "Creates a chat completion using the OpenAI wire format, proxying to the selected provider with credentials resolved on the server (secret store first, environment second) — callers never handle provider API keys. Model must be '{provider}:{model_name}' for a built-in provider (one of anthropic, aws, azure_openai, cerebras, deepseek, fireworks, google, groq, meta, minimax, moonshot, ollama, openai, perplexity, together, xai, zai) or 'custom:{provider_id}:{model_name}' for a stored custom provider, e.g. 'openai:gpt-4o' or 'anthropic:claude-sonnet-4-5'. Set `stream: true` for server-sent events of `chat.completion.chunk` payloads terminated by `data: [DONE]`. Tool calling is not supported.\n\n**Phoenix is not an AI gateway.** The same server also takes on trace ingestion traffic, so routing production LLM calls through it competes with ingestion. Use this endpoint only to quickly try out different models in non-production environments.",
      operationId: 'createChatCompletion',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ChatCompletionSchema)) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatCompletionErrorResponseSchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatCompletionErrorResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatCompletionErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateChatCompletionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions',
    describeRoute({
      tags: ['chat'],
      summary: 'List Sessions',
      description: "List the viewer's persisted sessions, most recently active first.",
      operationId: 'listAgentSessions',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAgentSessionsResponseBodySchema)),
            },
          },
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Opaque pagination cursor.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions',
    describeRoute({
      tags: ['chat'],
      summary: 'Create Session',
      description: 'Create a persisted agent session owned by the requesting user.',
      operationId: 'createAgentSession',
      responses: {
        '201': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateAgentSessionResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
        '507': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Insufficient Storage',
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateAgentSessionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions/:session_id',
    describeRoute({
      tags: ['chat'],
      summary: 'Get Session',
      description: "Retrieve an owned session's metadata.",
      operationId: 'getAgentSession',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAgentSessionResponseBodySchema)),
            },
          },
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agent_sessions/:session_id',
    describeRoute({
      tags: ['chat'],
      summary: 'Patch Session',
      description: "Update a persisted session's mutable fields.",
      operationId: 'patchAgentSession',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PatchAgentSessionResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          description:
            "The request conflicts with the session's current state; the body's ``code`` field says how.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentSessionConflictErrorSchema)),
            },
          },
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
        '507': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Insufficient Storage',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchAgentSessionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions/:session_id/messages',
    describeRoute({
      tags: ['chat'],
      summary: 'List Session Messages',
      description: "Page through an owned session's persisted transcript, oldest first.",
      operationId: 'listAgentSessionMessages',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAgentSessionMessagesResponseBodySchema)),
            },
          },
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '422': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unprocessable Entity',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.Union([Type.String(), Type.Null()], { description: 'Opaque pagination cursor.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) > 0,
                  () => 'must be > 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/compact',
    describeRoute({
      tags: ['chat'],
      summary: 'Compact Agent Session',
      operationId: 'compactAgentSession',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CompactAgentSessionResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          description:
            "The request conflicts with the session's current state; the body's ``code`` field says how.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentSessionConflictErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '502': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Gateway',
        },
        '507': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Insufficient Storage',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator('json', toStandardSchemaV1(CompactAgentSessionRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_outputs',
    describeRoute({
      tags: ['chat'],
      summary: 'Submit Agent Session Tool Outputs',
      description: "Persist resolved client tool outputs for the session's open turn.",
      operationId: 'submitAgentSessionToolOutputs',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubmitAgentSessionToolOutputsResponseBodySchema)),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          description:
            "The request conflicts with the session's current state; the body's ``code`` field says how.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentSessionConflictErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '507': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Insufficient Storage',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SubmitAgentSessionToolOutputsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_approvals',
    describeRoute({
      tags: ['chat'],
      summary: 'Submit Agent Session Tool Approvals',
      description: "Persist answered tool approvals for the session's open turn.",
      operationId: 'submitAgentSessionToolApprovals',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(SubmitAgentSessionToolApprovalsResponseBodySchema),
              ),
            },
          },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          description:
            "The request conflicts with the session's current state; the body's ``code`` field says how.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentSessionConflictErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '507': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Insufficient Storage',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator('json', toStandardSchemaV1(SubmitAgentSessionToolApprovalsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/chat',
    describeRoute({
      tags: ['chat'],
      summary: 'Chat',
      operationId: 'agentSessionChat',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '400': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Unauthorized',
        },
        '403': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Forbidden',
        },
        '404': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Not Found',
        },
        '409': {
          description:
            "The request conflicts with the session's current state; the body's ``code`` field says how.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentSessionConflictErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HTTPValidationErrorSchema)) },
          },
        },
        '507': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Insufficient Storage',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ChatRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
