import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const _400Schema = z.object({
  code: z
    .string()
    .min(1)
    .meta({ description: 'The error code name', examples: ['invalid_parameter'] }),
  errors: z
    .array(
      z.object({
        code: z
          .string()
          .min(1)
          .meta({ description: 'The error code name', examples: ['rego_unsafe_var_error'] })
          .exactOptional(),
        location: z
          .object({
            col: z
              .number()
              .meta({
                description: 'The column in the policy module where the error occurred',
                examples: [1],
              })
              .exactOptional(),
            file: z
              .string()
              .meta({
                description: 'The policy module name that generated the error',
                examples: ['example1'],
              })
              .exactOptional(),
            row: z
              .number()
              .meta({
                description: 'The line number in the policy module where the error occurred',
                examples: [3],
              })
              .exactOptional(),
          })
          .meta({ description: 'Where the error occurred' })
          .exactOptional(),
        message: z
          .string()
          .min(1)
          .meta({
            description: 'A general description of the error',
            examples: ['var x is unsafe'],
          })
          .exactOptional(),
      }),
    )
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description:
        'Errors that may have been generated during the parse, compile, or installation of a policy module',
    })
    .exactOptional(),
  message: z
    .string()
    .min(1)
    .meta({
      description: 'The description of the error',
      examples: ['error(s) occurred while compiling module(s)'],
    }),
})

export type _400 = z.infer<typeof _400Schema>

export const _404Schema = z.object({
  code: z
    .string()
    .min(1)
    .meta({ description: 'The error code name', examples: ['resource_not_found'] }),
  message: z
    .string()
    .min(1)
    .meta({
      description:
        'The description of the error (including the name of any undefined policy module)',
      examples: ['storage_not_found_error: policy id \\"partial\\"'],
    }),
})

export type _404 = z.infer<typeof _404Schema>

