import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const _400Schema = Type.Object(
  {
    code: Type.String({
      minLength: 1,
      description: 'The error code name',
      examples: ['invalid_parameter'],
    }),
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'The error code name',
              examples: ['rego_unsafe_var_error'],
            }),
          ),
          location: Type.Optional(
            Type.Object(
              {
                col: Type.Optional(
                  Type.Number({
                    description: 'The column in the policy module where the error occurred',
                    examples: [1],
                  }),
                ),
                file: Type.Optional(
                  Type.String({
                    description: 'The policy module name that generated the error',
                    examples: ['example1'],
                  }),
                ),
                row: Type.Optional(
                  Type.Number({
                    description: 'The line number in the policy module where the error occurred',
                    examples: [3],
                  }),
                ),
              },
              { description: 'Where the error occurred' },
            ),
          ),
          message: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'A general description of the error',
              examples: ['var x is unsafe'],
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
    message: Type.String({
      minLength: 1,
      description: 'The description of the error',
      examples: ['error(s) occurred while compiling module(s)'],
    }),
  },
  { ref: '400' },
)

export type _400 = Static<typeof _400Schema>

export const _404Schema = Type.Object(
  {
    code: Type.String({
      minLength: 1,
      description: 'The error code name',
      examples: ['resource_not_found'],
    }),
    message: Type.String({
      minLength: 1,
      description:
        'The description of the error (including the name of any undefined policy module)',
      examples: ['storage_not_found_error: policy id \\"partial\\"'],
    }),
  },
  { ref: '404' },
)

export type _404 = Static<typeof _404Schema>

export const _200ExplanationsSchema = Type.Object(
  {
    explanation: Type.Optional(
      Type.Array(
        Type.Object({
          locals: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.Object({
                    type: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                  }),
                ),
                value: Type.Optional(
                  Type.Object({
                    type: Type.Optional(Type.String()),
                    value: Type.Optional(Type.String()),
                  }),
                ),
              }),
              {
                description:
                  "The query's term bindings at the point when the trace event was emitted.",
              },
            ),
          ),
          node: Type.Optional(
            Type.Object(
              {
                index: Type.Optional(Type.Number({ description: 'Node number' })),
                terms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(Type.String({ examples: ['var'] })),
                      value: Type.Optional(Type.String({ examples: ['$term1'] })),
                    }),
                  ),
                ),
              },
              {
                description: 'The AST element associated with the evaluation step.',
                externalDocs: {
                  description: 'AST',
                  url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
                },
              },
            ),
          ),
          op: Type.Optional(
            Type.Union(
              [
                Type.Literal('enter'),
                Type.Literal('exit'),
                Type.Literal('eval'),
                Type.Literal('fail'),
                Type.Literal('redo'),
              ],
              {
                description:
                  'The kind of *trace event*\n\nEach trace event represents a step in the query evaluation process. Trace events are emitted at the following points:\n- enter - before a body or rule is evaluated\n- exit - after a body or rule has evaluated successfully\n- eval - before an expression is evaluated\n- fail - after an expression has evaluated to false.\n- redo - before evaluation restarts from a body, rule, or expression.\n\nBy default, OPA searches for all sets of term bindings that make all expressions in the query evaluate to true. Because there may be multiple answers, the search can restart when OPA determines the query is true or false. When the search restarts, a *redo trace event* is emitted.',
                examples: ['enter'],
              },
            ),
          ),
          parent_id: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The parent query. Use this field to identify trace events from related queries.\n\nFor example, if query A references rule R, trace events emitted when evaluating rule R will have the *parent_id* field set to query A’s *query_id*.',
              examples: [0],
            }),
          ),
          query_id: Type.Optional(
            Type.Number({
              minimum: 0,
              description:
                'The query that the trace event was emitted for. Use this field to distinguish trace events emitted by from different queries.',
              examples: [0],
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('expr'), Type.Literal('rule'), Type.Literal('body')], {
              description: 'The type of the **node** field',
              examples: ['expr'],
            }),
          ),
        }),
      ),
    ),
  },
  { ref: '200Explanations' },
)

export type _200Explanations = Static<typeof _200ExplanationsSchema>

