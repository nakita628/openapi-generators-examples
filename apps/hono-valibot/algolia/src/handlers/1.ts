import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  LogTypeSchema,
  OperationTypeSchema,
  ScopeTypeSchema,
} from '../components'

export const _1Handler = new Hono()
  .post(
    '/1/indexes/:indexName/query',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator('json', SearchParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/queries',
    sValidator(
      'json',
      v.strictObject({
        requests: v.array(SearchQuerySchema),
        strategy: v.optional(SearchStrategySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        facetName: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          params: ParamsAsStringSchema,
          facetQuery: FacetQuerySchema,
          maxFacetHits: MaxFacetHitsSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/browse',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator('json', BrowseParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          attributesToRetrieve: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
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
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator('json', DeleteByParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/clear',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
      }),
    ),
    sValidator(
      'query',
      v.object({
        createIfNotExists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', v.pipe(v.object({}), v.description('Attributes to update.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/batch',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator('json', BatchWriteParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/batch',
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          requests: v.array(
            v.strictObject({
              action: ActionSchema,
              body: v.optional(
                v.pipe(
                  v.object({}),
                  v.description('Operation arguments (varies with specified `action`).'),
                ),
              ),
              indexName: IndexNameSchema,
            }),
          ),
        }),
        v.description('Batch parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/objects',
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          requests: v.array(
            v.pipe(
              v.strictObject({
                attributesToRetrieve: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                    ),
                    v.metadata({ examples: [['author', 'title', 'content']] }),
                  ),
                ),
                objectID: v.pipe(
                  v.string(),
                  v.description('Object ID for the record to retrieve.'),
                  v.metadata({ examples: ['product-1'] }),
                ),
                indexName: v.pipe(
                  v.string(),
                  v.description('Index from which to retrieve the records.'),
                  v.metadata({ examples: ['books'] }),
                ),
              }),
              v.description('Request body for retrieving records.'),
            ),
          ),
        }),
        v.description('Request parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/settings',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'query',
      v.object({
        getVersion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/settings',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', IndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', SynonymHitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          replaceExistingSynonyms: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', SynonymHitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          query: QuerySchema,
          type: SynonymTypeSchema,
          page: PageSchema,
          hitsPerPage: HitsPerPageSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/keys', (c) => { throw new Error('Not implemented') })
  .post('/1/keys', sValidator('json', ApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/keys/:key',
    sValidator(
      'param',
      v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/keys/:key',
    sValidator(
      'param',
      v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }),
    ),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/keys/:key',
    sValidator(
      'param',
      v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/keys/:key/restore',
    sValidator(
      'param',
      v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: RuleIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: RuleIDSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', RuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: RuleIDSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          clearExistingRules: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', v.pipe(v.array(RuleSchema), v.description('Rules to add or replace.'))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          forwardToReplicas: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          query: v.optional(ParametersQuerySchema),
          anchoring: v.optional(AnchoringSchema),
          context: v.optional(
            v.pipe(
              v.string(),
              v.description('Only return rules that match the context (exact match).'),
              v.metadata({ examples: ['mobile'] }),
            ),
          ),
          page: v.optional(ParametersPageSchema),
          hitsPerPage: v.optional(ParametersHitsPerPageSchema),
          enabled: v.optional(
            v.union([
              v.pipe(
                v.boolean(),
                v.description(
                  'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
                ),
              ),
              v.null(),
            ]),
            null,
          ),
        }),
        v.description('Rules search parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    sValidator('param', v.object({ dictionaryName: DictionaryTypeSchema })),
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          clearExistingDictionaryEntries: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
            ),
          ),
          requests: v.pipe(
            v.array(
              v.strictObject({ action: DictionaryActionSchema, body: DictionaryEntrySchema }),
            ),
            v.description('List of additions and deletions to your dictionaries.'),
          ),
        }),
        v.description('Request body for updating dictionary entries.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    sValidator('param', v.object({ dictionaryName: DictionaryTypeSchema })),
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          query: QuerySchema,
          page: v.optional(PageSchema),
          hitsPerPage: v.optional(HitsPerPageSchema),
          language: v.optional(SupportedLanguageSchema),
        }),
        v.description('Search parameter.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/1/dictionaries/*/settings',
    sValidator(
      'json',
      v.pipe(
        v.strictObject({ disableStandardEntries: StandardEntriesSchema }),
        v.description('Turn on or off the built-in Algolia stop words for a specific language.\n'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping',
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          null,
        ),
        hitsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping',
    sValidator('header', v.object({ 'x-algolia-user-id': UserIDSchema })),
    sValidator(
      'json',
      v.pipe(
        v.strictObject({ cluster: ClusterNameSchema }),
        v.description('Assign userID parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/batch',
    sValidator('header', v.object({ 'x-algolia-user-id': UserIDSchema })),
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          cluster: ClusterNameSchema,
          users: v.pipe(
            v.array(v.string()),
            v.description('User IDs to assign.'),
            v.metadata({ examples: [['einstein', 'bohr', 'feynman']] }),
          ),
        }),
        v.description('Assign userID parameters.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters/mapping/top', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping/:userID',
    sValidator('param', v.object({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/clusters/mapping/:userID',
    sValidator('param', v.object({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters', (c) => { throw new Error('Not implemented') })
  .post(
    '/1/clusters/mapping/search',
    sValidator(
      'json',
      v.pipe(
        v.strictObject({
          query: v.string(),
          clusterName: v.optional(ClusterNameSchema),
          page: v.optional(PageSchema),
          hitsPerPage: v.optional(HitsPerPageSchema),
        }),
        v.description('OK'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/pending',
    sValidator(
      'query',
      v.partial(
        v.object({
          getClusters: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/security/sources', (c) => { throw new Error('Not implemented') })
  .put('/1/security/sources', sValidator('json', SourcesSchema), (c) => { throw new Error('Not implemented') })
  .post('/1/security/sources/append', sValidator('json', SourceSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/1/security/sources/:source',
    sValidator(
      'param',
      v.object({ source: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.1/32'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/logs',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        indexName: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        type: v.optional(LogTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/task/:taskID',
    sValidator(
      'param',
      v.object({
        taskID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1506303845001] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    sValidator(
      'param',
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        taskID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1506303845001] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/operation',
    sValidator(
      'param',
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    ),
    sValidator(
      'json',
      v.strictObject({
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        scope: v.optional(
          v.pipe(
            v.array(ScopeTypeSchema),
            v.description(
              '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes',
    sValidator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          null,
        ),
        hitsPerPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
