import { t } from 'elysia'

export const _400Schema = t.Object({
  code: t.String({
    minLength: 1,
    example: 'invalid_parameter',
    description: 'The error code name',
  }),
  errors: t.Optional(
    t.Array(
      t.Object({
        code: t.Optional(
          t.String({
            minLength: 1,
            example: 'rego_unsafe_var_error',
            description: 'The error code name',
          }),
        ),
        location: t.Optional(
          t.Object(
            {
              col: t.Optional(
                t.Number({
                  example: 1,
                  description: 'The column in the policy module where the error occurred',
                }),
              ),
              file: t.Optional(
                t.String({
                  example: 'example1',
                  description: 'The policy module name that generated the error',
                }),
              ),
              row: t.Optional(
                t.Number({
                  example: 3,
                  description: 'The line number in the policy module where the error occurred',
                }),
              ),
            },
            { description: 'Where the error occurred' },
          ),
        ),
        message: t.Optional(
          t.String({
            minLength: 1,
            example: 'var x is unsafe',
            description: 'A general description of the error',
          }),
        ),
      }),
      {
        uniqueItems: true,
        description:
          'Errors that may have been generated during the parse, compile, or installation of a policy module',
      },
    ),
  ),
  message: t.String({
    minLength: 1,
    example: 'error(s) occurred while compiling module(s)',
    description: 'The description of the error',
  }),
})

export const _404Schema = t.Object({
  code: t.String({
    minLength: 1,
    example: 'resource_not_found',
    description: 'The error code name',
  }),
  message: t.String({
    minLength: 1,
    example: 'storage_not_found_error: policy id \\"partial\\"',
    description: 'The description of the error (including the name of any undefined policy module)',
  }),
})

export const _200ExplanationsSchema = t.Object({
  explanation: t.Optional(
    t.Array(
      t.Object({
        locals: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(
                t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
              ),
              value: t.Optional(
                t.Object({ type: t.Optional(t.String()), value: t.Optional(t.String()) }),
              ),
            }),
            {
              description:
                "The query's term bindings at the point when the trace event was emitted.",
            },
          ),
        ),
        node: t.Optional(
          t.Object(
            {
              index: t.Optional(t.Number({ description: 'Node number' })),
              terms: t.Optional(
                t.Array(
                  t.Object({
                    type: t.Optional(t.String({ example: 'var' })),
                    value: t.Optional(t.String({ example: '$term1' })),
                  }),
                ),
              ),
            },
            {
              externalDocs: {
                description: 'AST',
                url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
              },
              description: 'The AST element associated with the evaluation step.',
            },
          ),
        ),
        op: t.Optional(
          t.UnionEnum(['enter', 'exit', 'eval', 'fail', 'redo'], {
            example: 'enter',
            description:
              'The kind of *trace event*\n\nEach trace event represents a step in the query evaluation process. Trace events are emitted at the following points:\n- enter - before a body or rule is evaluated\n- exit - after a body or rule has evaluated successfully\n- eval - before an expression is evaluated\n- fail - after an expression has evaluated to false.\n- redo - before evaluation restarts from a body, rule, or expression.\n\nBy default, OPA searches for all sets of term bindings that make all expressions in the query evaluate to true. Because there may be multiple answers, the search can restart when OPA determines the query is true or false. When the search restarts, a *redo trace event* is emitted.',
            default: undefined,
          }),
        ),
        parent_id: t.Optional(
          t.Number({
            minimum: 0,
            example: 0,
            description:
              'The parent query. Use this field to identify trace events from related queries.\n\nFor example, if query A references rule R, trace events emitted when evaluating rule R will have the *parent_id* field set to query A’s *query_id*.',
          }),
        ),
        query_id: t.Optional(
          t.Number({
            minimum: 0,
            example: 0,
            description:
              'The query that the trace event was emitted for. Use this field to distinguish trace events emitted by from different queries.',
          }),
        ),
        type: t.Optional(
          t.UnionEnum(['expr', 'rule', 'body'], {
            example: 'expr',
            description: 'The type of the **node** field',
            default: undefined,
          }),
        ),
      }),
    ),
  ),
})

