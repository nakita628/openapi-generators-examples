import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const _400Schema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The error code name'),
    v.metadata({ examples: ['invalid_parameter'] }),
  ),
  errors: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              code: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('The error code name'),
                v.metadata({ examples: ['rego_unsafe_var_error'] }),
              ),
              location: v.pipe(
                v.partial(
                  v.object({
                    col: v.pipe(
                      v.number(),
                      v.description('The column in the policy module where the error occurred'),
                      v.metadata({ examples: [1] }),
                    ),
                    file: v.pipe(
                      v.string(),
                      v.description('The policy module name that generated the error'),
                      v.metadata({ examples: ['example1'] }),
                    ),
                    row: v.pipe(
                      v.number(),
                      v.description(
                        'The line number in the policy module where the error occurred',
                      ),
                      v.metadata({ examples: [3] }),
                    ),
                  }),
                ),
                v.description('Where the error occurred'),
              ),
              message: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('A general description of the error'),
                v.metadata({ examples: ['var x is unsafe'] }),
              ),
            }),
          ),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Errors that may have been generated during the parse, compile, or installation of a policy module',
      ),
    ),
  ),
  message: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The description of the error'),
    v.metadata({ examples: ['error(s) occurred while compiling module(s)'] }),
  ),
})

export type _400 = v.InferOutput<typeof _400Schema>

export const _404Schema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The error code name'),
    v.metadata({ examples: ['resource_not_found'] }),
  ),
  message: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'The description of the error (including the name of any undefined policy module)',
    ),
    v.metadata({ examples: ['storage_not_found_error: policy id \\"partial\\"'] }),
  ),
})

export type _404 = v.InferOutput<typeof _404Schema>

export const _200ExplanationsSchema = v.partial(
  v.object({
    explanation: v.array(
      v.partial(
        v.object({
          locals: v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.partial(v.object({ type: v.string(), value: v.string() })),
                  value: v.partial(v.object({ type: v.string(), value: v.string() })),
                }),
              ),
            ),
            v.description(
              "The query's term bindings at the point when the trace event was emitted.",
            ),
          ),
          node: v.pipe(
            v.partial(
              v.object({
                index: v.pipe(v.number(), v.description('Node number')),
                terms: v.array(
                  v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['var'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['$term1'] })),
                    }),
                  ),
                ),
              }),
            ),
            v.description('The AST element associated with the evaluation step.'),
            v.metadata({
              externalDocs: {
                description: 'AST',
                url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
              },
            }),
          ),
          op: v.pipe(
            v.picklist(['enter', 'exit', 'eval', 'fail', 'redo']),
            v.description(
              'The kind of *trace event*\n\nEach trace event represents a step in the query evaluation process. Trace events are emitted at the following points:\n- enter - before a body or rule is evaluated\n- exit - after a body or rule has evaluated successfully\n- eval - before an expression is evaluated\n- fail - after an expression has evaluated to false.\n- redo - before evaluation restarts from a body, rule, or expression.\n\nBy default, OPA searches for all sets of term bindings that make all expressions in the query evaluate to true. Because there may be multiple answers, the search can restart when OPA determines the query is true or false. When the search restarts, a *redo trace event* is emitted.',
            ),
            v.metadata({ examples: ['enter'] }),
          ),
          parent_id: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'The parent query. Use this field to identify trace events from related queries.\n\nFor example, if query A references rule R, trace events emitted when evaluating rule R will have the *parent_id* field set to query A’s *query_id*.',
            ),
            v.metadata({ examples: [0] }),
          ),
          query_id: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'The query that the trace event was emitted for. Use this field to distinguish trace events emitted by from different queries.',
            ),
            v.metadata({ examples: [0] }),
          ),
          type: v.pipe(
            v.picklist(['expr', 'rule', 'body']),
            v.description('The type of the **node** field'),
            v.metadata({ examples: ['expr'] }),
          ),
        }),
      ),
    ),
  }),
)

export type _200Explanations = v.InferOutput<typeof _200ExplanationsSchema>

