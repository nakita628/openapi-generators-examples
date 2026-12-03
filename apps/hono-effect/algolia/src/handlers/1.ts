import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ParamsAsStringSchema,
  QuerySchema,
  PageSchema,
  SupportedLanguageSchema,
  HitsPerPageSchema,
  SearchParamsSchema,
  ObjectIDSchema,
  IndexNameSchema,
  FacetQuerySchema,
  MaxFacetHitsSchema,
  SearchQuerySchema,
  SearchStrategySchema,
  BrowseParamsSchema,
  DeleteByParamsSchema,
  ActionSchema,
  BatchWriteParamsSchema,
  IndexSettingsSchema,
  SynonymTypeSchema,
  SynonymHitSchema,
  SynonymHitsSchema,
  ApiKeySchema,
  RuleIDSchema,
  AnchoringSchema,
  RuleSchema,
  ParametersQuerySchema,
  ParametersPageSchema,
  ParametersHitsPerPageSchema,
  DictionaryTypeSchema,
  DictionaryActionSchema,
  DictionaryEntrySchema,
  StandardEntriesSchema,
  UserIDSchema,
  ClusterNameSchema,
  SourceSchema,
  SourcesSchema,
  OperationTypeSchema,
  ScopeTypeSchema,
} from '../components'

export const _1Handler = new Hono()
  .post(
    '/1/indexes/:indexName/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/queries',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            requests: Schema.Array(SearchQuerySchema),
            strategy: Schema.optionalKey(SearchStrategySchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['requests', 'strategy'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          facetName: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            params: Schema.optionalKey(ParamsAsStringSchema),
            facetQuery: Schema.optionalKey(FacetQuerySchema),
            maxFacetHits: Schema.optionalKey(MaxFacetHitsSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['params', 'facetQuery', 'maxFacetHits'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/browse',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrowseParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attributesToRetrieve: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            { objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteByParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/clear',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createIfNotExists: Schema.String.check(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Attributes to update.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchWriteParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/batch',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            requests: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  action: ActionSchema,
                  body: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description: 'Operation arguments (varies with specified `action`).',
                    }),
                  ),
                  indexName: IndexNameSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['action', 'body', 'indexName'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['requests'].includes(key)),
            ),
          )
          .annotate({ description: 'Batch parameters.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/objects',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            requests: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  attributesToRetrieve: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                      jsonSchemaExamples: [['author', 'title', 'content']],
                    }),
                  ),
                  objectID: Schema.String.annotate({
                    description: 'Object ID for the record to retrieve.',
                    jsonSchemaExamples: ['product-1'],
                  }),
                  indexName: Schema.String.annotate({
                    description: 'Index from which to retrieve the records.',
                    jsonSchemaExamples: ['books'],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['attributesToRetrieve', 'objectID', 'indexName'].includes(key),
                    ),
                  ),
                )
                .annotate({ description: 'Request body for retrieving records.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['requests'].includes(key)),
            ),
          )
          .annotate({ description: 'Request parameters.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          getVersion: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    sValidator('json', Schema.toStandardSchemaV1(IndexSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    sValidator('json', Schema.toStandardSchemaV1(SynonymHitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Schema.String.annotate({ jsonSchemaExamples: ['synonymID'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
          replaceExistingSynonyms: Schema.optionalKey(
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
    ),
    sValidator('json', Schema.toStandardSchemaV1(SynonymHitsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.optionalKey(QuerySchema),
            type: Schema.optionalKey(SynonymTypeSchema),
            page: Schema.optionalKey(PageSchema),
            hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['query', 'type', 'page', 'hitsPerPage'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/keys', (c) => { throw new Error('Not implemented') })
  .post('/1/keys', sValidator('json', Schema.toStandardSchemaV1(ApiKeySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/keys/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/keys/:key/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_API_KEY'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    sValidator('json', Schema.toStandardSchemaV1(RuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
          clearExistingRules: Schema.optionalKey(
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
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(RuleSchema).annotate({ description: 'Rules to add or replace.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forwardToReplicas: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.optionalKey(ParametersQuerySchema),
            anchoring: Schema.optionalKey(AnchoringSchema),
            context: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Only return rules that match the context (exact match).',
                jsonSchemaExamples: ['mobile'],
              }),
            ),
            page: Schema.optionalKey(ParametersPageSchema),
            hitsPerPage: Schema.optionalKey(ParametersHitsPerPageSchema),
            enabled: Schema.Union([
              Schema.Boolean.annotate({
                description:
                  'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
              }),
              Schema.Null,
            ]).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['query', 'anchoring', 'context', 'page', 'hitsPerPage', 'enabled'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Rules search parameters.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dictionaryName: DictionaryTypeSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            clearExistingDictionaryEntries: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
            }),
            requests: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({ action: DictionaryActionSchema, body: DictionaryEntrySchema }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['action', 'body'].includes(key)),
                ),
              ),
            ).annotate({ description: 'List of additions and deletions to your dictionaries.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['clearExistingDictionaryEntries', 'requests'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Request body for updating dictionary entries.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dictionaryName: DictionaryTypeSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: QuerySchema,
            page: Schema.optionalKey(PageSchema),
            hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
            language: Schema.optionalKey(SupportedLanguageSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['query', 'page', 'hitsPerPage', 'language'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'Search parameter.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/1/dictionaries/*/settings',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ disableStandardEntries: StandardEntriesSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['disableStandardEntries'].includes(key)),
            ),
          )
          .annotate({
            description:
              'Turn on or off the built-in Algolia stop words for a specific language.\n',
          }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          hitsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-algolia-user-id': UserIDSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ cluster: ClusterNameSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['cluster'].includes(key)),
            ),
          )
          .annotate({ description: 'Assign userID parameters.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/batch',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-algolia-user-id': UserIDSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            cluster: ClusterNameSchema,
            users: Schema.Array(Schema.String).annotate({
              description: 'User IDs to assign.',
              jsonSchemaExamples: [['einstein', 'bohr', 'feynman']],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['cluster', 'users'].includes(key)),
            ),
          )
          .annotate({ description: 'Assign userID parameters.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters/mapping/top', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping/:userID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userID: UserIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/clusters/mapping/:userID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userID: UserIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters', (c) => { throw new Error('Not implemented') })
  .post(
    '/1/clusters/mapping/search',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            query: Schema.String,
            clusterName: Schema.optionalKey(ClusterNameSchema),
            page: Schema.optionalKey(PageSchema),
            hitsPerPage: Schema.optionalKey(HitsPerPageSchema),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['query', 'clusterName', 'page', 'hitsPerPage'].includes(key),
              ),
            ),
          )
          .annotate({ description: 'OK' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/pending',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          getClusters: Schema.optionalKey(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/security/sources', (c) => { throw new Error('Not implemented') })
  .put(
    '/1/security/sources',
    sValidator('json', Schema.toStandardSchemaV1(SourcesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/security/sources/append',
    sValidator('json', Schema.toStandardSchemaV1(SourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/security/sources/:source',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.1/32'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          indexName: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          type: Schema.Literals(['all', 'query', 'build', 'error']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/task/:taskID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskID: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [1506303845001] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
          taskID: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [1506303845001] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/operation',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.annotate({ jsonSchemaExamples: ['ALGOLIA_INDEX_NAME'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            operation: OperationTypeSchema,
            destination: IndexNameSchema,
            scope: Schema.optionalKey(
              Schema.Array(ScopeTypeSchema).annotate({
                description:
                  '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['operation', 'destination', 'scope'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.Union([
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
                    .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) => (input === 'null' ? null : input),
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Null),
                  ),
                ]),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
          hitsPerPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