export const _200ExplanationsSchema = z.object({
  explanation: z
    .array(
      z.object({
        locals: z
          .array(
            z.object({
              key: z
                .object({ type: z.string().exactOptional(), value: z.string().exactOptional() })
                .exactOptional(),
              value: z
                .object({ type: z.string().exactOptional(), value: z.string().exactOptional() })
                .exactOptional(),
            }),
          )
          .meta({
            description: "The query's term bindings at the point when the trace event was emitted.",
          })
          .exactOptional(),
        node: z
          .object({
            index: z.number().meta({ description: 'Node number' }).exactOptional(),
            terms: z
              .array(
                z.object({
                  type: z
                    .string()
                    .meta({ examples: ['var'] })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ examples: ['$term1'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The AST element associated with the evaluation step.',
            externalDocs: {
              description: 'AST',
              url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
            },
          })
          .exactOptional(),
        op: z
          .enum(['enter', 'exit', 'eval', 'fail', 'redo'])
          .meta({
            description:
              'The kind of *trace event*\n\nEach trace event represents a step in the query evaluation process. Trace events are emitted at the following points:\n- enter - before a body or rule is evaluated\n- exit - after a body or rule has evaluated successfully\n- eval - before an expression is evaluated\n- fail - after an expression has evaluated to false.\n- redo - before evaluation restarts from a body, rule, or expression.\n\nBy default, OPA searches for all sets of term bindings that make all expressions in the query evaluate to true. Because there may be multiple answers, the search can restart when OPA determines the query is true or false. When the search restarts, a *redo trace event* is emitted.',
            examples: ['enter'],
          })
          .exactOptional(),
        parent_id: z
          .number()
          .min(0)
          .meta({
            description:
              'The parent query. Use this field to identify trace events from related queries.\n\nFor example, if query A references rule R, trace events emitted when evaluating rule R will have the *parent_id* field set to query A’s *query_id*.',
            examples: [0],
          })
          .exactOptional(),
        query_id: z
          .number()
          .min(0)
          .meta({
            description:
              'The query that the trace event was emitted for. Use this field to distinguish trace events emitted by from different queries.',
            examples: [0],
          })
          .exactOptional(),
        type: z
          .enum(['expr', 'rule', 'body'])
          .meta({ description: 'The type of the **node** field', examples: ['expr'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type _200Explanations = z.infer<typeof _200ExplanationsSchema>

export const _200MetricsSchema = z.object({
  metrics: z
    .object({
      counter_server_query_cache_hit: z
        .number()
        .meta({ description: '*Description is forthcoming*', examples: [0] })
        .exactOptional(),
      timer_query_compile_stage_build_comprehension_index_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [43000],
        })
        .exactOptional(),
      timer_query_compile_stage_check_safety_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [852000],
        })
        .exactOptional(),
      timer_query_compile_stage_check_types_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [577000],
        })
        .exactOptional(),
      timer_query_compile_stage_check_undefined_funcs_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [426000],
        })
        .exactOptional(),
      timer_query_compile_stage_check_unsafe_builtins_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [14000],
        })
        .exactOptional(),
      timer_query_compile_stage_resolve_refs_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [3000],
        })
        .exactOptional(),
      timer_query_compile_stage_rewrite_comprehension_terms_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [329000],
        })
        .exactOptional(),
      timer_query_compile_stage_rewrite_dynamic_terms_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [27000],
        })
        .exactOptional(),
      timer_query_compile_stage_rewrite_expr_terms_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [40000],
        })
        .exactOptional(),
      timer_query_compile_stage_rewrite_local_vars_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [187000],
        })
        .exactOptional(),
      timer_query_compile_stage_rewrite_to_capture_value_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [1178000],
        })
        .exactOptional(),
      timer_query_compile_stage_rewrite_with_values_ns: z
        .number()
        .meta({
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
          examples: [23000],
        })
        .exactOptional(),
      timer_rego_input_parse_ns: z
        .number()
        .meta({ description: 'Time taken (in nanonseconds) to parse the input', examples: [69994] })
        .exactOptional(),
      timer_rego_module_compile_ns: z
        .number()
        .meta({
          description: 'Time taken (in nanonseconds) to compile the loaded policy modules',
          examples: [69994],
        })
        .exactOptional(),
      timer_rego_module_parse_ns: z
        .number()
        .meta({
          description: 'Time taken (in nanoseconds) to parse the input policy module',
          examples: [12345],
        })
        .exactOptional(),
      timer_rego_query_compile_ns: z
        .number()
        .meta({ description: 'Time taken (in nanoseconds) to compile the query', examples: [4096] })
        .exactOptional(),
      timer_rego_query_eval_ns: z
        .number()
        .meta({
          description: 'Time taken (in nanonseconds) to evaluate the query',
          examples: [69994],
        })
        .exactOptional(),
      timer_rego_query_parse_ns: z
        .number()
        .meta({ description: 'Time taken (in nanoseconds) to parse the query', examples: [4096] })
        .exactOptional(),
      timer_server_handler_ns: z
        .number()
        .meta({
          description: 'Time taken (in nanoseconds) to handle the API request',
          examples: [631000],
        })
        .exactOptional(),
      timer_server_read_bytes_ns: z
        .number()
        .meta({ description: '*Description is forthcoming*', examples: [631000] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type _200Metrics = z.infer<typeof _200MetricsSchema>

export const _200ProvenanceSchema = z.object({
  provenance: z
    .object({
      build_commit: z
        .string()
        .meta({ description: 'The Git commit id of this OPA build.', examples: ['4c6e524'] })
        .exactOptional(),
      build_hostname: z
        .string()
        .meta({
          description: 'The hostname where this instance was built.',
          examples: ['3bb58334a5a9'],
        })
        .exactOptional(),
      build_timestamp: z
        .string()
        .meta({
          description:
            'When this OPA instance was built (in [ISO8601 format](https://www.w3.org/TR/NOTE-datetime))',
        })
        .exactOptional(),
      bundles: z
        .record(z.string(), z.any())
        .meta({
          description: 'A set of key-value pairs describing each bundle activated on the server.',
        })
        .exactOptional(),
      version: z.string().meta({ description: 'The version of this OPA instance' }).exactOptional(),
    })
    .exactOptional(),
})

export type _200Provenance = z.infer<typeof _200ProvenanceSchema>

export const _200ResultSchema = z.object({
  result: z
    .array(
      z.object({
        ast: z
          .object({
            package: z
              .object({
                path: z
                  .array(
                    z.object({
                      type: z
                        .enum(['import', 'package'])
                        .meta({
                          description: 'The type of the path operation',
                          examples: ['import'],
                        })
                        .exactOptional(),
                      value: z
                        .string()
                        .meta({ description: 'The path variable', examples: ['data.opa.example'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'The path to the package' })
                  .exactOptional(),
              })
              .exactOptional(),
            rules: z
              .array(
                z.object({
                  body: z
                    .array(
                      z.object({
                        index: z
                          .number()
                          .meta({
                            description: 'The location of this term in the list (starts at 0)',
                            examples: [1],
                          })
                          .exactOptional(),
                        terms: z
                          .array(
                            z.object({
                              type: z
                                .string()
                                .meta({
                                  description: 'The type of the term variable',
                                  examples: ['var'],
                                })
                                .exactOptional(),
                              value: z
                                .array(
                                  z.object({
                                    type: z.string().exactOptional(),
                                    value: z.string().exactOptional(),
                                  }),
                                )
                                .meta({
                                  description: 'The list of types and values for the term variable',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'The type/value pairing for this term' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'A list of the terms in this rule' })
                    .exactOptional(),
                  head: z
                    .object({
                      key: z
                        .object({
                          type: z
                            .string()
                            .meta({ description: 'The type of the head', examples: ['var'] })
                            .exactOptional(),
                          value: z
                            .string()
                            .meta({ description: 'The value of the head', examples: ['$0'] })
                            .exactOptional(),
                        })
                        .meta({ description: "The type/value pairing for this rule's head" })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The head of the rule', examples: ['violations'] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .refine((val) => new Set(val).size === val.length)
              .meta({
                description:
                  'When OPA evaluates a rule, it generates the content of a [virtual documents](https://www.openpolicyagent.org/docs/latest/philosophy/#the-opa-document-model)',
                externalDocs: {
                  description: 'Rules',
                  url: 'https://www.openpolicyagent.org/docs/latest/policy-language/#rules',
                },
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The types for declarations and runtime objects passed to your implementation. This consists of an abstract syntax tree (AST) of policy modules, package and import declarations, rules, expressions, and terms.',
            externalDocs: {
              description: 'AST',
              url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
            },
          })
          .exactOptional(),
        id: z
          .string()
          .min(1)
          .meta({ description: 'The name of a policy module', examples: ['example2'] })
          .exactOptional(),
        raw: z
          .string()
          .min(1)
          .meta({
            description: 'A string representation of the full Rego policy',
            examples: [
              'package opa.examples\\n\\nimport data.servers\\n\\nviolations[server] {\\n\\tserver = servers[_]\\n\\tserver.protocols[_] = \\"http\\"\\n\\tpublic_servers[server]\\n}\\n',
            ],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type _200Result = z.infer<typeof _200ResultSchema>

export const _200SingleResultSchema = z.object({
  result: z
    .object({
      bundles: z
        .object({
          authz: z
            .object({
              service: z
                .string()
                .min(1)
                .meta({ description: 'Service', examples: ['acmecorp'] })
                .exactOptional(),
            })
            .meta({ description: 'Auth' })
            .exactOptional(),
        })
        .meta({ description: 'Bundles' })
        .exactOptional(),
      decision_logs: z
        .object({
          service: z
            .string()
            .min(1)
            .meta({ description: 'Service', examples: ['acmecorp'] })
            .exactOptional(),
        })
        .meta({ description: 'Logs' })
        .exactOptional(),
      default_authorization_decision: z
        .string()
        .meta({ examples: ['/system/authz/allow'] })
        .exactOptional(),
      default_decision: z
        .string()
        .meta({ examples: ['/system/main'] })
        .exactOptional(),
      keys: z
        .object({
          'global-key': z
            .object({
              scope: z
                .string()
                .min(1)
                .meta({ description: 'Scope', examples: ['read'] })
                .exactOptional(),
            })
            .meta({ description: 'Global Key' })
            .exactOptional(),
        })
        .meta({ description: 'Keys' })
        .exactOptional(),
      labels: z
        .object({
          id: z
            .string()
            .min(1)
            .meta({ description: 'Label ID', examples: ['test-id'] })
            .exactOptional(),
          version: z
            .string()
            .min(1)
            .meta({ description: 'Version', examples: ['0.27.0'] })
            .exactOptional(),
        })
        .meta({ description: 'Labels' })
        .exactOptional(),
      services: z
        .object({
          acmecorp: z
            .object({
              url: z
                .string()
                .meta({ examples: ['https://example.com/control-plane-api/v1'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({ description: 'The types of services' })
        .exactOptional(),
      status: z
        .object({
          service: z
            .string()
            .min(1)
            .meta({ description: 'Service', examples: ['acmecorp'] })
            .exactOptional(),
        })
        .meta({ description: 'Status' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type _200SingleResult = z.infer<typeof _200SingleResultSchema>

export const DataSchemaSchema = z
  .any()
  .meta({ examples: ['{\n  "users": {\n    "user-id-1": {\n      "isAdmin": true\n    }\n  }\n}'] })

export type DataSchema = z.infer<typeof DataSchemaSchema>

export const InputSchemaSchema = z
  .record(z.string(), z.any())
  .meta({ examples: ['{\n  "input": {\n   "example": {\n     "flag": true\n     }\n   }\n }'] })

export type InputSchema = z.infer<typeof InputSchemaSchema>

export const PartialQuerySchemaSchema = z
  .record(z.string(), z.any())
  .meta({
    examples: [
      '{\n  "query": "data.example.allow == true",\n  "input": {\n    "subject": {\n      "clearance_level": 4\n    }\n  },\n  "unknowns": [\n    "data.reports"\n    ]\n}',
    ],
  })

export type PartialQuerySchema = z.infer<typeof PartialQuerySchemaSchema>

export const PatchesSchemaSchema = z
  .array(
    z
      .object({
        op: z
          .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
          .meta({ description: 'JSON patch operation type', examples: ['add'] }),
        path: z
          .string()
          .min(1)
          .meta({
            description:
              "A [JSON pointer](https://tools.ietf.org/html/rfc6901) to a location within the target document where the operation is performed.\n\nThe *effective path* is this value prefixed with the API call's `path` parameter.\n\nThe server will return a *bad request* (404) response if:\n\n- The *parent* of the effective path does not refer to an existing document\n- For **remove** and **replace** operations, the effective path does not refer to an existing document.",
            examples: ['-'],
          }),
        value: z
          .record(z.string(), z.any())
          .meta({
            description: 'The value to add, replace or test.',
            examples: [
              '{\n  "id": "s5",\n  "name": "job",\n  "protocols": ["amqp"],\n  "ports": ["p3"]\n}',
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'A JSON patch operation' }),
  )
  .min(1)
  .meta({ description: 'A list of one or more [JSON patch operations](http://jsonpatch.com/)' })

export type PatchesSchema = z.infer<typeof PatchesSchemaSchema>

export const QSchemaSchema = z
  .record(z.string(), z.any())
  .meta({
    examples: [
      '{\n  "query": "data.servers[i].ports[_] = \\"p2\\"; data.servers[i].name = name"\n}',
    ],
  })

export type QSchema = z.infer<typeof QSchemaSchema>

export const QueryInputSchemaSchema = z
  .record(z.string(), z.any())
  .meta({ examples: ['{\n  "user": ["alice"]\n}'] })

export type QueryInputSchema = z.infer<typeof QueryInputSchemaSchema>

export const WebhookInputSchemaSchema = z
  .record(z.string(), z.any())
  .meta({ examples: ['{\n  "example": {\n    "flag": true\n    }\n }'] })

export type WebhookInputSchema = z.infer<typeof WebhookInputSchemaSchema>

export const BundlesParameterParamsSchema = z.stringbool()
export const ExplainParameterParamsSchema = z.string()
export const IdParameterParamsSchema = z.string()
export const IfNoneMatchParameterParamsSchema = z.string()
export const InputParameterParamsSchema = z
  .record(z.string(), z.any())
  .meta({ examples: [{ input: { example: { flag: true } } }] })
export const InstrumentParameterParamsSchema = z.stringbool()
export const MetricsParameterParamsSchema = z.stringbool()
export const PathParameterParamsSchema = z.string()
export const PluginsParameterParamsSchema = z.stringbool()
export const PrettyParameterParamsSchema = z.stringbool()
export const ProvenanceParameterParamsSchema = z.stringbool()
export const QParameterParamsSchema = z.string()
export const WebhookPathParameterParamsSchema = z.string()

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
      schema: z.intersection(
        z.intersection(_200ResultSchema, _200MetricsSchema),
        _200ExplanationsSchema,
      ),
    },
  },
  description: 'Success',
}
export const SuccessResponseResponse = {
  content: {
    'application/json': {
      schema: z.intersection(
        z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
        _200ExplanationsSchema,
      ),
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
  content: { 'application/gzip': { schema: z.file() } },
  description: "Success. You will find a gzip file is in the response's message body",
}

export const postHandler = defineHandler({
  query: z.object({ pretty: z.stringbool().exactOptional() }),
  json: QueryInputSchemaSchema,
})

export const getHealthHandler = defineHandler({
  query: z.object({
    bundles: z.stringbool().exactOptional(),
    plugins: z.stringbool().exactOptional(),
  }),
})

export const postV0DataPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({ pretty: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})

export const postV1CompileHandler = defineHandler({
  query: z.object({
    pretty: z.stringbool().exactOptional(),
    explain: z.string().exactOptional(),
    metrics: z.stringbool().exactOptional(),
    instrument: z.stringbool().exactOptional(),
  }),
  json: PartialQuerySchemaSchema,
  response: z.intersection(
    z.intersection(_200ResultSchema, _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})

export const getV1ConfigHandler = defineHandler({
  query: z.object({ pretty: z.stringbool().exactOptional() }),
  response: _200SingleResultSchema,
})

export const getV1DataPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    input: z
      .record(z.string(), z.any())
      .meta({ examples: [{ input: { example: { flag: true } } }] })
      .exactOptional(),
    pretty: z.stringbool().exactOptional(),
    provenance: z.stringbool().exactOptional(),
    explain: z.string().exactOptional(),
    metrics: z.stringbool().exactOptional(),
    instrument: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})

export const putV1DataPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  json: DataSchemaSchema,
})

export const postV1DataPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    pretty: z.stringbool().exactOptional(),
    provenance: z.stringbool().exactOptional(),
    explain: z.string().exactOptional(),
    metrics: z.stringbool().exactOptional(),
    instrument: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})

export const deleteV1DataPathHandler = defineHandler({ param: z.object({ path: z.string() }) })

export const patchV1DataPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  json: PatchesSchemaSchema,
})

export const getV1PoliciesHandler = defineHandler({
  query: z.object({ pretty: z.stringbool().exactOptional() }),
  response: _200ResultSchema,
})

export const getV1PoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ pretty: z.stringbool().exactOptional() }),
  response: _200ResultSchema,
})

export const putV1PoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    pretty: z.stringbool().exactOptional(),
    metrics: z.stringbool().exactOptional(),
  }),
  response: _200ResultSchema,
})

export const deleteV1PoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ pretty: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(z.intersection(_200ResultSchema, _200ProvenanceSchema), _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})

export const getV1QueryHandler = defineHandler({
  query: z.object({
    q: z.string(),
    pretty: z.stringbool().exactOptional(),
    explain: z.string().exactOptional(),
    metrics: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    z.intersection(_200ResultSchema, _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})

export const postV1QueryHandler = defineHandler({
  query: z.object({
    pretty: z.stringbool().exactOptional(),
    explain: z.string().exactOptional(),
    metrics: z.stringbool().exactOptional(),
  }),
  response: z.intersection(
    z.intersection(_200ResultSchema, _200MetricsSchema),
    _200ExplanationsSchema,
  ),
})