export const _200MetricsSchema = v.partial(
  v.object({
    metrics: v.partial(
      v.object({
        counter_server_query_cache_hit: v.pipe(
          v.number(),
          v.description('*Description is forthcoming*'),
          v.metadata({ examples: [0] }),
        ),
        timer_query_compile_stage_build_comprehension_index_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [43000] }),
        ),
        timer_query_compile_stage_check_safety_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [852000] }),
        ),
        timer_query_compile_stage_check_types_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [577000] }),
        ),
        timer_query_compile_stage_check_undefined_funcs_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [426000] }),
        ),
        timer_query_compile_stage_check_unsafe_builtins_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [14000] }),
        ),
        timer_query_compile_stage_resolve_refs_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [3000] }),
        ),
        timer_query_compile_stage_rewrite_comprehension_terms_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [329000] }),
        ),
        timer_query_compile_stage_rewrite_dynamic_terms_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [27000] }),
        ),
        timer_query_compile_stage_rewrite_expr_terms_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [40000] }),
        ),
        timer_query_compile_stage_rewrite_local_vars_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [187000] }),
        ),
        timer_query_compile_stage_rewrite_to_capture_value_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [1178000] }),
        ),
        timer_query_compile_stage_rewrite_with_values_ns: v.pipe(
          v.number(),
          v.description('(Only returned if `instrument` is true.) *Description is forthcoming*'),
          v.metadata({ examples: [23000] }),
        ),
        timer_rego_input_parse_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanonseconds) to parse the input'),
          v.metadata({ examples: [69994] }),
        ),
        timer_rego_module_compile_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanonseconds) to compile the loaded policy modules'),
          v.metadata({ examples: [69994] }),
        ),
        timer_rego_module_parse_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanoseconds) to parse the input policy module'),
          v.metadata({ examples: [12345] }),
        ),
        timer_rego_query_compile_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanoseconds) to compile the query'),
          v.metadata({ examples: [4096] }),
        ),
        timer_rego_query_eval_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanonseconds) to evaluate the query'),
          v.metadata({ examples: [69994] }),
        ),
        timer_rego_query_parse_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanoseconds) to parse the query'),
          v.metadata({ examples: [4096] }),
        ),
        timer_server_handler_ns: v.pipe(
          v.number(),
          v.description('Time taken (in nanoseconds) to handle the API request'),
          v.metadata({ examples: [631000] }),
        ),
        timer_server_read_bytes_ns: v.pipe(
          v.number(),
          v.description('*Description is forthcoming*'),
          v.metadata({ examples: [631000] }),
        ),
      }),
    ),
  }),
)

export type _200Metrics = v.InferOutput<typeof _200MetricsSchema>

export const _200ProvenanceSchema = v.partial(
  v.object({
    provenance: v.partial(
      v.object({
        build_commit: v.pipe(
          v.string(),
          v.description('The Git commit id of this OPA build.'),
          v.metadata({ examples: ['4c6e524'] }),
        ),
        build_hostname: v.pipe(
          v.string(),
          v.description('The hostname where this instance was built.'),
          v.metadata({ examples: ['3bb58334a5a9'] }),
        ),
        build_timestamp: v.pipe(
          v.string(),
          v.description(
            'When this OPA instance was built (in [ISO8601 format](https://www.w3.org/TR/NOTE-datetime))',
          ),
        ),
        bundles: v.pipe(
          v.record(v.string(), v.any()),
          v.description('A set of key-value pairs describing each bundle activated on the server.'),
        ),
        version: v.pipe(v.string(), v.description('The version of this OPA instance')),
      }),
    ),
  }),
)

export type _200Provenance = v.InferOutput<typeof _200ProvenanceSchema>

