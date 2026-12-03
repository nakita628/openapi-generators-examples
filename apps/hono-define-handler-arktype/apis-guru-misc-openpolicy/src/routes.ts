import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _400Schema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The error code name'),
  'errors?': type(
    type({
      'code?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The error code name'),
      'location?': type({
        'col?': type('number').describe('The column in the policy module where the error occurred'),
        'file?': type('string').describe('The policy module name that generated the error'),
        'row?': type('number').describe(
          'The line number in the policy module where the error occurred',
        ),
      }).describe('Where the error occurred'),
      'message?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('A general description of the error'),
    }),
  )
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'Errors that may have been generated during the parse, compile, or installation of a policy module',
    ),
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The description of the error'),
})

export type _400 = typeof _400Schema.infer

export const _404Schema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The error code name'),
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The description of the error (including the name of any undefined policy module)'),
})

export type _404 = typeof _404Schema.infer

export const _200ExplanationsSchema = type({
  'explanation?': type(
    type({
      'locals?': type(
        type({
          'key?': type({ 'type?': 'string', 'value?': 'string' }),
          'value?': type({ 'type?': 'string', 'value?': 'string' }),
        }),
      )
        .array()
        .describe("The query's term bindings at the point when the trace event was emitted."),
      'node?': type({
        'index?': type('number').describe('Node number'),
        'terms?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
      }).describe('The AST element associated with the evaluation step.'),
      'op?': type("'enter' | 'exit' | 'eval' | 'fail' | 'redo'").describe(
        'The kind of *trace event*\n\nEach trace event represents a step in the query evaluation process. Trace events are emitted at the following points:\n- enter - before a body or rule is evaluated\n- exit - after a body or rule has evaluated successfully\n- eval - before an expression is evaluated\n- fail - after an expression has evaluated to false.\n- redo - before evaluation restarts from a body, rule, or expression.\n\nBy default, OPA searches for all sets of term bindings that make all expressions in the query evaluate to true. Because there may be multiple answers, the search can restart when OPA determines the query is true or false. When the search restarts, a *redo trace event* is emitted.',
      ),
      'parent_id?': type('number >= 0').describe(
        'The parent query. Use this field to identify trace events from related queries.\n\nFor example, if query A references rule R, trace events emitted when evaluating rule R will have the *parent_id* field set to query A’s *query_id*.',
      ),
      'query_id?': type('number >= 0').describe(
        'The query that the trace event was emitted for. Use this field to distinguish trace events emitted by from different queries.',
      ),
      'type?': type("'expr' | 'rule' | 'body'").describe('The type of the **node** field'),
    }),
  ).array(),
})

export type _200Explanations = typeof _200ExplanationsSchema.infer

export const _200MetricsSchema = type({
  'metrics?': type({
    'counter_server_query_cache_hit?': type('number').describe('*Description is forthcoming*'),
    'timer_query_compile_stage_build_comprehension_index_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_check_safety_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_check_types_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_check_undefined_funcs_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_check_unsafe_builtins_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_resolve_refs_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_rewrite_comprehension_terms_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_rewrite_dynamic_terms_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_rewrite_expr_terms_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_rewrite_local_vars_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_rewrite_to_capture_value_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_query_compile_stage_rewrite_with_values_ns?': type('number').describe(
      '(Only returned if `instrument` is true.) *Description is forthcoming*',
    ),
    'timer_rego_input_parse_ns?': type('number').describe(
      'Time taken (in nanonseconds) to parse the input',
    ),
    'timer_rego_module_compile_ns?': type('number').describe(
      'Time taken (in nanonseconds) to compile the loaded policy modules',
    ),
    'timer_rego_module_parse_ns?': type('number').describe(
      'Time taken (in nanoseconds) to parse the input policy module',
    ),
    'timer_rego_query_compile_ns?': type('number').describe(
      'Time taken (in nanoseconds) to compile the query',
    ),
    'timer_rego_query_eval_ns?': type('number').describe(
      'Time taken (in nanonseconds) to evaluate the query',
    ),
    'timer_rego_query_parse_ns?': type('number').describe(
      'Time taken (in nanoseconds) to parse the query',
    ),
    'timer_server_handler_ns?': type('number').describe(
      'Time taken (in nanoseconds) to handle the API request',
    ),
    'timer_server_read_bytes_ns?': type('number').describe('*Description is forthcoming*'),
  }),
})