export const _200MetricsSchema = Type.Object(
  {
    metrics: Type.Optional(
      Type.Object({
        counter_server_query_cache_hit: Type.Optional(
          Type.Number({ description: '*Description is forthcoming*', examples: [0] }),
        ),
        timer_query_compile_stage_build_comprehension_index_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [43000],
          }),
        ),
        timer_query_compile_stage_check_safety_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [852000],
          }),
        ),
        timer_query_compile_stage_check_types_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [577000],
          }),
        ),
        timer_query_compile_stage_check_undefined_funcs_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [426000],
          }),
        ),
        timer_query_compile_stage_check_unsafe_builtins_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [14000],
          }),
        ),
        timer_query_compile_stage_resolve_refs_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [3000],
          }),
        ),
        timer_query_compile_stage_rewrite_comprehension_terms_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [329000],
          }),
        ),
        timer_query_compile_stage_rewrite_dynamic_terms_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [27000],
          }),
        ),
        timer_query_compile_stage_rewrite_expr_terms_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [40000],
          }),
        ),
        timer_query_compile_stage_rewrite_local_vars_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [187000],
          }),
        ),
        timer_query_compile_stage_rewrite_to_capture_value_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [1178000],
          }),
        ),
        timer_query_compile_stage_rewrite_with_values_ns: Type.Optional(
          Type.Number({
            description: '(Only returned if `instrument` is true.) *Description is forthcoming*',
            examples: [23000],
          }),
        ),
        timer_rego_input_parse_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanonseconds) to parse the input',
            examples: [69994],
          }),
        ),
        timer_rego_module_compile_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanonseconds) to compile the loaded policy modules',
            examples: [69994],
          }),
        ),
        timer_rego_module_parse_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanoseconds) to parse the input policy module',
            examples: [12345],
          }),
        ),
        timer_rego_query_compile_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanoseconds) to compile the query',
            examples: [4096],
          }),
        ),
        timer_rego_query_eval_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanonseconds) to evaluate the query',
            examples: [69994],
          }),
        ),
        timer_rego_query_parse_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanoseconds) to parse the query',
            examples: [4096],
          }),
        ),
        timer_server_handler_ns: Type.Optional(
          Type.Number({
            description: 'Time taken (in nanoseconds) to handle the API request',
            examples: [631000],
          }),
        ),
        timer_server_read_bytes_ns: Type.Optional(
          Type.Number({ description: '*Description is forthcoming*', examples: [631000] }),
        ),
      }),
    ),
  },
  { ref: '200Metrics' },
)

export type _200Metrics = Static<typeof _200MetricsSchema>

export const _200ProvenanceSchema = Type.Object(
  {
    provenance: Type.Optional(
      Type.Object({
        build_commit: Type.Optional(
          Type.String({
            description: 'The Git commit id of this OPA build.',
            examples: ['4c6e524'],
          }),
        ),
        build_hostname: Type.Optional(
          Type.String({
            description: 'The hostname where this instance was built.',
            examples: ['3bb58334a5a9'],
          }),
        ),
        build_timestamp: Type.Optional(
          Type.String({
            description:
              'When this OPA instance was built (in [ISO8601 format](https://www.w3.org/TR/NOTE-datetime))',
          }),
        ),
        bundles: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'A set of key-value pairs describing each bundle activated on the server.',
          }),
        ),
        version: Type.Optional(Type.String({ description: 'The version of this OPA instance' })),
      }),
    ),
  },
  { ref: '200Provenance' },
)

export type _200Provenance = Static<typeof _200ProvenanceSchema>