export const _200ResultSchema = v.partial(
  v.object({
    result: v.array(
      v.partial(
        v.object({
          ast: v.pipe(
            v.partial(
              v.object({
                package: v.partial(
                  v.object({
                    path: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            type: v.pipe(
                              v.picklist(['import', 'package']),
                              v.description('The type of the path operation'),
                              v.metadata({ examples: ['import'] }),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('The path variable'),
                              v.metadata({ examples: ['data.opa.example'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description('The path to the package'),
                    ),
                  }),
                ),
                rules: v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          body: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  index: v.pipe(
                                    v.number(),
                                    v.description(
                                      'The location of this term in the list (starts at 0)',
                                    ),
                                    v.metadata({ examples: [1] }),
                                  ),
                                  terms: v.pipe(
                                    v.array(
                                      v.partial(
                                        v.object({
                                          type: v.pipe(
                                            v.string(),
                                            v.description('The type of the term variable'),
                                            v.metadata({ examples: ['var'] }),
                                          ),
                                          value: v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({ type: v.string(), value: v.string() }),
                                              ),
                                            ),
                                            v.description(
                                              'The list of types and values for the term variable',
                                            ),
                                          ),
                                        }),
                                      ),
                                    ),
                                    v.description('The type/value pairing for this term'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('A list of the terms in this rule'),
                          ),
                          head: v.partial(
                            v.object({
                              key: v.pipe(
                                v.partial(
                                  v.object({
                                    type: v.pipe(
                                      v.string(),
                                      v.description('The type of the head'),
                                      v.metadata({ examples: ['var'] }),
                                    ),
                                    value: v.pipe(
                                      v.string(),
                                      v.description('The value of the head'),
                                      v.metadata({ examples: ['$0'] }),
                                    ),
                                  }),
                                ),
                                v.description("The type/value pairing for this rule's head"),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('The head of the rule'),
                                v.metadata({ examples: ['violations'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(
                    'When OPA evaluates a rule, it generates the content of a [virtual documents](https://www.openpolicyagent.org/docs/latest/philosophy/#the-opa-document-model)',
                  ),
                  v.metadata({
                    externalDocs: {
                      description: 'Rules',
                      url: 'https://www.openpolicyagent.org/docs/latest/policy-language/#rules',
                    },
                  }),
                ),
              }),
            ),
            v.description(
              'The types for declarations and runtime objects passed to your implementation. This consists of an abstract syntax tree (AST) of policy modules, package and import declarations, rules, expressions, and terms.',
            ),
            v.metadata({
              externalDocs: {
                description: 'AST',
                url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
              },
            }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The name of a policy module'),
            v.metadata({ examples: ['example2'] }),
          ),
          raw: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('A string representation of the full Rego policy'),
            v.metadata({
              examples: [
                'package opa.examples\\n\\nimport data.servers\\n\\nviolations[server] {\\n\\tserver = servers[_]\\n\\tserver.protocols[_] = \\"http\\"\\n\\tpublic_servers[server]\\n}\\n',
              ],
            }),
          ),
        }),
      ),
    ),
  }),
)

export type _200Result = v.InferOutput<typeof _200ResultSchema>

export const _200SingleResultSchema = v.partial(
  v.object({
    result: v.partial(
      v.object({
        bundles: v.pipe(
          v.partial(
            v.object({
              authz: v.pipe(
                v.partial(
                  v.object({
                    service: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('Service'),
                      v.metadata({ examples: ['acmecorp'] }),
                    ),
                  }),
                ),
                v.description('Auth'),
              ),
            }),
          ),
          v.description('Bundles'),
        ),
        decision_logs: v.pipe(
          v.partial(
            v.object({
              service: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('Service'),
                v.metadata({ examples: ['acmecorp'] }),
              ),
            }),
          ),
          v.description('Logs'),
        ),
        default_authorization_decision: v.pipe(
          v.string(),
          v.metadata({ examples: ['/system/authz/allow'] }),
        ),
        default_decision: v.pipe(v.string(), v.metadata({ examples: ['/system/main'] })),
        keys: v.pipe(
          v.partial(
            v.object({
              'global-key': v.pipe(
                v.partial(
                  v.object({
                    scope: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1)),
                      v.description('Scope'),
                      v.metadata({ examples: ['read'] }),
                    ),
                  }),
                ),
                v.description('Global Key'),
              ),
            }),
          ),
          v.description('Keys'),
        ),
        labels: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('Label ID'),
                v.metadata({ examples: ['test-id'] }),
              ),
              version: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('Version'),
                v.metadata({ examples: ['0.27.0'] }),
              ),
            }),
          ),
          v.description('Labels'),
        ),
        services: v.pipe(
          v.partial(
            v.object({
              acmecorp: v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['https://example.com/control-plane-api/v1'] }),
                  ),
                }),
              ),
            }),
          ),
          v.description('The types of services'),
        ),
        status: v.pipe(
          v.partial(
            v.object({
              service: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('Service'),
                v.metadata({ examples: ['acmecorp'] }),
              ),
            }),
          ),
          v.description('Status'),
        ),
      }),
    ),
  }),
)

export type _200SingleResult = v.InferOutput<typeof _200SingleResultSchema>

export const DataSchemaSchema = v.pipe(
  v.any(),
  v.metadata({
    examples: ['{\n  "users": {\n    "user-id-1": {\n      "isAdmin": true\n    }\n  }\n}'],
  }),
)

export type DataSchema = v.InferOutput<typeof DataSchemaSchema>

export const InputSchemaSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({
    examples: ['{\n  "input": {\n   "example": {\n     "flag": true\n     }\n   }\n }'],
  }),
)

export type InputSchema = v.InferOutput<typeof InputSchemaSchema>

export const PartialQuerySchemaSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({
    examples: [
      '{\n  "query": "data.example.allow == true",\n  "input": {\n    "subject": {\n      "clearance_level": 4\n    }\n  },\n  "unknowns": [\n    "data.reports"\n    ]\n}',
    ],
  }),
)

