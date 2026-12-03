import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const _400Schema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The error code name', jsonSchemaExamples: ['invalid_parameter'] }),
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The error code name',
            jsonSchemaExamples: ['rego_unsafe_var_error'],
          }),
        ),
        location: Schema.optionalKey(
          Schema.Struct({
            col: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The column in the policy module where the error occurred',
                jsonSchemaExamples: [1],
              }),
            ),
            file: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The policy module name that generated the error',
                jsonSchemaExamples: ['example1'],
              }),
            ),
            row: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The line number in the policy module where the error occurred',
                jsonSchemaExamples: [3],
              }),
            ),
          }).annotate({ description: 'Where the error occurred' }),
        ),
        message: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'A general description of the error',
            jsonSchemaExamples: ['var x is unsafe'],
          }),
        ),
      }),
    )
      .check(Schema.isUnique())
      .annotate({
        description:
          'Errors that may have been generated during the parse, compile, or installation of a policy module',
      }),
  ),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The description of the error',
    jsonSchemaExamples: ['error(s) occurred while compiling module(s)'],
  }),
})

export type _400 = Schema.Schema.Type<typeof _400Schema>

export const _404Schema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The error code name', jsonSchemaExamples: ['resource_not_found'] }),
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The description of the error (including the name of any undefined policy module)',
    jsonSchemaExamples: ['storage_not_found_error: policy id \\"partial\\"'],
  }),
})

export type _404 = Schema.Schema.Type<typeof _404Schema>

export const _200ExplanationsSchema = Schema.Struct({
  explanation: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        locals: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }),
              ),
              value: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ).annotate({
            description: "The query's term bindings at the point when the trace event was emitted.",
          }),
        ),
        node: Schema.optionalKey(
          Schema.Struct({
            index: Schema.optionalKey(Schema.Number.annotate({ description: 'Node number' })),
            terms: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['var'] })),
                  value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['$term1'] }),
                  ),
                }),
              ),
            ),
          }).annotate({
            description: 'The AST element associated with the evaluation step.',
            jsonSchemaExternalDocs: {
              description: 'AST',
              url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
            },
          }),
        ),
        op: Schema.optionalKey(
          Schema.Literals(['enter', 'exit', 'eval', 'fail', 'redo']).annotate({
            description:
              'The kind of *trace event*\n\nEach trace event represents a step in the query evaluation process. Trace events are emitted at the following points:\n- enter - before a body or rule is evaluated\n- exit - after a body or rule has evaluated successfully\n- eval - before an expression is evaluated\n- fail - after an expression has evaluated to false.\n- redo - before evaluation restarts from a body, rule, or expression.\n\nBy default, OPA searches for all sets of term bindings that make all expressions in the query evaluate to true. Because there may be multiple answers, the search can restart when OPA determines the query is true or false. When the search restarts, a *redo trace event* is emitted.',
            jsonSchemaExamples: ['enter'],
          }),
        ),
        parent_id: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The parent query. Use this field to identify trace events from related queries.\n\nFor example, if query A references rule R, trace events emitted when evaluating rule R will have the *parent_id* field set to query A’s *query_id*.',
            jsonSchemaExamples: [0],
          }),
        ),
        query_id: Schema.optionalKey(
          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The query that the trace event was emitted for. Use this field to distinguish trace events emitted by from different queries.',
            jsonSchemaExamples: [0],
          }),
        ),
        type: Schema.optionalKey(
          Schema.Literals(['expr', 'rule', 'body']).annotate({
            description: 'The type of the **node** field',
            jsonSchemaExamples: ['expr'],
          }),
        ),
      }),
    ),
  ),
})

export type _200Explanations = Schema.Schema.Type<typeof _200ExplanationsSchema>

