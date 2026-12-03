import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('json', SearchParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/queries',
    sValidator(
      'json',
      z.strictObject({
        requests: z.array(SearchQuerySchema),
        strategy: SearchStrategySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        facetName: z.string(),
      }),
    ),
    sValidator(
      'json',
      z.strictObject({
        params: ParamsAsStringSchema.exactOptional(),
        facetQuery: FacetQuerySchema.exactOptional(),
        maxFacetHits: MaxFacetHitsSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/browse',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('json', BrowseParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'json',
      z
        .object({})
        .meta({ examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        attributesToRetrieve: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    sValidator(
      'json',
      z
        .object({})
        .meta({ examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('json', DeleteByParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/clear',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({ createIfNotExists: z.stringbool().default(true).exactOptional() }),
    ),
    sValidator('json', z.object({}).meta({ description: 'Attributes to update.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/batch',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('json', BatchWriteParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/batch',
    sValidator(
      'json',
      z
        .strictObject({
          requests: z.array(
            z.strictObject({
              action: ActionSchema,
              body: z
                .object({})
                .meta({ description: 'Operation arguments (varies with specified `action`).' })
                .exactOptional(),
              indexName: IndexNameSchema,
            }),
          ),
        })
        .meta({ description: 'Batch parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/objects',
    sValidator(
      'json',
      z
        .strictObject({
          requests: z.array(
            z
              .strictObject({
                attributesToRetrieve: z
                  .array(z.string())
                  .meta({
                    description:
                      'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                    examples: [['author', 'title', 'content']],
                  })
                  .exactOptional(),
                objectID: z
                  .string()
                  .meta({
                    description: 'Object ID for the record to retrieve.',
                    examples: ['product-1'],
                  }),
                indexName: z
                  .string()
                  .meta({
                    description: 'Index from which to retrieve the records.',
                    examples: ['books'],
                  }),
              })
              .meta({ description: 'Request body for retrieving records.' }),
          ),
        })
        .meta({ description: 'Request parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/settings',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        getVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/settings',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    sValidator('json', IndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: z.string().meta({ examples: ['synonymID'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: z.string().meta({ examples: ['synonymID'] }),
      }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    sValidator('json', SynonymHitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: z.string().meta({ examples: ['synonymID'] }),
      }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/batch',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        forwardToReplicas: z.stringbool().exactOptional(),
        replaceExistingSynonyms: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', SynonymHitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/search',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'json',
      z.strictObject({
        query: QuerySchema.exactOptional(),
        type: SynonymTypeSchema.exactOptional(),
        page: PageSchema.exactOptional(),
        hitsPerPage: HitsPerPageSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/keys', (c) => { throw new Error('Not implemented') })
  .post('/1/keys', sValidator('json', ApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/keys/:key',
    sValidator('param', z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/keys/:key',
    sValidator('param', z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/keys/:key',
    sValidator('param', z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/keys/:key/restore',
    sValidator('param', z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    sValidator('json', RuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/batch',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        forwardToReplicas: z.stringbool().exactOptional(),
        clearExistingRules: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', z.array(RuleSchema).meta({ description: 'Rules to add or replace.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator('query', z.object({ forwardToReplicas: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/search',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'json',
      z
        .strictObject({
          query: ParametersQuerySchema.exactOptional(),
          anchoring: AnchoringSchema.exactOptional(),
          context: z
            .string()
            .meta({
              description: 'Only return rules that match the context (exact match).',
              examples: ['mobile'],
            })
            .exactOptional(),
          page: ParametersPageSchema.exactOptional(),
          hitsPerPage: ParametersHitsPerPageSchema.exactOptional(),
          enabled: z
            .xor([
              z
                .boolean()
                .meta({
                  description:
                    'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
                }),
              z.null(),
            ])
            .default(null)
            .exactOptional(),
        })
        .meta({ description: 'Rules search parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    sValidator('param', z.object({ dictionaryName: DictionaryTypeSchema })),
    sValidator(
      'json',
      z
        .strictObject({
          clearExistingDictionaryEntries: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
            })
            .exactOptional(),
          requests: z
            .array(z.strictObject({ action: DictionaryActionSchema, body: DictionaryEntrySchema }))
            .meta({ description: 'List of additions and deletions to your dictionaries.' }),
        })
        .meta({ description: 'Request body for updating dictionary entries.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    sValidator('param', z.object({ dictionaryName: DictionaryTypeSchema })),
    sValidator(
      'json',
      z
        .strictObject({
          query: QuerySchema,
          page: PageSchema.exactOptional(),
          hitsPerPage: HitsPerPageSchema.exactOptional(),
          language: SupportedLanguageSchema.exactOptional(),
        })
        .meta({ description: 'Search parameter.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/1/dictionaries/*/settings',
    sValidator(
      'json',
      z
        .strictObject({ disableStandardEntries: StandardEntriesSchema })
        .meta({
          description: 'Turn on or off the built-in Algolia stop words for a specific language.\n',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(null)
              .nullable(),
          )
          .exactOptional(),
        hitsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping',
    sValidator('header', z.object({ 'x-algolia-user-id': UserIDSchema })),
    sValidator(
      'json',
      z
        .strictObject({ cluster: ClusterNameSchema })
        .meta({ description: 'Assign userID parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/batch',
    sValidator('header', z.object({ 'x-algolia-user-id': UserIDSchema })),
    sValidator(
      'json',
      z
        .strictObject({
          cluster: ClusterNameSchema,
          users: z
            .array(z.string())
            .meta({
              description: 'User IDs to assign.',
              examples: [['einstein', 'bohr', 'feynman']],
            }),
        })
        .meta({ description: 'Assign userID parameters.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters/mapping/top', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping/:userID',
    sValidator('param', z.object({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/clusters/mapping/:userID',
    sValidator('param', z.object({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters', (c) => { throw new Error('Not implemented') })
  .post(
    '/1/clusters/mapping/search',
    sValidator(
      'json',
      z
        .strictObject({
          query: z.string(),
          clusterName: ClusterNameSchema.exactOptional(),
          page: PageSchema.exactOptional(),
          hitsPerPage: HitsPerPageSchema.exactOptional(),
        })
        .meta({ description: 'OK' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/pending',
    sValidator('query', z.object({ getClusters: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/security/sources', (c) => { throw new Error('Not implemented') })
  .put('/1/security/sources', sValidator('json', SourcesSchema), (c) => { throw new Error('Not implemented') })
  .post('/1/security/sources/append', sValidator('json', SourceSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/1/security/sources/:source',
    sValidator('param', z.object({ source: z.string().meta({ examples: ['10.0.0.1/32'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/logs',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(1000),
          )
          .default(10)
          .exactOptional(),
        indexName: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        type: LogTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/task/:taskID',
    sValidator(
      'param',
      z.object({
        taskID: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1506303845001] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    sValidator(
      'param',
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        taskID: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [1506303845001] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/operation',
    sValidator(
      'param',
      z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    sValidator(
      'json',
      z.strictObject({
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        scope: z
          .array(ScopeTypeSchema)
          .meta({
            description:
              '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .default(null)
              .nullable(),
          )
          .exactOptional(),
        hitsPerPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