export type _200Metrics = typeof _200MetricsSchema.infer

export const _200ProvenanceSchema = type({
  'provenance?': type({
    'build_commit?': type('string').describe('The Git commit id of this OPA build.'),
    'build_hostname?': type('string').describe('The hostname where this instance was built.'),
    'build_timestamp?': type('string').describe(
      'When this OPA instance was built (in [ISO8601 format](https://www.w3.org/TR/NOTE-datetime))',
    ),
    'bundles?': type({ '[string]': 'unknown' }).describe(
      'A set of key-value pairs describing each bundle activated on the server.',
    ),
    'version?': type('string').describe('The version of this OPA instance'),
  }),
})

export type _200Provenance = typeof _200ProvenanceSchema.infer

export const _200ResultSchema = type({
  'result?': type(
    type({
      'ast?': type({
        'package?': type({
          'path?': type(
            type({
              'type?': type("'import' | 'package'").describe('The type of the path operation'),
              'value?': type('string').describe('The path variable'),
            }),
          )
            .array()
            .describe('The path to the package'),
        }),
        'rules?': type(
          type({
            'body?': type(
              type({
                'index?': type('number').describe(
                  'The location of this term in the list (starts at 0)',
                ),
                'terms?': type(
                  type({
                    'type?': type('string').describe('The type of the term variable'),
                    'value?': type(type({ 'type?': 'string', 'value?': 'string' }))
                      .array()
                      .describe('The list of types and values for the term variable'),
                  }),
                )
                  .array()
                  .describe('The type/value pairing for this term'),
              }),
            )
              .array()
              .describe('A list of the terms in this rule'),
            'head?': type({
              'key?': type({
                'type?': type('string').describe('The type of the head'),
                'value?': type('string').describe('The value of the head'),
              }).describe("The type/value pairing for this rule's head"),
              'name?': type('string').describe('The head of the rule'),
            }),
          }),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            'When OPA evaluates a rule, it generates the content of a [virtual documents](https://www.openpolicyagent.org/docs/latest/philosophy/#the-opa-document-model)',
          ),
      }).describe(
        'The types for declarations and runtime objects passed to your implementation. This consists of an abstract syntax tree (AST) of policy modules, package and import declarations, rules, expressions, and terms.',
      ),
      'id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The name of a policy module'),
      'raw?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('A string representation of the full Rego policy'),
    }),
  ).array(),
})

export type _200Result = typeof _200ResultSchema.infer

export const _200SingleResultSchema = type({
  'result?': type({
    'bundles?': type({
      'authz?': type({
        'service?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Service'),
      }).describe('Auth'),
    }).describe('Bundles'),
    'decision_logs?': type({
      'service?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Service'),
    }).describe('Logs'),
    'default_authorization_decision?': 'string',
    'default_decision?': 'string',
    'keys?': type({
      'global-key?': type({
        'scope?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Scope'),
      }).describe('Global Key'),
    }).describe('Keys'),
    'labels?': type({
      'id?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Label ID'),
      'version?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Version'),
    }).describe('Labels'),
    'services?': type({ 'acmecorp?': type({ 'url?': 'string' }) }).describe(
      'The types of services',
    ),
    'status?': type({
      'service?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Service'),
    }).describe('Status'),
  }),
})

export type _200SingleResult = typeof _200SingleResultSchema.infer

export const DataSchemaSchema = type('unknown')

export type DataSchema = typeof DataSchemaSchema.infer

export const InputSchemaSchema = type({ '[string]': 'unknown' })

export type InputSchema = typeof InputSchemaSchema.infer

export const PartialQuerySchemaSchema = type({ '[string]': 'unknown' })

export type PartialQuerySchema = typeof PartialQuerySchemaSchema.infer

export const PatchesSchemaSchema = type(
  type(
    type({
      op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe(
        'JSON patch operation type',
      ),
      path: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "A [JSON pointer](https://tools.ietf.org/html/rfc6901) to a location within the target document where the operation is performed.\n\nThe *effective path* is this value prefixed with the API call's `path` parameter.\n\nThe server will return a *bad request* (404) response if:\n\n- The *parent* of the effective path does not refer to an existing document\n- For **remove** and **replace** operations, the effective path does not refer to an existing document.",
        ),
      'value?': type({ '[string]': 'unknown' }).describe('The value to add, replace or test.'),
    }).describe('A JSON patch operation'),
  ).array(),
)
  .and(type('unknown[] >= 1'))
  .describe('A list of one or more [JSON patch operations](http://jsonpatch.com/)')