export const _200MetricsSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    Schema.Struct({
      counter_server_query_cache_hit: Schema.optionalKey(
        Schema.Number.annotate({
          description: '*Description is forthcoming*',
          jsonSchemaExamples: [0],
        }),
      ),
      timer_query_compile_stage_build_comprehension_index_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [43000],
        }),
      ),
      timer_query_compile_stage_check_safety_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [852000],
        }),
      ),
      timer_query_compile_stage_check_types_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [577000],
        }),
      ),
      timer_query_compile_stage_check_undefined_funcs_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [426000],
        }),
      ),
      timer_query_compile_stage_check_unsafe_builtins_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [14000],
        }),
      ),
      timer_query_compile_stage_resolve_refs_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [3000],
        }),
      ),
      timer_query_compile_stage_rewrite_comprehension_terms_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [329000],
        }),
      ),
      timer_query_compile_stage_rewrite_dynamic_terms_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [27000],
        }),
      ),
      timer_query_compile_stage_rewrite_expr_terms_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [40000],
        }),
      ),
      timer_query_compile_stage_rewrite_local_vars_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [187000],
        }),
      ),
      timer_query_compile_stage_rewrite_to_capture_value_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [1178000],
        }),
      ),
      timer_query_compile_stage_rewrite_with_values_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          jsonSchemaExamples: [23000],
        }),
      ),
      timer_rego_input_parse_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanonseconds) to parse the input',
          jsonSchemaExamples: [69994],
        }),
      ),
      timer_rego_module_compile_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanonseconds) to compile the loaded policy modules',
          jsonSchemaExamples: [69994],
        }),
      ),
      timer_rego_module_parse_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanoseconds) to parse the input policy module',
          jsonSchemaExamples: [12345],
        }),
      ),
      timer_rego_query_compile_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanoseconds) to compile the query',
          jsonSchemaExamples: [4096],
        }),
      ),
      timer_rego_query_eval_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanonseconds) to evaluate the query',
          jsonSchemaExamples: [69994],
        }),
      ),
      timer_rego_query_parse_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanoseconds) to parse the query',
          jsonSchemaExamples: [4096],
        }),
      ),
      timer_server_handler_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Time taken (in nanoseconds) to handle the API request',
          jsonSchemaExamples: [631000],
        }),
      ),
      timer_server_read_bytes_ns: Schema.optionalKey(
        Schema.Number.annotate({
          description: '*Description is forthcoming*',
          jsonSchemaExamples: [631000],
        }),
      ),
    }),
  ),
})

export type _200Metrics = Schema.Schema.Type<typeof _200MetricsSchema>

export const _200ProvenanceSchema = Schema.Struct({
  provenance: Schema.optionalKey(
    Schema.Struct({
      build_commit: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The Git commit id of this OPA build.',
          jsonSchemaExamples: ['4c6e524'],
        }),
      ),
      build_hostname: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The hostname where this instance was built.',
          jsonSchemaExamples: ['3bb58334a5a9'],
        }),
      ),
      build_timestamp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'When this OPA instance was built (in [ISO8601 format](https://www.w3.org/TR/NOTE-datetime))',
        }),
      ),
      bundles: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          description: 'A set of key-value pairs describing each bundle activated on the server.',
        }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'The version of this OPA instance' }),
      ),
    }),
  ),
})

export type _200Provenance = Schema.Schema.Type<typeof _200ProvenanceSchema>

export const _200ResultSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        ast: Schema.optionalKey(
          Schema.Struct({
            package: Schema.optionalKey(
              Schema.Struct({
                path: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.Literals(['import', 'package']).annotate({
                          description: 'The type of the path operation',
                          jsonSchemaExamples: ['import'],
                        }),
                      ),
                      value: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The path variable',
                          jsonSchemaExamples: ['data.opa.example'],
                        }),
                      ),
                    }),
                  ).annotate({ description: 'The path to the package' }),
                ),
              }),
            ),
            rules: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  body: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        index: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'The location of this term in the list (starts at 0)',
                            jsonSchemaExamples: [1],
                          }),
                        ),
                        terms: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              type: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'The type of the term variable',
                                  jsonSchemaExamples: ['var'],
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    type: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }),
                                ).annotate({
                                  description: 'The list of types and values for the term variable',
                                }),
                              ),
                            }),
                          ).annotate({ description: 'The type/value pairing for this term' }),
                        ),
                      }),
                    ).annotate({ description: 'A list of the terms in this rule' }),
                  ),
                  head: Schema.optionalKey(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.Struct({
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The type of the head',
                              jsonSchemaExamples: ['var'],
                            }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The value of the head',
                              jsonSchemaExamples: ['$0'],
                            }),
                          ),
                        }).annotate({ description: "The type/value pairing for this rule's head" }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The head of the rule',
                          jsonSchemaExamples: ['violations'],
                        }),
                      ),
                    }),
                  ),
                }),
              )
                .check(Schema.isUnique())
                .annotate({
                  description:
                    'When OPA evaluates a rule, it generates the content of a [virtual documents](https://www.openpolicyagent.org/docs/latest/philosophy/#the-opa-document-model)',
                  jsonSchemaExternalDocs: {
                    description: 'Rules',
                    url: 'https://www.openpolicyagent.org/docs/latest/policy-language/#rules',
                  },
                }),
            ),
          }).annotate({
            description:
              'The types for declarations and runtime objects passed to your implementation. This consists of an abstract syntax tree (AST) of policy modules, package and import declarations, rules, expressions, and terms.',
            jsonSchemaExternalDocs: {
              description: 'AST',
              url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
            },
          }),
        ),
        id: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The name of a policy module',
            jsonSchemaExamples: ['example2'],
          }),
        ),
        raw: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'A string representation of the full Rego policy',
            jsonSchemaExamples: [
              'package opa.examples\\n\\nimport data.servers\\n\\nviolations[server] {\\n\\tserver = servers[_]\\n\\tserver.protocols[_] = \\"http\\"\\n\\tpublic_servers[server]\\n}\\n',
            ],
          }),
        ),
      }),
    ),
  ),
})

