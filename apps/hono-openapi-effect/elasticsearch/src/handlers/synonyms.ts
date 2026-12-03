import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesResultSchema,
  TypesErrorResponseBaseSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  SynonymsTypesSynonymsUpdateResultSchema,
  SynonymsTypesSynonymRuleReadSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsGetSynonymsSetsSynonymsSetItemSchema,
  SynonymsTypesSynonymRuleSchema,
} from '../components'

export const synonymsHandler = new Hono()
  .get(
    '/_synonyms/:id',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Get a synonym set',
      description:
        '\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-get-synonym',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.annotate({
                      description:
                        'The total number of synonyms rules that the synonyms set contains.',
                    }),
                    synonyms_set: Schema.Array(SynonymsTypesSynonymRuleReadSchema).annotate({
                      description: 'Synonym rule details.',
                    }),
                  }),
                ),
              ),
              examples: {
                SynonymsGetResponseExample1: {
                  description: 'A successful response from `GET _synonyms/my-synonyms-set`.',
                  value:
                    '{\n  "count": 3,\n  "synonyms_set": [\n    {\n      "id": "test-1",\n      "synonyms": "hello, hi"\n    },\n    {\n      "id": "test-2",\n      "synonyms": "bye, goodbye"\n    },\n    {\n      "id": "test-3",\n      "synonyms": "test => check"\n    }\n  ]\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          search_after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_synonyms/:id',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Create or update a synonym set',
      description:
        'Synonym sets are limited to a maximum of 100,000 synonym rules per set by default.\nThis limit is configurable using the `synonyms.max_synonym_rules` cluster setting.\n\nWhen an existing synonyms set is updated, the search analyzers that use the synonyms set are reloaded automatically for all indices.\nThis is equivalent to invoking the reload search analyzers API for all indices that use the synonyms set.\n\nFor practical examples of how to create or update a synonyms set, refer to the External documentation.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      externalDocs: {
        description: 'About synonym API examples',
        url: 'https://www.elastic.co/docs/solutions/search/full-text/create-update-synonyms-api-example',
        'x-previousVersionUrl':
          'https://www.elastic.co/guide/en/elasticsearch/reference/8.19/put-synonyms-set.html',
      },
      operationId: 'synonyms-put-synonym',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: TypesResultSchema.annotate({
                      description: 'The update operation result.',
                    }),
                    reload_analyzers_details: Schema.optionalKey(
                      IndicesReloadSearchAnalyzersReloadResultSchema.annotate({
                        description:
                          'Updating a synonyms set can reload the associated analyzers in case refresh is set to true.\nThis information is the analyzers reloading result.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: '\nThe synonym rules are not valid.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TypesErrorResponseBaseSchema)),
              examples: {
                SynonymsPutResponseExample1: {
                  description:
                    'An abbreviated response from `PUT _synonyms/my-synonyms-set`. If any of the synonym rules included is not valid, the API returns an error.\n',
                  value:
                    '{\n  "error": {\n    "root_cause": [\n      {\n        "type": "action_request_validation_exception",\n        "reason": "Validation Failed: 1: More than one explicit mapping specified in the same synonyms rule: [hello => hi => howdy];",\n        "stack_trace": ...\n      }\n    ],\n    "type": "action_request_validation_exception",\n    "reason": "Validation Failed: 1: More than one explicit mapping specified in the same synonyms rule: [hello => hi => howdy];",\n    "stack_trace": ...\n  },\n  "status": 400\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          append: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          synonyms_set: Schema.Union([
            SynonymsTypesSynonymRuleSchema,
            Schema.Array(SynonymsTypesSynonymRuleSchema),
          ]).annotate({ description: 'The synonym rules definitions for the synonyms set.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_synonyms/:id',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Delete a synonym set',
      description:
        "You can only delete a synonyms set that is not in use by any index analyzer.\n\nSynonyms sets can be used in synonym graph token filters and synonym token filters.\nThese synonym filters can be used as part of search analyzers.\n\nAnalyzers need to be loaded when an index is restored (such as when a node starts, or the index becomes open).\nEven if the analyzer is not used on any field mapping, it still needs to be loaded on the index recovery phase.\n\nIf any analyzers cannot be loaded, the index becomes unavailable and the cluster status becomes red or yellow as index shards are not available.\nTo prevent that, synonyms sets that are used in analyzers can't be deleted.\nA delete request in this case will return a 400 response code.\n\nTo remove a synonyms set, you must first remove all indices that contain analyzers using it.\nYou can migrate an index by creating a new index that does not contain the token filter with the synonyms set, and use the reindex API in order to copy over the index data.\nOnce finished, you can delete the index.\nWhen the synonyms set is not used in analyzers, you will be able to delete it.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n",
      operationId: 'synonyms-delete-synonym',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_synonyms/:set_id/:rule_id',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Get a synonym rule',
      description:
        'Get a synonym rule from a synonym set.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-get-synonym-rule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynonymsTypesSynonymRuleReadSchema)),
              examples: {
                SynonymRuleGetResponseExample1: {
                  description: 'A successful response from `GET _synonyms/my-synonyms-set/test-1`.',
                  value: '{\n  "id": "test-1",\n  "synonyms": "hello, hi"\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_synonyms/:set_id/:rule_id',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Create or update a synonym rule',
      description:
        'Create or update a synonym rule in a synonym set.\n\nIf any of the synonym rules included is invalid, the API returns an error.\n\nWhen you update a synonym rule, all analyzers using the synonyms set will be reloaded automatically to reflect the new rule.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-put-synonym-rule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynonymsTypesSynonymsUpdateResultSchema)),
              examples: {
                SynonymRuleResponseExample1: {
                  description:
                    'A successful response from `PUT _synonyms/my-synonyms-set/test-1`.\n',
                  value:
                    '{\n  "result": "updated",\n  "reload_analyzers_details": {\n    "_shards": {\n      "total": 2,\n      "successful": 1,\n      "failed": 0\n    },\n    "reload_details": [\n      {\n        "index": "test-index",\n        "reloaded_analyzers": [\n          "my_search_analyzer"\n        ],\n        "reloaded_node_ids": [\n          "1wYFZzq8Sxeu_Jvt9mlbkg"\n        ]\n      }\n    ]\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          synonyms: SynonymsTypesSynonymStringSchema.annotate({
            description: 'The synonym rule information definition, which must be in Solr format.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/text-analysis/analysis-synonym-graph-tokenfilter#analysis-synonym-graph-define-synonyms',
            },
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_synonyms/:set_id/:rule_id',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Delete a synonym rule',
      description:
        'Delete a synonym rule from a synonym set.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-delete-synonym-rule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynonymsTypesSynonymsUpdateResultSchema)),
              examples: {
                SynonymRuleDeleteResponseExample1: {
                  description:
                    'A successful response from `DELETE _synonyms/my-synonyms-set/test-1`. All analyzers using this synonyms set will be reloaded automatically to reflect the rule being deleted.\n',
                  value:
                    '{\n  "result": "deleted",\n  "reload_analyzers_details": {\n    "_shards": {\n      "total": 2,\n      "successful": 1,\n      "failed": 0\n    },\n    "reload_details": [\n      {\n        "index": "test-index",\n        "reloaded_analyzers": [\n          "my_search_analyzer"\n        ],\n        "reloaded_node_ids": [\n          "1wYFZzq8Sxeu_Jvt9mlbkg"\n        ]\n      }\n    ]\n  }\n}',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_synonyms',
    describeRoute({
      tags: ['synonyms'],
      summary: 'Get all synonym sets',
      description:
        'Get a summary of all defined synonym sets.\n\n## Required authorization\n\n* Cluster privileges: `manage_search_synonyms`\n',
      operationId: 'synonyms-get-synonyms-sets',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.annotate({
                      description: 'The total number of synonyms sets defined.',
                    }),
                    results: Schema.Array(SynonymsGetSynonymsSetsSynonymsSetItemSchema).annotate({
                      description:
                        'The identifier and total number of defined synonym rules for each synonyms set.',
                    }),
                  }),
                ),
              ),
              examples: {
                SynonymsSetsGetResponseExample1: {
                  description: 'A successful response from `GET _synonyms`.',
                  value:
                    '{\n  "count": 3,\n  "results": [\n    {\n      "synonyms_set": "ecommerce-synonyms",\n      "count": 2\n    },\n    {\n      "synonyms_set": "my-synonyms-set",\n      "count": 3\n    },\n    {\n      "synonyms_set": "new-ecommerce-synonyms",\n      "count": 1\n    }\n  ]\n}',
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