export const _200ResultSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(
        Type.Object({
          ast: Type.Optional(
            Type.Object(
              {
                package: Type.Optional(
                  Type.Object({
                    path: Type.Optional(
                      Type.Array(
                        Type.Object({
                          type: Type.Optional(
                            Type.Union([Type.Literal('import'), Type.Literal('package')], {
                              description: 'The type of the path operation',
                              examples: ['import'],
                            }),
                          ),
                          value: Type.Optional(
                            Type.String({
                              description: 'The path variable',
                              examples: ['data.opa.example'],
                            }),
                          ),
                        }),
                        { description: 'The path to the package' },
                      ),
                    ),
                  }),
                ),
                rules: Type.Optional(
                  Type.Array(
                    Type.Object({
                      body: Type.Optional(
                        Type.Array(
                          Type.Object({
                            index: Type.Optional(
                              Type.Number({
                                description: 'The location of this term in the list (starts at 0)',
                                examples: [1],
                              }),
                            ),
                            terms: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(
                                    Type.String({
                                      description: 'The type of the term variable',
                                      examples: ['var'],
                                    }),
                                  ),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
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
                      head: Type.Optional(
                        Type.Object({
                          key: Type.Optional(
                            Type.Object(
                              {
                                type: Type.Optional(
                                  Type.String({
                                    description: 'The type of the head',
                                    examples: ['var'],
                                  }),
                                ),
                                value: Type.Optional(
                                  Type.String({
                                    description: 'The value of the head',
                                    examples: ['$0'],
                                  }),
                                ),
                              },
                              { description: "The type/value pairing for this rule's head" },
                            ),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'The head of the rule',
                              examples: ['violations'],
                            }),
                          ),
                        }),
                      ),
                    }),
                    {
                      uniqueItems: true,
                      description:
                        'When OPA evaluates a rule, it generates the content of a [virtual documents](https://www.openpolicyagent.org/docs/latest/philosophy/#the-opa-document-model)',
                      externalDocs: {
                        description: 'Rules',
                        url: 'https://www.openpolicyagent.org/docs/latest/policy-language/#rules',
                      },
                    },
                  ),
                ),
              },
              {
                description:
                  'The types for declarations and runtime objects passed to your implementation. This consists of an abstract syntax tree (AST) of policy modules, package and import declarations, rules, expressions, and terms.',
                externalDocs: {
                  description: 'AST',
                  url: 'https://godoc.org/github.com/open-policy-agent/opa/ast',
                },
              },
            ),
          ),
          id: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'The name of a policy module',
              examples: ['example2'],
            }),
          ),
          raw: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'A string representation of the full Rego policy',
              examples: [
                'package opa.examples\\n\\nimport data.servers\\n\\nviolations[server] {\\n\\tserver = servers[_]\\n\\tserver.protocols[_] = \\"http\\"\\n\\tpublic_servers[server]\\n}\\n',
              ],
            }),
          ),
        }),
      ),
    ),
  },
  { ref: '200Result' },
)

export type _200Result = Static<typeof _200ResultSchema>

export const _200SingleResultSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Object({
        bundles: Type.Optional(
          Type.Object(
            {
              authz: Type.Optional(
                Type.Object(
                  {
                    service: Type.Optional(
                      Type.String({ minLength: 1, description: 'Service', examples: ['acmecorp'] }),
                    ),
                  },
                  { description: 'Auth' },
                ),
              ),
            },
            { description: 'Bundles' },
          ),
        ),
        decision_logs: Type.Optional(
          Type.Object(
            {
              service: Type.Optional(
                Type.String({ minLength: 1, description: 'Service', examples: ['acmecorp'] }),
              ),
            },
            { description: 'Logs' },
          ),
        ),
        default_authorization_decision: Type.Optional(
          Type.String({ examples: ['/system/authz/allow'] }),
        ),
        default_decision: Type.Optional(Type.String({ examples: ['/system/main'] })),
        keys: Type.Optional(
          Type.Object(
            {
              'global-key': Type.Optional(
                Type.Object(
                  {
                    scope: Type.Optional(
                      Type.String({ minLength: 1, description: 'Scope', examples: ['read'] }),
                    ),
                  },
                  { description: 'Global Key' },
                ),
              ),
            },
            { description: 'Keys' },
          ),
        ),
        labels: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.String({ minLength: 1, description: 'Label ID', examples: ['test-id'] }),
              ),
              version: Type.Optional(
                Type.String({ minLength: 1, description: 'Version', examples: ['0.27.0'] }),
              ),
            },
            { description: 'Labels' },
          ),
        ),
        services: Type.Optional(
          Type.Object(
            {
              acmecorp: Type.Optional(
                Type.Object({
                  url: Type.Optional(
                    Type.String({ examples: ['https://example.com/control-plane-api/v1'] }),
                  ),
                }),
              ),
            },
            { description: 'The types of services' },
          ),
        ),
        status: Type.Optional(
          Type.Object(
            {
              service: Type.Optional(
                Type.String({ minLength: 1, description: 'Service', examples: ['acmecorp'] }),
              ),
            },
            { description: 'Status' },
          ),
        ),
      }),
    ),
  },
  { ref: '200SingleResult' },
)

export type _200SingleResult = Static<typeof _200SingleResultSchema>