export const _200MetricsSchema = t.Object({
  metrics: t.Optional(
    t.Object({
      counter_server_query_cache_hit: t.Optional(
        t.Number({ example: 0, description: '*Description is forthcoming*' }),
      ),
      timer_query_compile_stage_build_comprehension_index_ns: t.Optional(
        t.Number({
          example: 43000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_check_safety_ns: t.Optional(
        t.Number({
          example: 852000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_check_types_ns: t.Optional(
        t.Number({
          example: 577000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_check_undefined_funcs_ns: t.Optional(
        t.Number({
          example: 426000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_check_unsafe_builtins_ns: t.Optional(
        t.Number({
          example: 14000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_resolve_refs_ns: t.Optional(
        t.Number({
          example: 3000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_rewrite_comprehension_terms_ns: t.Optional(
        t.Number({
          example: 329000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_rewrite_dynamic_terms_ns: t.Optional(
        t.Number({
          example: 27000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_rewrite_expr_terms_ns: t.Optional(
        t.Number({
          example: 40000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_rewrite_local_vars_ns: t.Optional(
        t.Number({
          example: 187000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_rewrite_to_capture_value_ns: t.Optional(
        t.Number({
          example: 1178000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_query_compile_stage_rewrite_with_values_ns: t.Optional(
        t.Number({
          example: 23000,
          description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
        }),
      ),
      timer_rego_input_parse_ns: t.Optional(
        t.Number({
          example: 69994,
          description: 'Time taken (in nanonseconds) to parse the input',
        }),
      ),
      timer_rego_module_compile_ns: t.Optional(
        t.Number({
          example: 69994,
          description: 'Time taken (in nanonseconds) to compile the loaded policy modules',
        }),
      ),
      timer_rego_module_parse_ns: t.Optional(
        t.Number({
          example: 12345,
          description: 'Time taken (in nanoseconds) to parse the input policy module',
        }),
      ),
      timer_rego_query_compile_ns: t.Optional(
        t.Number({
          example: 4096,
          description: 'Time taken (in nanoseconds) to compile the query',
        }),
      ),
      timer_rego_query_eval_ns: t.Optional(
        t.Number({
          example: 69994,
          description: 'Time taken (in nanonseconds) to evaluate the query',
        }),
      ),
      timer_rego_query_parse_ns: t.Optional(
        t.Number({ example: 4096, description: 'Time taken (in nanoseconds) to parse the query' }),
      ),
      timer_server_handler_ns: t.Optional(
        t.Number({
          example: 631000,
          description: 'Time taken (in nanoseconds) to handle the API request',
        }),
      ),
      timer_server_read_bytes_ns: t.Optional(
        t.Number({ example: 631000, description: '*Description is forthcoming*' }),
      ),
    }),
  ),
})

export const _200ProvenanceSchema = t.Object({
  provenance: t.Optional(
    t.Object({
      build_commit: t.Optional(
        t.String({ example: '4c6e524', description: 'The Git commit id of this OPA build.' }),
      ),
      build_hostname: t.Optional(
        t.String({
          example: '3bb58334a5a9',
          description: 'The hostname where this instance was built.',
        }),
      ),
      build_timestamp: t.Optional(
        t.String({
          description:
            'When this OPA instance was built (in [ISO8601 format](https://www.w3.org/TR/NOTE-datetime))',
        }),
      ),
      bundles: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          description: 'A set of key-value pairs describing each bundle activated on the server.',
        }),
      ),
      version: t.Optional(t.String({ description: 'The version of this OPA instance' })),
    }),
  ),
})

export const _200ResultSchema = t.Object({
  result: t.Optional(
    t.Array(
      t.Object({
        ast: t.Optional(
          t.Object(
            {
              package: t.Optional(
                t.Object({
                  path: t.Optional(
                    t.Array(
                      t.Object({
                        type: t.Optional(
                          t.UnionEnum(['import', 'package'], {
                            example: 'import',
                            description: 'The type of the path operation',
                            default: undefined,
                          }),
                        ),
                        value: t.Optional(
                          t.String({
                            example: 'data.opa.example',
                            description: 'The path variable',
                          }),
                        ),
                      }),
                      { description: 'The path to the package' },
                    ),
                  ),
                }),
              ),
              rules: t.Optional(
                t.Array(
                  t.Object({
                    body: t.Optional(
                      t.Array(
                        t.Object({
                          index: t.Optional(
                            t.Number({
                              example: 1,
                              description: 'The location of this term in the list (starts at 0)',
                            }),
                          ),
                          terms: t.Optional(
                            t.Array(
                              t.Object({
                                type: t.Optional(
                                  t.String({
                                    example: 'var',
                                    description: 'The type of the term variable',
                                  }),
                                ),
                                value: t.Optional(
                                  t.Array(
                                    t.Object({
                                      type: t.Optional(t.String()),
                                      value: t.Optional(t.String()),
                                    }),
                                    {
                                      description:
                                        'The list of types and values for the term variable',
                                    },
                                  ),
                                ),
                              }),
                              { description: 'The type/value pairing for this term' },
                            ),
                          ),
                        }),
                        { description: 'A list of the terms in this rule' },
                      ),
                    ),
                    head: t.Optional(
                      t.Object({
                        key: t.Optional(
                          t.Object(
                            {
                              type: t.Optional(
                                t.String({ example: 'var', description: 'The type of the head' }),
                              ),
                              value: t.Optional(
                                t.String({ example: '$0', description: 'The value of the head' }),
                              ),
                            },
                            { description: "The type/value pairing for this rule's head" },
                          ),
                        ),
                        name: t.Optional(
                          t.String({ example: 'violations', description: 'The head of the rule' }),
                        ),
                      }),
                    ),
                  }),
                  {
                    uniqueItems: true,
                    externalDocs: {
                      description: 'Rules',
                      url: 'https://www.openpolicyagent.org/docs/latest/policy-language/#rules',
                    },
                    description:
                      'When OPA evaluates a rule, it generates the content of a [virtual documents](https://www.openpolicyagent.org/docs/latest/philosophy/#the-opa-document-model)',
                  },
                ),
              ),
            },
            {
              externalDocs: {
                description: 'AST',
                url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
              },
              description:
                'The types for declarations and runtime objects passed to your implementation. This consists of an abstract syntax tree (AST) of policy modules, package and import declarations, rules, expressions, and terms.',
            },
          ),
        ),
        id: t.Optional(
          t.String({
            minLength: 1,
            example: 'example2',
            description: 'The name of a policy module',
          }),
        ),
        raw: t.Optional(
          t.String({
            minLength: 1,
            example:
              'package opa.examples\\n\\nimport data.servers\\n\\nviolations[server] {\\n\\tserver = servers[_]\\n\\tserver.protocols[_] = \\"http\\"\\n\\tpublic_servers[server]\\n}\\n',
            description: 'A string representation of the full Rego policy',
          }),
        ),
      }),
    ),
  ),
})

export const _200SingleResultSchema = t.Object({
  result: t.Optional(
    t.Object({
      bundles: t.Optional(
        t.Object(
          {
            authz: t.Optional(
              t.Object(
                {
                  service: t.Optional(
                    t.String({ minLength: 1, example: 'acmecorp', description: 'Service' }),
                  ),
                },
                { description: 'Auth' },
              ),
            ),
          },
          { description: 'Bundles' },
        ),
      ),
      decision_logs: t.Optional(
        t.Object(
          {
            service: t.Optional(
              t.String({ minLength: 1, example: 'acmecorp', description: 'Service' }),
            ),
          },
          { description: 'Logs' },
        ),
      ),
      default_authorization_decision: t.Optional(t.String({ example: '/system/authz/allow' })),
      default_decision: t.Optional(t.String({ example: '/system/main' })),
      keys: t.Optional(
        t.Object(
          {
            'global-key': t.Optional(
              t.Object(
                {
                  scope: t.Optional(
                    t.String({ minLength: 1, example: 'read', description: 'Scope' }),
                  ),
                },
                { description: 'Global Key' },
              ),
            ),
          },
          { description: 'Keys' },
        ),
      ),
      labels: t.Optional(
        t.Object(
          {
            id: t.Optional(t.String({ minLength: 1, example: 'test-id', description: 'Label ID' })),
            version: t.Optional(
              t.String({ minLength: 1, example: '0.27.0', description: 'Version' }),
            ),
          },
          { description: 'Labels' },
        ),
      ),
      services: t.Optional(
        t.Object(
          {
            acmecorp: t.Optional(
              t.Object({
                url: t.Optional(t.String({ example: 'https://example.com/control-plane-api/v1' })),
              }),
            ),
          },
          { description: 'The types of services' },
        ),
      ),
      status: t.Optional(
        t.Object(
          {
            service: t.Optional(
              t.String({ minLength: 1, example: 'acmecorp', description: 'Service' }),
            ),
          },
          { description: 'Status' },
        ),
      ),
    }),
  ),
})

export const DataSchemaSchema = t.Unknown()

export const InputSchemaSchema = t.Record(t.String(), t.Unknown(), {
  example: '{\n  "input": {\n   "example": {\n     "flag": true\n     }\n   }\n }',
})

export const PartialQuerySchemaSchema = t.Record(t.String(), t.Unknown(), {
  example:
    '{\n  "query": "data.example.allow == true",\n  "input": {\n    "subject": {\n      "clearance_level": 4\n    }\n  },\n  "unknowns": [\n    "data.reports"\n    ]\n}',
})

export const PatchesSchemaSchema = t.Array(
  t.Object(
    {
      op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
        example: 'add',
        description: 'JSON patch operation type',
        default: undefined,
      }),
      path: t.String({
        minLength: 1,
        example: '-',
        description:
          "A [JSON pointer](https://tools.ietf.org/html/rfc6901) to a location within the target document where the operation is performed.\n\nThe *effective path* is this value prefixed with the API call's `path` parameter.\n\nThe server will return a *bad request* (404) response if:\n\n- The *parent* of the effective path does not refer to an existing document\n- For **remove** and **replace** operations, the effective path does not refer to an existing document.",
      }),
      value: t.Optional(
        t.Record(t.String(), t.Unknown(), {
          example:
            '{\n  "id": "s5",\n  "name": "job",\n  "protocols": ["amqp"],\n  "ports": ["p3"]\n}',
          description: 'The value to add, replace or test.',
        }),
      ),
    },
    { description: 'A JSON patch operation' },
  ),
  {
    minItems: 1,
    description: 'A list of one or more [JSON patch operations](http://jsonpatch.com/)',
  },
)

export const QSchemaSchema = t.Record(t.String(), t.Unknown(), {
  example: '{\n  "query": "data.servers[i].ports[_] = \\"p2\\"; data.servers[i].name = name"\n}',
})

export const QueryInputSchemaSchema = t.Record(t.String(), t.Unknown(), {
  example: '{\n  "user": ["alice"]\n}',
})

export const WebhookInputSchemaSchema = t.Record(t.String(), t.Unknown(), {
  example: '{\n  "example": {\n    "flag": true\n    }\n }',
})