export type _200Result = Schema.Schema.Type<typeof _200ResultSchema>

export const _200SingleResultSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Struct({
      bundles: Schema.optionalKey(
        Schema.Struct({
          authz: Schema.optionalKey(
            Schema.Struct({
              service: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'Service', jsonSchemaExamples: ['acmecorp'] }),
              ),
            }).annotate({ description: 'Auth' }),
          ),
        }).annotate({ description: 'Bundles' }),
      ),
      decision_logs: Schema.optionalKey(
        Schema.Struct({
          service: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Service', jsonSchemaExamples: ['acmecorp'] }),
          ),
        }).annotate({ description: 'Logs' }),
      ),
      default_authorization_decision: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/system/authz/allow'] }),
      ),
      default_decision: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/system/main'] }),
      ),
      keys: Schema.optionalKey(
        Schema.Struct({
          'global-key': Schema.optionalKey(
            Schema.Struct({
              scope: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'Scope', jsonSchemaExamples: ['read'] }),
              ),
            }).annotate({ description: 'Global Key' }),
          ),
        }).annotate({ description: 'Keys' }),
      ),
      labels: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Label ID', jsonSchemaExamples: ['test-id'] }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Version', jsonSchemaExamples: ['0.27.0'] }),
          ),
        }).annotate({ description: 'Labels' }),
      ),
      services: Schema.optionalKey(
        Schema.Struct({
          acmecorp: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['https://example.com/control-plane-api/v1'],
                }),
              ),
            }),
          ),
        }).annotate({ description: 'The types of services' }),
      ),
      status: Schema.optionalKey(
        Schema.Struct({
          service: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Service', jsonSchemaExamples: ['acmecorp'] }),
          ),
        }).annotate({ description: 'Status' }),
      ),
    }),
  ),
})

export type _200SingleResult = Schema.Schema.Type<typeof _200SingleResultSchema>

export const DataSchemaSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: ['{\n  "users": {\n    "user-id-1": {\n      "isAdmin": true\n    }\n  }\n}'],
})

export type DataSchema = Schema.Schema.Type<typeof DataSchemaSchema>

export const InputSchemaSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  jsonSchemaExamples: ['{\n  "input": {\n   "example": {\n     "flag": true\n     }\n   }\n }'],
})

export type InputSchema = Schema.Schema.Type<typeof InputSchemaSchema>

export const PartialQuerySchemaSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  jsonSchemaExamples: [
    '{\n  "query": "data.example.allow == true",\n  "input": {\n    "subject": {\n      "clearance_level": 4\n    }\n  },\n  "unknowns": [\n    "data.reports"\n    ]\n}',
  ],
})

export type PartialQuerySchema = Schema.Schema.Type<typeof PartialQuerySchemaSchema>

export const PatchesSchemaSchema = Schema.Array(
  Schema.Struct({
    op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
      description: 'JSON patch operation type',
      jsonSchemaExamples: ['add'],
    }),
    path: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({
      description:
        "A [JSON pointer](https://tools.ietf.org/html/rfc6901) to a location within the target document where the operation is performed.\n\nThe *effective path* is this value prefixed with the API call's `path` parameter.\n\nThe server will return a *bad request* (404) response if:\n\n- The *parent* of the effective path does not refer to an existing document\n- For **remove** and **replace** operations, the effective path does not refer to an existing document.",
      jsonSchemaExamples: ['-'],
    }),
    value: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description: 'The value to add, replace or test.',
        jsonSchemaExamples: [
          '{\n  "id": "s5",\n  "name": "job",\n  "protocols": ["amqp"],\n  "ports": ["p3"]\n}',
        ],
      }),
    ),
  }).annotate({ description: 'A JSON patch operation' }),
)
  .check(Schema.isMinLength(1))
  .annotate({ description: 'A list of one or more [JSON patch operations](http://jsonpatch.com/)' })