export const DataSchemaSchema = Type.Any({
  ref: 'dataSchema',
  examples: ['{\n  "users": {\n    "user-id-1": {\n      "isAdmin": true\n    }\n  }\n}'],
})

export type DataSchema = Static<typeof DataSchemaSchema>

export const InputSchemaSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'inputSchema',
  examples: ['{\n  "input": {\n   "example": {\n     "flag": true\n     }\n   }\n }'],
})

export type InputSchema = Static<typeof InputSchemaSchema>

export const PartialQuerySchemaSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'partialQuerySchema',
  examples: [
    '{\n  "query": "data.example.allow == true",\n  "input": {\n    "subject": {\n      "clearance_level": 4\n    }\n  },\n  "unknowns": [\n    "data.reports"\n    ]\n}',
  ],
})

export type PartialQuerySchema = Static<typeof PartialQuerySchemaSchema>

export const PatchesSchemaSchema = Type.Array(
  Type.Object(
    {
      op: Type.Union(
        [
          Type.Literal('add'),
          Type.Literal('remove'),
          Type.Literal('replace'),
          Type.Literal('move'),
          Type.Literal('copy'),
          Type.Literal('test'),
        ],
        { description: 'JSON patch operation type', examples: ['add'] },
      ),
      path: Type.String({
        minLength: 1,
        description:
          "A [JSON pointer](https://tools.ietf.org/html/rfc6901) to a location within the target document where the operation is performed.\n\nThe *effective path* is this value prefixed with the API call's `path` parameter.\n\nThe server will return a *bad request* (404) response if:\n\n- The *parent* of the effective path does not refer to an existing document\n- For **remove** and **replace** operations, the effective path does not refer to an existing document.",
        examples: ['-'],
      }),
      value: Type.Optional(
        Type.Record(Type.String(), Type.Any(), {
          description: 'The value to add, replace or test.',
          examples: [
            '{\n  "id": "s5",\n  "name": "job",\n  "protocols": ["amqp"],\n  "ports": ["p3"]\n}',
          ],
        }),
      ),
    },
    { description: 'A JSON patch operation' },
  ),
  {
    ref: 'patchesSchema',
    minItems: 1,
    description: 'A list of one or more [JSON patch operations](http://jsonpatch.com/)',
  },
)

export type PatchesSchema = Static<typeof PatchesSchemaSchema>

export const QSchemaSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'qSchema',
  examples: ['{\n  "query": "data.servers[i].ports[_] = \\"p2\\"; data.servers[i].name = name"\n}'],
})

export type QSchema = Static<typeof QSchemaSchema>

export const QueryInputSchemaSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'queryInputSchema',
  examples: ['{\n  "user": ["alice"]\n}'],
})

export type QueryInputSchema = Static<typeof QueryInputSchemaSchema>

export const WebhookInputSchemaSchema = Type.Record(Type.String(), Type.Any(), {
  ref: 'webhookInputSchema',
  examples: ['{\n  "example": {\n    "flag": true\n    }\n }'],
})

export type WebhookInputSchema = Static<typeof WebhookInputSchemaSchema>

export const BundlesParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ExplainParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IfNoneMatchParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InputParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Record(Type.String(), Type.Any(), { examples: [{ input: { example: { flag: true } } }] }),
  ),
)
export const InstrumentParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const MetricsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PathParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PluginsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PrettyParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ProvenanceParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebhookPathParameterParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BadRequestResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
  description: 'Bad request',
}
export const NotFoundResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
  description: 'Not found (for example, a requested policy module or document does not exist)',
}
export const ServerErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
  description: 'Server error',
}
export const SuccessQueryResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([_200ResultSchema, _200MetricsSchema, _200ExplanationsSchema]),
        ),
      ),
    },
  },
  description: 'Success',
}
export const SuccessResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            _200ResultSchema,
            _200ProvenanceSchema,
            _200MetricsSchema,
            _200ExplanationsSchema,
          ]),
        ),
      ),
    },
  },
  description: 'Success',
}
export const SuccessResultResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(_200ResultSchema)) } },
  description: 'Success',
}
export const SuccessSingleResultResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(_200SingleResultSchema)) } },
  description: 'Success',
}
export const SuccessZipResponseResponse = {
  content: { 'application/gzip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  description: "Success. You will find a gzip file is in the response's message body",
}
