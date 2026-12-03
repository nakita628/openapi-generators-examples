import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  DeniedActionEnumSchema,
  FlowChallengeResponseRequestSchema,
  FlowDesignationEnumSchema,
  FlowRequestSchema,
  FlowStageBindingRequestSchema,
  InvalidResponseActionEnumSchema,
  PatchedFlowRequestSchema,
  PatchedFlowStageBindingRequestSchema,
  PolicyEngineModeSchema,
} from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows/bindings/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          evaluate_on_plan: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fsb_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          invalid_response_action: Schema.optionalKey(
            InvalidResponseActionEnumSchema.annotate({
              description:
                'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
            }),
          ),
          order: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policies: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          re_evaluate_policies: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/bindings/',
    sValidator('json', Schema.toStandardSchemaV1(FlowStageBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlowStageBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedFlowStageBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/executor/:flow_slug/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ flow_slug: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/executor/:flow_slug/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ flow_slug: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FlowChallengeResponseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/inspector/:flow_slug/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ flow_slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denied_action: Schema.optionalKey(
            DeniedActionEnumSchema.annotate({
              description: 'Configure what should happen when a flow denies access to a user.\n\n',
            }),
          ),
          designation: Schema.optionalKey(
            FlowDesignationEnumSchema.annotate({
              description:
                'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
            }),
          ),
          flow_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/instances/',
    sValidator('json', Schema.toStandardSchemaV1(FlowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FlowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedFlowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/diagram/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/execute/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/export/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/flows/instances/cache_info/', (c) => { throw new Error('Not implemented') })