export type PatchesSchema = typeof PatchesSchemaSchema.infer

export const QSchemaSchema = type({ '[string]': 'unknown' })

export type QSchema = typeof QSchemaSchema.infer

export const QueryInputSchemaSchema = type({ '[string]': 'unknown' })

export type QueryInputSchema = typeof QueryInputSchemaSchema.infer

export const WebhookInputSchemaSchema = type({ '[string]': 'unknown' })

export type WebhookInputSchema = typeof WebhookInputSchemaSchema.infer

export const BundlesParameterParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ExplainParameterParamsSchema = type('string')
export const IdParameterParamsSchema = type('string')
export const IfNoneMatchParameterParamsSchema = type('string')
export const InputParameterParamsSchema = type({ '[string]': 'unknown' })
export const InstrumentParameterParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const MetricsParameterParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PathParameterParamsSchema = type('string')
export const PluginsParameterParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const PrettyParameterParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ProvenanceParameterParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QParameterParamsSchema = type('string')
export const WebhookPathParameterParamsSchema = type('string')

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: _400Schema } },
  description: 'Bad request',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: _404Schema } },
  description: 'Not found (for example, a requested policy module or document does not exist)',
}
export const ServerErrorResponseResponse = {
  content: { 'application/json': { schema: _400Schema } },
  description: 'Server error',
}
export const SuccessQueryResponse = {
  content: {
    'application/json': {
      schema: type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema),
    },
  },
  description: 'Success',
}
export const SuccessResponseResponse = {
  content: {
    'application/json': {
      schema: type(
        type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema),
      ).and(_200ExplanationsSchema),
    },
  },
  description: 'Success',
}
export const SuccessResultResponse = {
  content: { 'application/json': { schema: _200ResultSchema } },
  description: 'Success',
}
export const SuccessSingleResultResponse = {
  content: { 'application/json': { schema: _200SingleResultSchema } },
  description: 'Success',
}
export const SuccessZipResponseResponse = {
  content: { 'application/gzip': { schema: type('File') } },
  description: "Success. You will find a gzip file is in the response's message body",
}

export const postHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': QueryInputSchemaSchema['~standard'] },
})

export const getHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'bundles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'plugins?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV0DataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema),
    ).and(_200ExplanationsSchema)['~standard'],
  },
})

export const postV1CompileHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'explain?': 'string',
      'metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'instrument?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': PartialQuerySchemaSchema['~standard'] },
  response: {
    '~standard': type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema)[
      '~standard'
    ],
  },
})

export const getV1ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': _200SingleResultSchema['~standard'] },
})

export const getV1DataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'input?': type({ '[string]': 'unknown' }),
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'provenance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'explain?': 'string',
      'metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'instrument?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema),
    ).and(_200ExplanationsSchema)['~standard'],
  },
})

export const putV1DataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  json: { '~standard': DataSchemaSchema['~standard'] },
})

export const postV1DataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'provenance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'explain?': 'string',
      'metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'instrument?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema),
    ).and(_200ExplanationsSchema)['~standard'],
  },
})

export const deleteV1DataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
})

export const patchV1DataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  json: { '~standard': PatchesSchemaSchema['~standard'] },
})

export const getV1PoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': _200ResultSchema['~standard'] },
})

export const getV1PoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': _200ResultSchema['~standard'] },
})

export const putV1PoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': _200ResultSchema['~standard'] },
})

export const deleteV1PoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type(_200ResultSchema).and(_200ProvenanceSchema)).and(_200MetricsSchema),
    ).and(_200ExplanationsSchema)['~standard'],
  },
})

export const getV1QueryHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'explain?': 'string',
      'metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema)[
      '~standard'
    ],
  },
})

export const postV1QueryHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'explain?': 'string',
      'metrics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(type(_200ResultSchema).and(_200MetricsSchema)).and(_200ExplanationsSchema)[
      '~standard'
    ],
  },
})
