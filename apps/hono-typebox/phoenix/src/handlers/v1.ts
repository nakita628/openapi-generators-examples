import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AnnotateSessionsRequestBodySchema,
  AnnotateSpanDocumentsRequestBodySchema,
  AnnotateSpansRequestBodySchema,
  AnnotateTracesRequestBodySchema,
  ChatRequestBodySchema,
  CompactAgentSessionRequestBodySchema,
  CreateAgentSessionRequestBodySchema,
  CreateAnnotationConfigDataSchema,
  CreateApiKeyRequestBodySchema,
  CreateChatCompletionRequestBodySchema,
  CreateDatasetLabelRequestBodySchema,
  CreateDatasetSplitRequestBodySchema,
  CreateExperimentRequestBodySchema,
  CreateExperimentRunRequestBodySchema,
  CreateProjectRequestBodySchema,
  CreatePromptRequestBodySchema,
  CreatePromptVersionRequestBodySchema,
  CreateSessionNoteRequestBodySchema,
  CreateSpanNoteRequestBodySchema,
  CreateSpansRequestBodySchema,
  CreateTraceNoteRequestBodySchema,
  CreateUserRequestBodySchema,
  DeleteSessionsRequestBodySchema,
  PatchAgentSessionRequestBodySchema,
  PatchPromptRequestBodySchema,
  PromptVersionTagDataSchema,
  SetDatasetLabelsRequestBodySchema,
  SetExperimentTagRequestBodySchema,
  SetProjectAnnotationConfigsRequestBodySchema,
  SetProjectRetentionPolicyRequestBodySchema,
  SubmitAgentSessionToolApprovalsRequestBodySchema,
  SubmitAgentSessionToolOutputsRequestBodySchema,
  TransferTracesRequestBodySchema,
  UpdateDatasetLabelRequestBodySchema,
  UpdateDatasetSplitRequestBodySchema,
  UpdateExperimentRequestBodySchema,
  UpdateProjectRequestBodySchema,
  UpsertExperimentEvaluationRequestBodySchema,
  UpsertOrDeleteSecretsRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/annotation_configs',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/annotation_configs', tbValidator('json', CreateAnnotationConfigDataSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/annotation_configs/:config_identifier',
    tbValidator(
      'param',
      Type.Object({
        config_identifier: Type.String({
          description: 'ID or name of the annotation configuration',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/annotation_configs/:config_id',
    tbValidator(
      'param',
      Type.Object({
        config_id: Type.String({ description: 'ID of the annotation configuration' }),
      }),
    ),
    tbValidator('json', CreateAnnotationConfigDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/annotation_configs/:config_id',
    tbValidator(
      'param',
      Type.Object({
        config_id: Type.String({ description: 'ID of the annotation configuration' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/annotation_configs',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
      }),
    ),
    tbValidator('json', SetProjectAnnotationConfigsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
        config_identifier: Type.String({
          description: 'The annotation configuration identifier: either ID or name.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
        config_identifier: Type.String({
          description: 'The annotation configuration identifier: either ID or name.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/span_annotations',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/span_annotations',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/trace_annotations',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/trace_annotations',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/session_annotations',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/session_annotations',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset_labels',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataset_labels', tbValidator('json', CreateDatasetLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset_labels/:label_id',
    tbValidator(
      'param',
      Type.Object({ label_id: Type.String({ description: 'The ID of the dataset label' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dataset_labels/:label_id',
    tbValidator(
      'param',
      Type.Object({ label_id: Type.String({ description: 'The ID of the dataset label' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dataset_labels/:label_id',
    tbValidator(
      'param',
      Type.Object({ label_id: Type.String({ description: 'The ID of the dataset label' }) }),
    ),
    tbValidator('json', UpdateDatasetLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/labels',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        }),
      }),
    ),
    tbValidator('json', SetDatasetLabelsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        }),
        label_id: Type.String({ description: 'The ID of the dataset label to apply' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        }),
        label_id: Type.String({ description: 'The ID of the dataset label to remove' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset to delete.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/versions',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/upload',
    tbValidator(
      'query',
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
    tbValidator(
      'json',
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
    tbValidator(
      'form',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/examples',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id/examples',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        example_ids: Type.Array(Type.String(), {
          maxItems: 100,
          description:
            'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/splits',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either dataset ID or dataset name.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_identifier/splits',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either dataset ID or dataset name.',
        }),
      }),
    ),
    tbValidator('json', CreateDatasetSplitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either dataset ID or dataset name.',
        }),
        split_id: Type.String({ description: 'The ID (GlobalID) of the dataset split.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    tbValidator(
      'param',
      Type.Object({
        dataset_identifier: Type.String({
          description: 'The dataset identifier: either dataset ID or dataset name.',
        }),
        split_id: Type.String({ description: 'The ID (GlobalID) of the dataset split.' }),
      }),
    ),
    tbValidator('json', UpdateDatasetSplitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/csv',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_ft',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_evals',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ description: 'The ID of the dataset' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version_id: Type.Optional(
          Type.Union([Type.String(), Type.Null()], {
            description:
              'The ID of the dataset version (if omitted, returns data from the latest version)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_id/experiments',
    tbValidator('param', Type.Object({ dataset_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_id/experiments',
    tbValidator('param', Type.Object({ dataset_id: Type.String() })),
    tbValidator('json', CreateExperimentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/experiments/:experiment_id',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    tbValidator('json', UpdateExperimentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-runs',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/json',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/csv',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/tags',
    tbValidator(
      'param',
      Type.Object({ experiment_id: Type.String({ description: 'The ID of the experiment' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/tags',
    tbValidator(
      'param',
      Type.Object({ experiment_id: Type.String({ description: 'The ID of the experiment' }) }),
    ),
    tbValidator('json', SetExperimentTagRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id/tags/:tag_identifier',
    tbValidator(
      'param',
      Type.Object({
        experiment_id: Type.String({ description: 'The ID of the experiment' }),
        tag_identifier: Type.String({ description: 'The node ID or name of the tag to remove' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/runs',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/runs',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    tbValidator('json', CreateExperimentRunRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-evaluations',
    tbValidator('param', Type.Object({ experiment_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiment_evaluations',
    tbValidator('json', UpsertExperimentEvaluationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/traces',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/traces',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trace_annotations',
    tbValidator(
      'query',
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
    tbValidator('json', AnnotateTracesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/trace_notes', tbValidator('json', CreateTraceNoteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces/transfer', tbValidator('json', TransferTracesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/traces/:trace_identifier',
    tbValidator(
      'param',
      Type.Object({
        trace_identifier: Type.String({
          description: 'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans/otlpv1',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_identifier/spans',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator('json', CreateSpansRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/span_annotations',
    tbValidator(
      'query',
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
    tbValidator('json', AnnotateSpansRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/span_notes', tbValidator('json', CreateSpanNoteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/spans/:span_identifier',
    tbValidator(
      'param',
      Type.Object({
        span_identifier: Type.String({
          description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/spans/:span_identifier',
    tbValidator(
      'param',
      Type.Object({
        span_identifier: Type.String({
          description: 'The span identifier: either a Global ID or OpenTelemetry span_id',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/prompts', tbValidator('json', CreatePromptRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/prompts/:prompt_identifier/versions',
    tbValidator(
      'param',
      Type.Object({
        prompt_identifier: Type.String({
          description: 'The identifier of the prompt, i.e. name or ID.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompts/:prompt_identifier/versions',
    tbValidator(
      'param',
      Type.Object({
        prompt_identifier: Type.String({
          description: 'The identifier of the prompt, i.e. name or ID.',
        }),
      }),
    ),
    tbValidator('json', CreatePromptVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id',
    tbValidator(
      'param',
      Type.Object({
        prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/tags/:tag_name',
    tbValidator(
      'param',
      Type.Object({
        prompt_identifier: Type.String({
          description: 'The identifier of the prompt, i.e. name or ID.',
        }),
        tag_name: Type.String({ description: 'The tag of the prompt version' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/latest',
    tbValidator(
      'param',
      Type.Object({
        prompt_identifier: Type.String({
          description: 'The identifier of the prompt, i.e. name or ID.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id/tags',
    tbValidator(
      'param',
      Type.Object({
        prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompt_versions/:prompt_version_id/tags',
    tbValidator(
      'param',
      Type.Object({
        prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
      }),
    ),
    tbValidator('json', PromptVersionTagDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompt_versions/:prompt_version_id/tags/:tag_name',
    tbValidator(
      'param',
      Type.Object({
        prompt_version_id: Type.String({ description: 'The ID of the prompt version.' }),
        tag_name: Type.String({ description: 'The name of the tag to delete.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompts/:prompt_identifier',
    tbValidator(
      'param',
      Type.Object({
        prompt_identifier: Type.String({
          description: 'The identifier of the prompt, i.e. name or ID.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/prompts/:prompt_identifier',
    tbValidator(
      'param',
      Type.Object({
        prompt_identifier: Type.String({
          description: 'The identifier of the prompt, i.e. name or ID.',
        }),
      }),
    ),
    tbValidator('json', PatchPromptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/projects', tbValidator('json', CreateProjectRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_identifier',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    tbValidator('json', UpdateProjectRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description:
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_identifier/retention',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
      }),
    ),
    tbValidator('json', SetProjectRetentionPolicyRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/model_providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/custom_model_providers',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sessions/:session_identifier',
    tbValidator(
      'param',
      Type.Object({
        session_identifier: Type.String({
          description:
            'The session identifier: either a GlobalID or user-provided session_id string.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sessions/:session_identifier',
    tbValidator(
      'param',
      Type.Object({
        session_identifier: Type.String({
          description:
            'The session identifier: either a GlobalID or user-provided session_id string.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sessions/delete', tbValidator('json', DeleteSessionsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_identifier/sessions',
    tbValidator(
      'param',
      Type.Object({
        project_identifier: Type.String({
          description: 'The project identifier: either project ID or project name.',
        }),
      }),
    ),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/session_annotations',
    tbValidator(
      'query',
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
    tbValidator('json', AnnotateSessionsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/session_notes', tbValidator('json', CreateSessionNoteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/document_annotations',
    tbValidator(
      'query',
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
    tbValidator('json', AnnotateSpanDocumentsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users', tbValidator('json', CreateUserRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String({ description: "The GlobalID of the user (e.g. 'VXNlcjox')." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/secrets', tbValidator('json', UpsertOrDeleteSecretsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/user/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/v1/user/api_keys', tbValidator('json', CreateApiKeyRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/api_keys',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user/api_keys/:api_key_id',
    tbValidator(
      'param',
      Type.Object({ api_key_id: Type.String({ description: 'The GlobalID of the API key.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/system/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/v1/system/api_keys', tbValidator('json', CreateApiKeyRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/system/api_keys/:api_key_id',
    tbValidator(
      'param',
      Type.Object({
        api_key_id: Type.String({ description: 'The GlobalID of the system API key.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/completions',
    tbValidator('json', CreateChatCompletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agent_sessions', tbValidator('json', CreateAgentSessionRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/agent_sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agent_sessions/:session_id',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator('json', PatchAgentSessionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions/:session_id/messages',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/compact',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator('json', CompactAgentSessionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_outputs',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator('json', SubmitAgentSessionToolOutputsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_approvals',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator('json', SubmitAgentSessionToolApprovalsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/chat',
    tbValidator('param', Type.Object({ session_id: Type.String() })),
    tbValidator('json', ChatRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