export type PartialQuerySchema = v.InferOutput<typeof PartialQuerySchemaSchema>

export const PatchesSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.object({
          op: v.pipe(
            v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
            v.description('JSON patch operation type'),
            v.metadata({ examples: ['add'] }),
          ),
          path: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "A [JSON pointer](https://tools.ietf.org/html/rfc6901) to a location within the target document where the operation is performed.\n\nThe *effective path* is this value prefixed with the API call's `path` parameter.\n\nThe server will return a *bad request* (404) response if:\n\n- The *parent* of the effective path does not refer to an existing document\n- For **remove** and **replace** operations, the effective path does not refer to an existing document.",
            ),
            v.metadata({ examples: ['-'] }),
          ),
          value: v.optional(
            v.pipe(
              v.record(v.string(), v.any()),
              v.description('The value to add, replace or test.'),
              v.metadata({
                examples: [
                  '{\n  "id": "s5",\n  "name": "job",\n  "protocols": ["amqp"],\n  "ports": ["p3"]\n}',
                ],
              }),
            ),
          ),
        }),
        v.description('A JSON patch operation'),
      ),
    ),
    v.minLength(1),
  ),
  v.description('A list of one or more [JSON patch operations](http://jsonpatch.com/)'),
)

export type PatchesSchema = v.InferOutput<typeof PatchesSchemaSchema>

export const QSchemaSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({
    examples: [
      '{\n  "query": "data.servers[i].ports[_] = \\"p2\\"; data.servers[i].name = name"\n}',
    ],
  }),
)

export type QSchema = v.InferOutput<typeof QSchemaSchema>

export const QueryInputSchemaSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({ examples: ['{\n  "user": ["alice"]\n}'] }),
)

export type QueryInputSchema = v.InferOutput<typeof QueryInputSchemaSchema>

export const WebhookInputSchemaSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({ examples: ['{\n  "example": {\n    "flag": true\n    }\n }'] }),
)

export type WebhookInputSchema = v.InferOutput<typeof WebhookInputSchemaSchema>

export const BundlesParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ExplainParameterParamsSchema = v.string()
export const IdParameterParamsSchema = v.string()
export const IfNoneMatchParameterParamsSchema = v.string()
export const InputParameterParamsSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({ examples: [{ input: { example: { flag: true } } }] }),
)
export const InstrumentParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const MetricsParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PathParameterParamsSchema = v.string()
export const PluginsParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const PrettyParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ProvenanceParameterParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QParameterParamsSchema = v.string()
export const WebhookPathParameterParamsSchema = v.string()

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
      schema: v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
    },
  },
  description: 'Success',
}
export const SuccessResponseResponse = {
  content: {
    'application/json': {
      schema: v.intersect([
        _200ResultSchema,
        _200ProvenanceSchema,
        _200MetricsSchema,
        _200ExplanationsSchema,
      ]),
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
  content: { 'application/gzip': { schema: v.file() } },
  description: "Success. You will find a gzip file is in the response's message body",
}

export const postHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: QueryInputSchemaSchema,
})

export const getHealthHandler = defineHandler({
  query: v.partial(
    v.object({
      bundles: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      plugins: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postV0DataPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
})

export const postV1CompileHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      explain: v.string(),
      metrics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      instrument: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: PartialQuerySchemaSchema,
  response: v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
})

export const getV1ConfigHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: _200SingleResultSchema,
})

export const getV1DataPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      input: v.pipe(
        v.record(v.string(), v.any()),
        v.metadata({ examples: [{ input: { example: { flag: true } } }] }),
      ),
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      provenance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      explain: v.string(),
      metrics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      instrument: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
})

export const putV1DataPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  json: DataSchemaSchema,
})

export const postV1DataPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      provenance: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      explain: v.string(),
      metrics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      instrument: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
})

export const deleteV1DataPathHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const patchV1DataPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  json: PatchesSchemaSchema,
})

export const getV1PoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: _200ResultSchema,
})

export const getV1PoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: _200ResultSchema,
})

export const putV1PoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      metrics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: _200ResultSchema,
})

export const deleteV1PoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([
    _200ResultSchema,
    _200ProvenanceSchema,
    _200MetricsSchema,
    _200ExplanationsSchema,
  ]),
})

export const getV1QueryHandler = defineHandler({
  query: v.object({
    q: v.string(),
    pretty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    explain: v.optional(v.string()),
    metrics: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
})

export const postV1QueryHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      explain: v.string(),
      metrics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
})