export type PatchesSchema = Schema.Schema.Type<typeof PatchesSchemaSchema>

export const QSchemaSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  jsonSchemaExamples: [
    '{\n  "query": "data.servers[i].ports[_] = \\"p2\\"; data.servers[i].name = name"\n}',
  ],
})

export type QSchema = Schema.Schema.Type<typeof QSchemaSchema>

export const QueryInputSchemaSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  jsonSchemaExamples: ['{\n  "user": ["alice"]\n}'],
})

export type QueryInputSchema = Schema.Schema.Type<typeof QueryInputSchemaSchema>

export const WebhookInputSchemaSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  jsonSchemaExamples: ['{\n  "example": {\n    "flag": true\n    }\n }'],
})

export type WebhookInputSchema = Schema.Schema.Type<typeof WebhookInputSchemaSchema>

export const BundlesParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ExplainParameterParamsSchema = Schema.String
export const IdParameterParamsSchema = Schema.String
export const IfNoneMatchParameterParamsSchema = Schema.String
export const InputParameterParamsSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  jsonSchemaExamples: [{ input: { example: { flag: true } } }],
})
export const InstrumentParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const MetricsParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const PathParameterParamsSchema = Schema.String
export const PluginsParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const PrettyParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ProvenanceParameterParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QParameterParamsSchema = Schema.String
export const WebhookPathParameterParamsSchema = Schema.String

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
      schema: (() => {
        const M0 = _200ResultSchema
        const M1 = _200MetricsSchema
        const M2 = _200ExplanationsSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  description: 'Success',
}
export const SuccessResponseResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = _200ResultSchema
        const M1 = _200ProvenanceSchema
        const M2 = _200MetricsSchema
        const M3 = _200ExplanationsSchema
        const isAll = (
          input: unknown,
        ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
          Schema.is(M0)(input) &&
          Schema.is(M1)(input) &&
          Schema.is(M2)(input) &&
          Schema.is(M3)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
                Schema.decodeUnknownEffect(M3)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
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
  content: { 'application/gzip': { schema: Schema.instanceOf(File) } },
  description: "Success. You will find a gzip file is in the response's message body",
}

export const postHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(QueryInputSchemaSchema),
})

export const getHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bundles: Schema.optionalKey(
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
      plugins: Schema.optionalKey(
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
    }),
  ),
})

export const postV0DataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200ProvenanceSchema
      const M2 = _200MetricsSchema
      const M3 = _200ExplanationsSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postV1CompileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
      explain: Schema.optionalKey(Schema.String),
      metrics: Schema.optionalKey(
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
      instrument: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(PartialQuerySchemaSchema),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200MetricsSchema
      const M2 = _200ExplanationsSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getV1ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(_200SingleResultSchema),
})

export const getV1DataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      input: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.Unknown).annotate({
          jsonSchemaExamples: [{ input: { example: { flag: true } } }],
        }),
      ),
      pretty: Schema.optionalKey(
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
      provenance: Schema.optionalKey(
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
      explain: Schema.optionalKey(Schema.String),
      metrics: Schema.optionalKey(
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
      instrument: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200ProvenanceSchema
      const M2 = _200MetricsSchema
      const M3 = _200ExplanationsSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const putV1DataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DataSchemaSchema),
})

export const postV1DataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
      provenance: Schema.optionalKey(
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
      explain: Schema.optionalKey(Schema.String),
      metrics: Schema.optionalKey(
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
      instrument: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200ProvenanceSchema
      const M2 = _200MetricsSchema
      const M3 = _200ExplanationsSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteV1DataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
})

export const patchV1DataPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  json: Schema.toStandardSchemaV1(PatchesSchemaSchema),
})

export const getV1PoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(_200ResultSchema),
})

export const getV1PoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(_200ResultSchema),
})

export const putV1PoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
      metrics: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(_200ResultSchema),
})

export const deleteV1PoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200ProvenanceSchema
      const M2 = _200MetricsSchema
      const M3 = _200ExplanationsSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getV1QueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      pretty: Schema.optionalKey(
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
      explain: Schema.optionalKey(Schema.String),
      metrics: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200MetricsSchema
      const M2 = _200ExplanationsSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postV1QueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(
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
      explain: Schema.optionalKey(Schema.String),
      metrics: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = _200ResultSchema
      const M1 = _200MetricsSchema
      const M2 = _200ExplanationsSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
