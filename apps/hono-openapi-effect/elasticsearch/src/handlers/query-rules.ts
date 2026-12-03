import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesResultSchema,
  QueryRulesTypesQueryRuleSchema,
  QueryRulesTypesQueryRuleTypeSchema,
  QueryRulesTypesQueryRuleCriteriaSchema,
  QueryRulesTypesQueryRuleActionsSchema,
  QueryRulesTypesQueryRulesetSchema,
  QueryRulesListRulesetsQueryRulesetListItemSchema,
  QueryRulesTestQueryRulesetMatchedRuleSchema,
} from '../components'

export const queryRulesHandler = new Hono()
  .get(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Get a query rule',
      description:
        'Get details about a query rule within a query ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About seeing rules and rulesets',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#accessing-the-query-rules-ui',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/get-query-rule.html',
      },
      operationId: 'query-rules-get-rule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryRulesTypesQueryRuleSchema)),
              examples: {
                QueryRuleGetResponseExample1: {
                  description:
                    'A successful response from `GET _query_rules/my-ruleset/_rule/my-rule1`.',
                  value:
                    '{\n  "rule_id": "my-rule1",\n  "type": "pinned",\n  "criteria": [\n    {\n      "type": "contains",\n      "metadata": "query_string",\n      "values": [\n        "pugs",\n        "puggles"\n      ]\n    }\n  ],\n  "actions": {\n    "ids": [\n      "id1",\n      "id2"\n    ]\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Create or update a query rule',
      description:
        'Create or update a query rule within a query ruleset.\n\nIMPORTANT: Due to limitations within pinned queries, you can only pin documents using ids or docs, but cannot use both in single rule.\nIt is advised to use one or the other in query rulesets, to avoid errors.\nAdditionally, pinned queries have a maximum limit of 100 pinned hits.\nIf multiple matching rules pin more than 100 documents, only the first 100 documents are pinned in the order they are specified in the ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About editing rules and rulesets',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#edit-a-rule',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/put-query-rule.html',
      },
      operationId: 'query-rules-put-rule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: QueryRulesTypesQueryRuleTypeSchema.annotate({ description: 'The type of rule.' }),
          criteria: Schema.Union([
            QueryRulesTypesQueryRuleCriteriaSchema,
            Schema.Array(QueryRulesTypesQueryRuleCriteriaSchema),
          ]).annotate({
            description:
              'The criteria that must be met for the rule to be applied.\nIf multiple criteria are specified for a rule, all criteria must be met for the rule to be applied.',
          }),
          actions: QueryRulesTypesQueryRuleActionsSchema.annotate({
            description:
              'The actions to take when the rule is matched.\nThe format of this action depends on the rule type.',
          }),
          priority: Schema.optionalKey(Schema.Number),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id/_rule/:rule_id',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Delete a query rule',
      description:
        'Delete a query rule within a query ruleset.\nThis is a destructive action that is only recoverable by re-adding the same rule with the create or update query rule API.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About deleting a query rule',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#delete-a-rule',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/delete-query-rule.html',
      },
      operationId: 'query-rules-delete-rule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ruleset_id: TypesIdSchema, rule_id: TypesIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules/:ruleset_id',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Get a query ruleset',
      description:
        'Get details about a query ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About seeing rules and rulesets',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#accessing-the-query-rules-ui',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/get-query-ruleset.html',
      },
      operationId: 'query-rules-get-ruleset',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryRulesTypesQueryRulesetSchema)),
              examples: {
                QueryRulesetGetResponseExample1: {
                  description: 'A successful response from `GET _query_rules/my-ruleset/`.',
                  value:
                    '{\n    "ruleset_id": "my-ruleset",\n    "rules": [\n        {\n            "rule_id": "my-rule1",\n            "type": "pinned",\n            "criteria": [\n                {\n                    "type": "contains",\n                    "metadata": "query_string",\n                    "values": [ "pugs", "puggles" ]\n                }\n            ],\n            "actions": {\n                "ids": [\n                    "id1",\n                    "id2"\n                ]\n            }\n        },\n        {\n            "rule_id": "my-rule2",\n            "type": "pinned",\n            "criteria": [\n                {\n                    "type": "fuzzy",\n                    "metadata": "query_string",\n                    "values": [ "rescue dogs" ]\n                }\n            ],\n            "actions": {\n                "docs": [\n                    {\n                        "_index": "index1",\n                        "_id": "id3"\n                    },\n                    {\n                        "_index": "index2",\n                        "_id": "id4"\n                    }\n                ]\n            }\n        }\n    ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_query_rules/:ruleset_id',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Create or update a query ruleset',
      description:
        'There is a limit of 100 rules per ruleset.\nThis limit can be increased by using the `xpack.applications.rules.max_rules_per_ruleset` cluster setting.\n\nIMPORTANT: Due to limitations within pinned queries, you can only select documents using `ids` or `docs`, but cannot use both in single rule.\nIt is advised to use one or the other in query rulesets, to avoid errors.\nAdditionally, pinned queries have a maximum limit of 100 pinned hits.\nIf multiple matching rules pin more than 100 documents, only the first 100 documents are pinned in the order they are specified in the ruleset.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About editing rules and rulesets',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#edit-a-rule',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/put-query-ruleset.html',
      },
      operationId: 'query-rules-put-ruleset',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.Union([
            QueryRulesTypesQueryRuleSchema,
            Schema.Array(QueryRulesTypesQueryRuleSchema),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_query_rules/:ruleset_id',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Delete a query ruleset',
      description:
        'Remove a query ruleset and its associated data.\nThis is a destructive action that is not recoverable.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About deleting a query ruleset',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#delete-a-ruleset',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/delete-query-ruleset.html',
      },
      operationId: 'query-rules-delete-ruleset',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_query_rules',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Get all query rulesets',
      description:
        'Get summarized information about the query rulesets.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      externalDocs: {
        description: 'About seeing rules and rulesets',
        url: 'https://www.elastic.co/docs/solutions/search/query-rules-ui#accessing-the-query-rules-ui',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/list-query-rulesets.html',
      },
      operationId: 'query-rules-list-rulesets',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number,
                    results: Schema.Array(QueryRulesListRulesetsQueryRulesetListItemSchema),
                  }),
                ),
              ),
              examples: {
                QueryRulesetListResponseExample1: {
                  description: 'A successful response from `GET _query_rules/?from=0&size=3`.',
                  value:
                    '{\n    "count": 3,\n    "results": [\n        {\n            "ruleset_id": "ruleset-1",\n            "rule_total_count": 1,\n            "rule_criteria_types_counts": {\n                "exact": 1\n            }\n        },\n        {\n            "ruleset_id": "ruleset-2",\n            "rule_total_count": 2,\n            "rule_criteria_types_counts": {\n                "exact": 1,\n                "fuzzy": 1\n            }\n        },\n        {\n            "ruleset_id": "ruleset-3",\n            "rule_total_count": 3,\n            "rule_criteria_types_counts": {\n                "exact": 1,\n                "fuzzy": 2\n            }\n        }\n    ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_query_rules/:ruleset_id/_test',
    describeRoute({
      tags: ['query_rules'],
      summary: 'Test a query ruleset',
      description:
        'Evaluate match criteria against a query ruleset to identify the rules that would match that criteria.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_query_rules`\n',
      operationId: 'query-rules-test',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    total_matched_rules: Schema.Number,
                    matched_rules: Schema.Array(QueryRulesTestQueryRulesetMatchedRuleSchema),
                  }),
                ),
              ),
              examples: {
                QueryRulesetTestResponseExample1: {
                  description: 'A successful response from `POST _query_rules/my-ruleset/_test`.',
                  value:
                    '{\n  "total_matched_rules": 1,\n  "matched_rules": [\n    {\n      "ruleset_id": "my-ruleset",\n      "rule_id": "my-rule1"\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleset_id: TypesIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          match_criteria: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description:
              'The match criteria to apply to rules in the given query ruleset.\nMatch criteria should match the keys defined in the `criteria.metadata` field of the rule.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
