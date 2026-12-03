import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded annotation config ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('Maximum number of configs to return'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/annotation_configs', sValidator('json', CreateAnnotationConfigDataSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/annotation_configs/:config_identifier',
    sValidator(
      'param',
      type({
        config_identifier: type('string').describe('ID or name of the annotation configuration'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/annotation_configs/:config_id',
    sValidator(
      'param',
      type({ config_id: type('string').describe('ID of the annotation configuration') }),
    ),
    sValidator('json', CreateAnnotationConfigDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/annotation_configs/:config_id',
    sValidator(
      'param',
      type({ config_id: type('string').describe('ID of the annotation configuration') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/annotation_configs',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded annotation config ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('Maximum number of configs to return'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier/annotation_configs',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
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
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
        config_identifier: type('string').describe(
          'The annotation configuration identifier: either ID or name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/annotation_configs/:config_identifier',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
        config_identifier: type('string').describe(
          'The annotation configuration identifier: either ID or name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/span_annotations',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'span_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of span ids to fetch annotations for. If omitted, `identifier` must be supplied.',
              ),
          ).or('null'),
        ),
        'identifier?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    ).array(),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `span_ids` must be supplied. When combined with `span_ids`, results are the AND-intersection of both filters.',
              ),
          ).or('null'),
        ),
        'include_annotation_names?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
              ),
          ).or('null'),
        ),
        'exclude_annotation_names?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Optional list of annotation names to exclude from results.'),
          ).or('null'),
        ),
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 10000')
          .describe('The maximum number of annotations to return in a single request'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/span_annotations',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          ),
        'identifier?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          ),
        'annotator_kind?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'"),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          ),
        'start_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          ),
        'end_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          ),
        'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/trace_annotations',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'trace_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of trace ids to fetch annotations for. If omitted, `identifier` must be supplied.',
              ),
          ).or('null'),
        ),
        'identifier?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    ).array(),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `trace_ids` must be supplied. When combined with `trace_ids`, results are the AND-intersection of both filters.',
              ),
          ).or('null'),
        ),
        'include_annotation_names?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
              ),
          ).or('null'),
        ),
        'exclude_annotation_names?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Optional list of annotation names to exclude from results.'),
          ).or('null'),
        ),
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 10000')
          .describe('The maximum number of annotations to return in a single request'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/trace_annotations',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          ),
        'identifier?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          ),
        'annotator_kind?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'"),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          ),
        'start_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          ),
        'end_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          ),
        'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/session_annotations',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'session_ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of session ids to fetch annotations for. If omitted, `identifier` must be supplied.',
              ),
          ).or('null'),
        ),
        'identifier?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    ).array(),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of annotation identifiers to filter by. Each value must be non-empty. If omitted, `session_ids` must be supplied. When combined with `session_ids`, results are the AND-intersection of both filters.',
              ),
          ).or('null'),
        ),
        'include_annotation_names?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Optional list of annotation names to include. If provided, only annotations with these names will be returned (allowlist). When omitted, the response includes every matching row regardless of name (no annotation names are excluded by default).',
              ),
          ).or('null'),
        ),
        'exclude_annotation_names?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Optional list of annotation names to exclude from results.'),
          ).or('null'),
        ),
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('A cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 10000')
          .describe('The maximum number of annotations to return in a single request'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/session_annotations',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name as the identifier, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotation name. When provided, must be non-empty and narrows the delete to annotations of that name.',
          ),
        'identifier?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotation identifier. When provided, must be non-empty and narrows the delete to annotations with that identifier.',
          ),
        'annotator_kind?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'LLM' | 'CODE' | 'HUMAN' | 'DECISION' | 'AGENT'"),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional annotator kind. When provided, narrows the delete to annotations produced by this annotator kind.',
          ),
        'start_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional inclusive lower bound on `created_at` (>=). Naive datetimes are interpreted as UTC.',
          ),
        'end_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Optional exclusive upper bound on `created_at` (<). Naive datetimes are interpreted as UTC.',
          ),
        'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Opt-in flag that authorizes the request without a bounded `[start_time, end_time)` time window. When `false` (default) or absent, the request must supply both `start_time` AND `end_time` to bound the delete. When `true`, the time-range bound is waived and any other filters (`name`, `identifier`, `annotator_kind`) still narrow the delete within the project — e.g. `delete_all=true&name=X` deletes all annotations named X regardless of time.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/dataset_labels',
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (a dataset label GlobalID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of dataset labels to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/dataset_labels', sValidator('json', CreateDatasetLabelRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/dataset_labels/:label_id',
    sValidator('param', type({ label_id: type('string').describe('The ID of the dataset label') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/dataset_labels/:label_id',
    sValidator('param', type({ label_id: type('string').describe('The ID of the dataset label') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/dataset_labels/:label_id',
    sValidator('param', type({ label_id: type('string').describe('The ID of the dataset label') })),
    sValidator('json', UpdateDatasetLabelRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/labels',
    sValidator(
      'param',
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/datasets/:dataset_identifier/labels',
    sValidator(
      'param',
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either the dataset ID (GlobalID) or its name.',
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
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        ),
        label_id: type('string').describe('The ID of the dataset label to apply'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:dataset_identifier/labels/:label_id',
    sValidator(
      'param',
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either the dataset ID (GlobalID) or its name.',
        ),
        label_id: type('string').describe('The ID of the dataset label to remove'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets',
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination'),
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('An optional dataset name to filter by'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of datasets to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset to delete.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/versions',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of dataset versions to return at a time'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/upload',
    sValidator(
      'query',
      type({
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, fulfill request synchronously and return JSON containing dataset_id.',
          ),
      }),
    ),
    sValidator(
      'json',
      type({
        'action?': "'create' | 'append' | 'update'",
        name: 'string',
        'description?': 'string',
        inputs: type(type({})).array(),
        'outputs?': type(type({})).array(),
        'metadata?': type(type({})).array(),
        'splits?': type('string | string[] | null')
          .array()
          .describe('Split per example: string, string array, or null'),
        'span_ids?': type('string | null')
          .array()
          .describe('Span IDs to link examples back to spans'),
        'example_ids?': type('string | null')
          .array()
          .describe(
            "Optional example ID per example. If provided, it is used as the example's stable public ID.",
          ),
      }),
    ),
    sValidator(
      'form',
      type({
        'action?': "'create' | 'append' | 'update'",
        name: 'string',
        'description?': 'string',
        'input_keys[]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'output_keys[]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'metadata_keys[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'split_keys[]?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'Deprecated: use split_key instead. Column names for auto-assigning examples to splits',
          ),
        'split_key?': type('string').describe(
          'Single column name containing split names (plain string or JSON list) per row',
        ),
        'flatten_keys[]?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe(
            'Column names whose object values should be flattened into their selected bucket',
          ),
        'span_id_key?': type('string').describe(
          'Column name for span IDs to link examples back to spans',
        ),
        'example_id_key?': type('string').describe(
          'Column name containing stable IDs for examples. When provided, examples with matching IDs are updated in place when their content changes.',
        ),
        file: 'File',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/examples',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        'version_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'The ID of the dataset version (if omitted, returns data from the latest version)',
          ),
        'split?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('List of dataset split identifiers (GlobalIDs or names) to filter by'),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/datasets/:id/examples',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        example_ids: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type('string[]').and(type('unknown[] <= 100')),
          )
          .describe(
            'Identifiers of the examples to delete: dataset example IDs (GlobalIDs) or user-provided IDs. To delete more examples, send more requests.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_identifier/splits',
    sValidator(
      'param',
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either dataset ID or dataset name.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000')
          .describe('The max number of dataset splits to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_identifier/splits',
    sValidator(
      'param',
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either dataset ID or dataset name.',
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
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either dataset ID or dataset name.',
        ),
        split_id: type('string').describe('The ID (GlobalID) of the dataset split.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/datasets/:dataset_identifier/splits/:split_id',
    sValidator(
      'param',
      type({
        dataset_identifier: type('string').describe(
          'The dataset identifier: either dataset ID or dataset name.',
        ),
        split_id: type('string').describe('The ID (GlobalID) of the dataset split.'),
      }),
    ),
    sValidator('json', UpdateDatasetSplitRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/csv',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        'version_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'The ID of the dataset version (if omitted, returns data from the latest version)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        'version_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'The ID of the dataset version (if omitted, returns data from the latest version)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_ft',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        'version_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'The ID of the dataset version (if omitted, returns data from the latest version)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:id/jsonl/openai_evals',
    sValidator('param', type({ id: type('string').describe('The ID of the dataset') })),
    sValidator(
      'query',
      type({
        'version_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'The ID of the dataset version (if omitted, returns data from the latest version)',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/datasets/:dataset_id/experiments',
    sValidator('param', type({ dataset_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded experiment ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of experiments to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/datasets/:dataset_id/experiments',
    sValidator('param', type({ dataset_id: 'string' })),
    sValidator('json', CreateExperimentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id',
    sValidator('param', type({ experiment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id',
    sValidator('param', type({ experiment_id: 'string' })),
    sValidator(
      'query',
      type({
        'delete_project?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, also delete the project associated with the experiment that contains traces and spans for the experiment tasks.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/experiments/:experiment_id',
    sValidator('param', type({ experiment_id: 'string' })),
    sValidator('json', UpdateExperimentRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-runs',
    sValidator('param', type({ experiment_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('Maximum number of examples with incomplete runs to return'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/json',
    sValidator('param', type({ experiment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/csv',
    sValidator('param', type({ experiment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/tags',
    sValidator(
      'param',
      type({ experiment_id: type('string').describe('The ID of the experiment') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/tags',
    sValidator(
      'param',
      type({ experiment_id: type('string').describe('The ID of the experiment') }),
    ),
    sValidator('json', SetExperimentTagRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/experiments/:experiment_id/tags/:tag_identifier',
    sValidator(
      'param',
      type({
        experiment_id: type('string').describe('The ID of the experiment'),
        tag_identifier: type('string').describe('The node ID or name of the tag to remove'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/runs',
    sValidator('param', type({ experiment_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded experiment run ID)'),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer > 0'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'The max number of experiment runs to return at a time. If not specified, returns all results.',
              ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/experiments/:experiment_id/runs',
    sValidator('param', type({ experiment_id: 'string' })),
    sValidator('json', CreateExperimentRunRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/experiments/:experiment_id/incomplete-evaluations',
    sValidator('param', type({ experiment_id: 'string' })),
    sValidator(
      'query',
      type({
        'evaluation_name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Evaluation names to check'),
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('Maximum number of runs with incomplete evaluations to return'),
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
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'start_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Inclusive lower bound on trace start time (ISO 8601)'),
        'end_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Exclusive upper bound on trace start time (ISO 8601)'),
        'sort?': type("'start_time' | 'latency_ms'").describe('Sort field'),
        'order?': type("'asc' | 'desc'").describe('Sort direction'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000')
          .describe('Maximum number of traces to return'),
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Pagination cursor returned by a previous request'),
        'include_spans?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, include full span details for each trace. This significantly increases response size and query latency, especially with large page sizes. Prefer fetching spans lazily for individual traces when possible.',
          ),
        'session_identifier?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'List of session identifiers to filter traces by. Each value can be either a session_id string or a session GlobalID. Only traces belonging to the specified sessions will be returned.',
              ),
          ).or('null'),
        ),
        'error?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Deprecated: use `filter=error_count > 0` or `filter=error_count == 0`. Filter by trace error status. If true, only return traces that contain at least one span with `status_code == ERROR`. If false, only return traces with no errored spans. If omitted, traces are not filtered by error status.',
              ),
          ).or('null'),
        ),
        'min_latency_ms?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Inclusive lower bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms >= N`.',
              ),
          ).or('null'),
        ),
        'max_latency_ms?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .to('number >= 0'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Inclusive upper bound on trace latency in milliseconds. Deprecated: use `filter=latency_ms <= N`.',
              ),
          ).or('null'),
        ),
        'filter?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Trace filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Combined with other filters using AND. Empty expressions do not filter. Invalid expressions return 400.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:project_identifier/traces',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Required inclusive lower bound on trace start time (ISO 8601).'),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Required exclusive upper bound on trace start time (ISO 8601).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/trace_annotations',
    sValidator(
      'query',
      type({
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, fulfill request synchronously.'),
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
      type({
        trace_identifier: type('string').describe(
          'The trace identifier: either a relay GlobalID or OpenTelemetry trace_id',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans/otlpv1',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Pagination cursor: the next_cursor of a previous response with the same sort'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000')
          .describe('Maximum number of spans to return'),
        'sort?': type(
          "'id' | 'start_time' | 'end_time' | 'latency_ms' | 'name' | 'cumulative_llm_token_count_total' | 'status_code'",
        ).describe("Sort field. 'id' orders by insertion; every other field breaks ties by id."),
        'order?': type("'asc' | 'desc'").describe('Sort direction'),
        'start_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Inclusive lower bound time'),
        'end_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Exclusive upper bound time'),
        'trace_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by one or more trace IDs'),
          ).or('null'),
        ),
        'span_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by one or more span IDs'),
          ).or('null'),
        ),
        'parent_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by parent span ID. Use "null" to get root spans only.'),
        'name?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by span name(s)'),
          ).or('null'),
        ),
        'status_code?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by status code(s). Values: OK, ERROR, UNSET'),
          ).or('null'),
        ),
        'attribute?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
              ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_identifier/spans',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Pagination cursor: the next_cursor of a previous response with the same sort'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000')
          .describe('Maximum number of spans to return'),
        'sort?': type(
          "'id' | 'start_time' | 'end_time' | 'latency_ms' | 'name' | 'cumulative_llm_token_count_total' | 'status_code'",
        ).describe("Sort field. 'id' orders by insertion; every other field breaks ties by id."),
        'order?': type("'asc' | 'desc'").describe('Sort direction'),
        'start_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Inclusive lower bound time'),
        'end_time?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Exclusive upper bound time'),
        'trace_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by one or more trace IDs'),
          ).or('null'),
        ),
        'span_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by one or more span IDs'),
          ).or('null'),
        ),
        'parent_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by parent span ID. Use "null" to get root spans only.'),
        'name?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by span name(s)'),
          ).or('null'),
        ),
        'span_kind?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Filter by span kind(s). Values: LLM, CHAIN, TOOL, RETRIEVER, EMBEDDING, AGENT, RERANKER, GUARDRAIL, EVALUATOR, DECISION, UNKNOWN',
              ),
          ).or('null'),
        ),
        'status_code?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe('Filter by status code(s). Values: OK, ERROR, UNSET'),
          ).or('null'),
        ),
        'attribute?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data, ctx) => {
                for (const branch of [
                  type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  type('unknown')
                    .pipe((data) => (data === 'null' ? null : data))
                    .to('null'),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              })
              .describe(
                'Filter spans by `key:value`. Key is a dot-path (e.g. `user.id`, `metadata.tier`). Value is JSON-parsed: `k:12345` is int, `k:true` is bool, otherwise string (`k:user-42`). To match a numeric- or boolean-looking STRING, JSON-quote it: `user.id:"12345"` (URL-encoded `%2212345%22`). Split is on the first `:` only, so values may contain colons (`session.id:sess:abc:123`, ISO timestamps). Repeat the param to AND filters. List-valued attributes (e.g. `tag.tags`) cannot be matched here. Returns 422 on malformed input (missing colon, empty key/value, or list/dict/null value).',
              ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:project_identifier/spans',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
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
      type({
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, fulfill request synchronously.'),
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
      type({
        span_identifier: type('string').describe(
          'The span identifier: either a Global ID or OpenTelemetry span_id',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/spans/:span_identifier',
    sValidator(
      'param',
      type({
        span_identifier: type('string').describe(
          'The span identifier: either a Global ID or OpenTelemetry span_id',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts',
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded prompt ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of prompts to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/prompts', sValidator('json', CreatePromptRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/prompts/:prompt_identifier/versions',
    sValidator(
      'param',
      type({
        prompt_identifier: type('string').describe(
          'The identifier of the prompt, i.e. name or ID.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded promptVersion ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of prompt versions to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompts/:prompt_identifier/versions',
    sValidator(
      'param',
      type({
        prompt_identifier: type('string').describe(
          'The identifier of the prompt, i.e. name or ID.',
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
      type({ prompt_version_id: type('string').describe('The ID of the prompt version.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/tags/:tag_name',
    sValidator(
      'param',
      type({
        prompt_identifier: type('string').describe(
          'The identifier of the prompt, i.e. name or ID.',
        ),
        tag_name: type('string').describe('The tag of the prompt version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompts/:prompt_identifier/latest',
    sValidator(
      'param',
      type({
        prompt_identifier: type('string').describe(
          'The identifier of the prompt, i.e. name or ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/prompt_versions/:prompt_version_id/tags',
    sValidator(
      'param',
      type({ prompt_version_id: type('string').describe('The ID of the prompt version.') }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (base64-encoded promptVersionTag ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of tags to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/prompt_versions/:prompt_version_id/tags',
    sValidator(
      'param',
      type({ prompt_version_id: type('string').describe('The ID of the prompt version.') }),
    ),
    sValidator('json', PromptVersionTagDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompt_versions/:prompt_version_id/tags/:tag_name',
    sValidator(
      'param',
      type({
        prompt_version_id: type('string').describe('The ID of the prompt version.'),
        tag_name: type('string').describe('The name of the tag to delete.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/prompts/:prompt_identifier',
    sValidator(
      'param',
      type({
        prompt_identifier: type('string').describe(
          'The identifier of the prompt, i.e. name or ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/prompts/:prompt_identifier',
    sValidator(
      'param',
      type({
        prompt_identifier: type('string').describe(
          'The identifier of the prompt, i.e. name or ID.',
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
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (project ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of projects to return at a time.'),
        'include_experiment_projects?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Include experiment projects in the response. Experiment projects are created from running experiments.',
          ),
        'include_dataset_evaluator_projects?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Include dataset evaluator projects in the response. Dataset evaluator projects are created when running experiments with persisted evaluators.',
          ),
        'name_contains?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Return only projects whose name contains this substring (case-insensitive).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/projects', sValidator('json', CreateProjectRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_identifier',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:project_identifier',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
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
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name. If using a project name, it cannot contain slash (/), question mark (?), or pound sign (#) characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:project_identifier/retention',
    sValidator(
      'param',
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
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
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (custom provider ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000')
          .describe('The max number of custom providers to return at a time (at most 1000).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sessions/:session_identifier',
    sValidator(
      'param',
      type({
        session_identifier: type('string').describe(
          'The session identifier: either a GlobalID or user-provided session_id string.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sessions/:session_identifier',
    sValidator(
      'param',
      type({
        session_identifier: type('string').describe(
          'The session identifier: either a GlobalID or user-provided session_id string.',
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
      type({
        project_identifier: type('string').describe(
          'The project identifier: either project ID or project name.',
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (session ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of sessions to return at a time.'),
        'order?': type("'asc' | 'desc'").describe(
          "Sort order by ID: 'asc' (ascending) or 'desc' (descending).",
        ),
        'filter?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe(
            'Session filter expression, as documented at https://arize.com/docs/phoenix/tracing/how-to-tracing/filter-expressions. Empty expressions do not filter. Invalid expressions return 400.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/session_annotations',
    sValidator(
      'query',
      type({
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, fulfill request synchronously.'),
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
      type({
        'sync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If set to true, the annotations are inserted synchronously.'),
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
      type({
        'cursor?': type('string').describe('Cursor for pagination (base64-encoded user ID)'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0')
          .describe('The max number of users to return at a time.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/users', sValidator('json', CreateUserRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/users/:user_id',
    sValidator(
      'param',
      type({ user_id: type('string').describe("The GlobalID of the user (e.g. 'VXNlcjox').") }),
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
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Cursor for pagination (a UserApiKey GlobalID).'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000')
          .describe('The maximum number of API keys to return (at most 1000).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user/api_keys/:api_key_id',
    sValidator(
      'param',
      type({ api_key_id: type('string').describe('The GlobalID of the API key.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/system/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/v1/system/api_keys', sValidator('json', CreateApiKeyRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/system/api_keys/:api_key_id',
    sValidator(
      'param',
      type({ api_key_id: type('string').describe('The GlobalID of the system API key.') }),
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
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Opaque pagination cursor.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/agent_sessions', sValidator('json', CreateAgentSessionRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/agent_sessions/:session_id',
    sValidator('param', type({ session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/agent_sessions/:session_id',
    sValidator('param', type({ session_id: 'string' })),
    sValidator('json', PatchAgentSessionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agent_sessions/:session_id/messages',
    sValidator('param', type({ session_id: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Opaque pagination cursor.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer > 0 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/compact',
    sValidator('param', type({ session_id: 'string' })),
    sValidator('json', CompactAgentSessionRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_outputs',
    sValidator('param', type({ session_id: 'string' })),
    sValidator('json', SubmitAgentSessionToolOutputsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/tool_approvals',
    sValidator('param', type({ session_id: 'string' })),
    sValidator('json', SubmitAgentSessionToolApprovalsRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agent_sessions/:session_id/chat',
    sValidator('param', type({ session_id: 'string' })),
    sValidator('json', ChatRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
