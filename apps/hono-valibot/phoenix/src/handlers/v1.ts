import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded annotation config ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('Maximum number of configs to return'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/annotation_configs', sValidator('json', CreateAnnotationConfigDataSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/annotation_configs/:config_identifier',
    sValidator(
      'param',
      v.object({
        config_identifier: v.pipe(
          v.string(),
          v.description('ID or name of the annotation configuration'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/annotation_configs/:config_id',
    sValidator(
      'param',
      v.object({
        config_id: v.pipe(v.string(), v.description('ID of the annotation configuration')),
      }),
    ),
    sValidator('json', CreateAnnotationConfigDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/annotation_configs/:config_id',
    sValidator(
      'param',
      v.object({
        config_id: v.pipe(v.string(), v.description('ID of the annotation configuration')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/annotation_configs',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded annotation config ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('Maximum number of configs to return'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
      }),
    ),
    sValidator('json', SetProjectAnnotationConfigsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        config_identifier: v.pipe(
          v.string(),
          v.description('The annotation configuration identifier: either ID or name.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
        config_identifier: v.pipe(
          v.string(),
          v.description('The annotation configuration identifier: either ID or name.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/span_annotations',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        span_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.minCodePoints(1))),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
            ),
          ),
        ),
        include_annotation_names: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
          ),
        ),
        exclude_annotation_names: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Optional list of annotation names to exclude from results.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('A cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(10000),
            ),
            '10',
          ),
          v.description('The maximum number of annotations to return in a single request'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/span_annotations',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            ),
          ),
        ),
        annotator_kind: v.optional(
          v.pipe(
            v.union([
              v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        delete_all: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/trace_annotations',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        trace_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.minCodePoints(1))),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
            ),
          ),
        ),
        include_annotation_names: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
          ),
        ),
        exclude_annotation_names: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Optional list of annotation names to exclude from results.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('A cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(10000),
            ),
            '10',
          ),
          v.description('The maximum number of annotations to return in a single request'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/trace_annotations',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            ),
          ),
        ),
        annotator_kind: v.optional(
          v.pipe(
            v.union([
              v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        delete_all: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/session_annotations',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        session_ids: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.minCodePoints(1))),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
            ),
          ),
        ),
        include_annotation_names: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
            ),
          ),
        ),
        exclude_annotation_names: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Optional list of annotation names to exclude from results.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('A cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(10000),
            ),
            '10',
          ),
          v.description('The maximum number of annotations to return in a single request'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/session_annotations',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        name: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
            ),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
            ),
          ),
        ),
        annotator_kind: v.optional(
          v.pipe(
            v.union([
              v.picklist(['LLM', 'CODE', 'HUMAN', 'DECISION', 'AGENT']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
            ),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
            ),
          ),
        ),
        delete_all: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset_labels',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (a dataset label GlobalID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of dataset labels to return at a time.'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataset_labels', sValidator('json', CreateDatasetLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset_labels/:label_id',
    sValidator(
      'param',
      v.object({ label_id: v.pipe(v.string(), v.description('The ID of the dataset label')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dataset_labels/:label_id',
    sValidator(
      'param',
      v.object({ label_id: v.pipe(v.string(), v.description('The ID of the dataset label')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dataset_labels/:label_id',
    sValidator(
      'param',
      v.object({ label_id: v.pipe(v.string(), v.description('The ID of the dataset label')) }),
    ),
    sValidator('json', UpdateDatasetLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/labels',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
      }),
    ),
    sValidator('json', SetDatasetLabelsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
        label_id: v.pipe(v.string(), v.description('The ID of the dataset label to apply')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either the dataset ID (GlobalID) or its name.'),
        ),
        label_id: v.pipe(v.string(), v.description('The ID of the dataset label to remove')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('An optional dataset name to filter by'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '10',
          ),
          v.description('The max number of datasets to return at a time.'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset to delete.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/versions',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '10',
          ),
          v.description('The max number of dataset versions to return at a time'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/upload',
    sValidator(
      'query',
      v.object({
        sync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If true, fulfill request synchronously and return JSON containing dataset_id.',
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        action: v.optional(v.picklist(['create', 'append', 'update'])),
        name: v.string(),
        description: v.optional(v.string()),
        inputs: v.array(v.object({})),
        outputs: v.optional(v.array(v.object({}))),
        metadata: v.optional(v.array(v.object({}))),
        splits: v.optional(
          v.pipe(
            v.array(v.union([v.string(), v.array(v.string()), v.null()])),
            v.description('Split per example: string, string array, or null'),
          ),
        ),
        span_ids: v.optional(
          v.pipe(
            v.array(v.union([v.string(), v.null()])),
            v.description('Span IDs to link examples back to spans'),
          ),
        ),
        example_ids: v.optional(
          v.pipe(
            v.array(v.union([v.string(), v.null()])),
            v.description(
              "Optional example ID per example. If provided, it is used as the example's stable public ID.",
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        action: v.optional(v.picklist(['create', 'append', 'update'])),
        name: v.string(),
        description: v.optional(v.string()),
        'input_keys[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        'output_keys[]': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
        'metadata_keys[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'split_keys[]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Deprecated: use split_key instead. Column names for auto-assigning examples to splits',
            ),
          ),
        ),
        split_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Single column name containing split names (plain string or JSON list) per row',
            ),
          ),
        ),
        'flatten_keys[]': v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description(
              'Column names whose object values should be flattened into their selected bucket',
            ),
          ),
        ),
        span_id_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Column name for span IDs to link examples back to spans'),
          ),
        ),
        example_id_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Column name containing stable IDs for examples. When provided, examples with matching IDs are updated in place when their content changes.',
            ),
          ),
        ),
        file: v.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/examples',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version_id: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
          split: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('List of dataset split identifiers (GlobalIDs or names) to filter by'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id/examples',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.object({
        example_ids: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
          v.description(
            'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/splits',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.description('The max number of dataset splits to return at a time.'),
          v.metadata({ default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_identifier/splits',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
      }),
    ),
    sValidator('json', CreateDatasetSplitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
        split_id: v.pipe(v.string(), v.description('The ID (GlobalID) of the dataset split.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    sValidator(
      'param',
      v.object({
        dataset_identifier: v.pipe(
          v.string(),
          v.description('The dataset identifier: either dataset ID or dataset name.'),
        ),
        split_id: v.pipe(v.string(), v.description('The ID (GlobalID) of the dataset split.')),
      }),
    ),
    sValidator('json', UpdateDatasetSplitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/csv',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version_id: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version_id: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_ft',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version_id: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_evals',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.description('The ID of the dataset')) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version_id: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'The ID of the dataset version (if omitted, returns data from the latest version)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_id/experiments',
    sValidator('param', v.object({ dataset_id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded experiment ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '50',
          ),
          v.description('The max number of experiments to return at a time.'),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_id/experiments',
    sValidator('param', v.object({ dataset_id: v.string() })),
    sValidator('json', CreateExperimentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id',
    sValidator('param', v.object({ experiment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id',
    sValidator('param', v.object({ experiment_id: v.string() })),
    sValidator(
      'query',
      v.object({
        delete_project: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/experiments/:experiment_id',
    sValidator('param', v.object({ experiment_id: v.string() })),
    sValidator('json', UpdateExperimentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-runs',
    sValidator('param', v.object({ experiment_id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '50',
          ),
          v.description('Maximum number of examples with incomplete runs to return'),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/json',
    sValidator('param', v.object({ experiment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/csv',
    sValidator('param', v.object({ experiment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/tags',
    sValidator(
      'param',
      v.object({ experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/tags',
    sValidator(
      'param',
      v.object({ experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')) }),
    ),
    sValidator('json', SetExperimentTagRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id/tags/:tag_identifier',
    sValidator(
      'param',
      v.object({
        experiment_id: v.pipe(v.string(), v.description('The ID of the experiment')),
        tag_identifier: v.pipe(
          v.string(),
          v.description('The node ID or name of the tag to remove'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/runs',
    sValidator('param', v.object({ experiment_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded experiment run ID)'),
          ),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.gtValue(0),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'The max number of experiment runs to return at a time. If not specified, returns all results.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/runs',
    sValidator('param', v.object({ experiment_id: v.string() })),
    sValidator('json', CreateExperimentRunRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-evaluations',
    sValidator('param', v.object({ experiment_id: v.string() })),
    sValidator(
      'query',
      v.object({
        evaluation_name: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
          v.description('Evaluation names to check'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '50',
          ),
          v.description('Maximum number of runs with incomplete evaluations to return'),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiment_evaluations',
    sValidator('json', UpsertExperimentEvaluationRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/traces',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Inclusive lower bound on trace start time (ISO 8601)'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Exclusive upper bound on trace start time (ISO 8601)'),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['start_time', 'latency_ms']), 'start_time'),
          v.description('Sort field'),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.description('Maximum number of traces to return'),
          v.metadata({ default: 100 }),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Pagination cursor returned by a previous request'),
          ),
        ),
        include_spans: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
          ),
        ),
        session_identifier: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
            ),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        min_latency_ms: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        max_latency_ms: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/traces',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Required inclusive lower bound on trace start time (ISO 8601).'),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Required exclusive upper bound on trace start time (ISO 8601).'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trace_annotations',
    sValidator(
      'query',
      v.object({
        sync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If true, fulfill request synchronously.'),
        ),
      }),
    ),
    sValidator('json', AnnotateTracesRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/trace_notes', sValidator('json', CreateTraceNoteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/v1/traces/transfer', sValidator('json', TransferTracesRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/traces/:trace_identifier',
    sValidator(
      'param',
      v.object({
        trace_identifier: v.pipe(
          v.string(),
          v.description('The trace identifier: either a relay GlobalID or OpenTelemetry trace_id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans/otlpv1',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Pagination cursor: the next_cursor of a previous response with the same sort',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.description('Maximum number of spans to return'),
          v.metadata({ default: 100 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'id',
              'start_time',
              'end_time',
              'latency_ms',
              'name',
              'cumulative_llm_token_count_total',
              'status_code',
            ]),
            'id',
          ),
          v.description(
            "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Inclusive lower bound time'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Exclusive upper bound time'),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by one or more trace IDs'),
          ),
        ),
        span_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by one or more span IDs'),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by parent span ID. Use "null" to get root spans only.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by span name(s)'),
          ),
        ),
        status_code: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by status code(s). Values: OK, ERROR, UNSET'),
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Pagination cursor: the next_cursor of a previous response with the same sort',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.description('Maximum number of spans to return'),
          v.metadata({ default: 100 }),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'id',
              'start_time',
              'end_time',
              'latency_ms',
              'name',
              'cumulative_llm_token_count_total',
              'status_code',
            ]),
            'id',
          ),
          v.description(
            "Sort field. 'id' orders by insertion; every other field breaks ties by id.",
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Inclusive lower bound time'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Exclusive upper bound time'),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by one or more trace IDs'),
          ),
        ),
        span_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by one or more span IDs'),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by parent span ID. Use "null" to get root spans only.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by span name(s)'),
          ),
        ),
        span_kind: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
            ),
          ),
        ),
        status_code: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by status code(s). Values: OK, ERROR, UNSET'),
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_identifier/spans',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator('json', CreateSpansRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/span_annotations',
    sValidator(
      'query',
      v.object({
        sync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If true, fulfill request synchronously.'),
        ),
      }),
    ),
    sValidator('json', AnnotateSpansRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/span_notes', sValidator('json', CreateSpanNoteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/spans/:span_identifier',
    sValidator(
      'param',
      v.object({
        span_identifier: v.pipe(
          v.string(),
          v.description('The span identifier: either a Global ID or OpenTelemetry span_id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/spans/:span_identifier',
    sValidator(
      'param',
      v.object({
        span_identifier: v.pipe(
          v.string(),
          v.description('The span identifier: either a Global ID or OpenTelemetry span_id'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded prompt ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of prompts to return at a time.'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/prompts', sValidator('json', CreatePromptRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/prompts/:prompt_identifier/versions',
    sValidator(
      'param',
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded promptVersion ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of prompt versions to return at a time.'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompts/:prompt_identifier/versions',
    sValidator(
      'param',
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    ),
    sValidator('json', CreatePromptVersionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id',
    sValidator(
      'param',
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/tags/:tag_name',
    sValidator(
      'param',
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
        tag_name: v.pipe(v.string(), v.description('The tag of the prompt version')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/latest',
    sValidator(
      'param',
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id/tags',
    sValidator(
      'param',
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (base64-encoded promptVersionTag ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of tags to return at a time.'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompt_versions/:prompt_version_id/tags',
    sValidator(
      'param',
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
      }),
    ),
    sValidator('json', PromptVersionTagDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompt_versions/:prompt_version_id/tags/:tag_name',
    sValidator(
      'param',
      v.object({
        prompt_version_id: v.pipe(v.string(), v.description('The ID of the prompt version.')),
        tag_name: v.pipe(v.string(), v.description('The name of the tag to delete.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompts/:prompt_identifier',
    sValidator(
      'param',
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/prompts/:prompt_identifier',
    sValidator(
      'param',
      v.object({
        prompt_identifier: v.pipe(
          v.string(),
          v.description('The identifier of the prompt, i.e. name or ID.'),
        ),
      }),
    ),
    sValidator('json', PatchPromptRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (project ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of projects to return at a time.'),
          v.metadata({ default: 100 }),
        ),
        include_experiment_projects: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Include experiment projects in the response. Experiment projects are created from running experiments.',
          ),
        ),
        include_dataset_evaluator_projects: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
          ),
        ),
        name_contains: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Return only projects whose name contains this substring (case-insensitive).',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/projects', sValidator('json', CreateProjectRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_identifier',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    sValidator('json', UpdateProjectRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description(
            'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_identifier/retention',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
      }),
    ),
    sValidator('json', SetProjectRetentionPolicyRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/model_providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/custom_model_providers',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (custom provider ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.description('The max number of custom providers to return at a time (at most 1000).'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sessions/:session_identifier',
    sValidator(
      'param',
      v.object({
        session_identifier: v.pipe(
          v.string(),
          v.description(
            'The session identifier: either a GlobalID or user-provided session_id string.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sessions/:session_identifier',
    sValidator(
      'param',
      v.object({
        session_identifier: v.pipe(
          v.string(),
          v.description(
            'The session identifier: either a GlobalID or user-provided session_id string.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/sessions/delete', sValidator('json', DeleteSessionsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_identifier/sessions',
    sValidator(
      'param',
      v.object({
        project_identifier: v.pipe(
          v.string(),
          v.description('The project identifier: either project ID or project name.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (session ID)'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of sessions to return at a time.'),
          v.metadata({ default: 100 }),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.description("Sort order by ID: 'asc' (ascending) or 'desc' (descending)."),
        ),
        filter: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/session_annotations',
    sValidator(
      'query',
      v.object({
        sync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If true, fulfill request synchronously.'),
        ),
      }),
    ),
    sValidator('json', AnnotateSessionsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/session_notes', sValidator('json', CreateSessionNoteRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/document_annotations',
    sValidator(
      'query',
      v.object({
        sync: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('If set to true, the annotations are inserted synchronously.'),
        ),
      }),
    ),
    sValidator('json', AnnotateSpanDocumentsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/user', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(v.string(), v.description('Cursor for pagination (base64-encoded user ID)')),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
            ),
            '100',
          ),
          v.description('The max number of users to return at a time.'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users', sValidator('json', CreateUserRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/users/:user_id',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(v.string(), v.description("The GlobalID of the user (e.g. 'VXNlcjox').")),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/secrets', sValidator('json', UpsertOrDeleteSecretsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/user/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/v1/user/api_keys', sValidator('json', CreateApiKeyRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/api_keys',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination (a UserApiKey GlobalID).'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.description('The maximum number of API keys to return (at most 1000).'),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user/api_keys/:api_key_id',
    sValidator(
      'param',
      v.object({ api_key_id: v.pipe(v.string(), v.description('The GlobalID of the API key.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/system/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/v1/system/api_keys', sValidator('json', CreateApiKeyRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/system/api_keys/:api_key_id',
    sValidator(
      'param',
      v.object({
        api_key_id: v.pipe(v.string(), v.description('The GlobalID of the system API key.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chat/completions',
    sValidator('json', CreateChatCompletionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions',
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Opaque pagination cursor.'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agent_sessions', sValidator('json', CreateAgentSessionRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/agent_sessions/:session_id',
    sValidator('param', v.object({ session_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agent_sessions/:session_id',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator('json', PatchAgentSessionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions/:session_id/messages',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Opaque pagination cursor.'),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.gtValue(0),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/compact',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator('json', CompactAgentSessionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_outputs',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator('json', SubmitAgentSessionToolOutputsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_approvals',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator('json', SubmitAgentSessionToolApprovalsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/chat',
    sValidator('param', v.object({ session_id: v.string() })),
    sValidator('json', ChatRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
