import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator('json', SearchParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/queries',
    tbValidator(
      'json',
      Type.Object(
        { requests: Type.Array(SearchQuerySchema), strategy: Type.Optional(SearchStrategySchema) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        facetName: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          params: Type.Optional(ParamsAsStringSchema),
          facetQuery: Type.Optional(FacetQuerySchema),
          maxFacetHits: Type.Optional(MaxFacetHitsSchema),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/browse',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator('json', BrowseParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {},
        { examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ attributesToRetrieve: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {},
        { examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator('json', DeleteByParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/clear',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        createIfNotExists: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', Type.Object({}, { description: 'Attributes to update.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/batch',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator('json', BatchWriteParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/batch',
    tbValidator(
      'json',
      Type.Object(
        {
          requests: Type.Array(
            Type.Object(
              {
                action: ActionSchema,
                body: Type.Optional(
                  Type.Object(
                    {},
                    { description: 'Operation arguments (varies with specified `action`).' },
                  ),
                ),
                indexName: IndexNameSchema,
              },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false, description: 'Batch parameters.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/objects',
    tbValidator(
      'json',
      Type.Object(
        {
          requests: Type.Array(
            Type.Object(
              {
                attributesToRetrieve: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                    examples: [['author', 'title', 'content']],
                  }),
                ),
                objectID: Type.String({
                  description: 'Object ID for the record to retrieve.',
                  examples: ['product-1'],
                }),
                indexName: Type.String({
                  description: 'Index from which to retrieve the records.',
                  examples: ['books'],
                }),
              },
              { additionalProperties: false, description: 'Request body for retrieving records.' },
            ),
          ),
        },
        { additionalProperties: false, description: 'Request parameters.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/settings',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        getVersion: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/settings',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', IndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: Type.String({ examples: ['synonymID'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: Type.String({ examples: ['synonymID'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SynonymHitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: Type.String({ examples: ['synonymID'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/batch',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        replaceExistingSynonyms: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', SynonymHitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/search',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          query: Type.Optional(QuerySchema),
          type: Type.Optional(SynonymTypeSchema),
          page: Type.Optional(PageSchema),
          hitsPerPage: Type.Optional(HitsPerPageSchema),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/keys', (c) => { throw new Error('Not implemented') })
  .post('/1/keys', tbValidator('json', ApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/keys/:key',
    tbValidator('param', Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/keys/:key',
    tbValidator('param', Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    tbValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/keys/:key',
    tbValidator('param', Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/keys/:key/restore',
    tbValidator('param', Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', RuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/batch',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        clearExistingRules: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', Type.Array(RuleSchema, { description: 'Rules to add or replace.' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        forwardToReplicas: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/search',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          query: Type.Optional(ParametersQuerySchema),
          anchoring: Type.Optional(AnchoringSchema),
          context: Type.Optional(
            Type.String({
              description: 'Only return rules that match the context (exact match).',
              examples: ['mobile'],
            }),
          ),
          page: Type.Optional(ParametersPageSchema),
          hitsPerPage: Type.Optional(ParametersHitsPerPageSchema),
          enabled: Type.Optional(
            Type.Union(
              [
                Type.Boolean({
                  description:
                    'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
                }),
                Type.Null(),
              ],
              { default: null },
            ),
          ),
        },
        { additionalProperties: false, description: 'Rules search parameters.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    tbValidator('param', Type.Object({ dictionaryName: DictionaryTypeSchema })),
    tbValidator(
      'json',
      Type.Object(
        {
          clearExistingDictionaryEntries: Type.Optional(
            Type.Boolean({
              description:
                'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
              default: false,
            }),
          ),
          requests: Type.Array(
            Type.Object(
              { action: DictionaryActionSchema, body: DictionaryEntrySchema },
              { additionalProperties: false },
            ),
            { description: 'List of additions and deletions to your dictionaries.' },
          ),
        },
        {
          additionalProperties: false,
          description: 'Request body for updating dictionary entries.',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    tbValidator('param', Type.Object({ dictionaryName: DictionaryTypeSchema })),
    tbValidator(
      'json',
      Type.Object(
        {
          query: QuerySchema,
          page: Type.Optional(PageSchema),
          hitsPerPage: Type.Optional(HitsPerPageSchema),
          language: Type.Optional(SupportedLanguageSchema),
        },
        { additionalProperties: false, description: 'Search parameter.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/1/dictionaries/*/settings',
    tbValidator(
      'json',
      Type.Object(
        { disableStandardEntries: StandardEntriesSchema },
        {
          additionalProperties: false,
          description: 'Turn on or off the built-in Algolia stop words for a specific language.\n',
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { default: null },
          ),
        ),
        hitsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping',
    tbValidator('header', Type.Object({ 'x-algolia-user-id': UserIDSchema })),
    tbValidator(
      'json',
      Type.Object(
        { cluster: ClusterNameSchema },
        { additionalProperties: false, description: 'Assign userID parameters.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/batch',
    tbValidator('header', Type.Object({ 'x-algolia-user-id': UserIDSchema })),
    tbValidator(
      'json',
      Type.Object(
        {
          cluster: ClusterNameSchema,
          users: Type.Array(Type.String(), {
            description: 'User IDs to assign.',
            examples: [['einstein', 'bohr', 'feynman']],
          }),
        },
        { additionalProperties: false, description: 'Assign userID parameters.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters/mapping/top', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping/:userID',
    tbValidator('param', Type.Object({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/clusters/mapping/:userID',
    tbValidator('param', Type.Object({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters', (c) => { throw new Error('Not implemented') })
  .post(
    '/1/clusters/mapping/search',
    tbValidator(
      'json',
      Type.Object(
        {
          query: Type.String(),
          clusterName: Type.Optional(ClusterNameSchema),
          page: Type.Optional(PageSchema),
          hitsPerPage: Type.Optional(HitsPerPageSchema),
        },
        { additionalProperties: false, description: 'OK' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/pending',
    tbValidator(
      'query',
      Type.Object({
        getClusters: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/security/sources', (c) => { throw new Error('Not implemented') })
  .put('/1/security/sources', tbValidator('json', SourcesSchema), (c) => { throw new Error('Not implemented') })
  .post('/1/security/sources/append', tbValidator('json', SourceSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/1/security/sources/:source',
    tbValidator('param', Type.Object({ source: Type.String({ examples: ['10.0.0.1/32'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/logs',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        indexName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        type: Type.Optional(LogTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/task/:taskID',
    tbValidator(
      'param',
      Type.Object({
        taskID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    tbValidator(
      'param',
      Type.Object({
        indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
        taskID: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/operation',
    tbValidator(
      'param',
      Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          operation: OperationTypeSchema,
          destination: IndexNameSchema,
          scope: Type.Optional(
            Type.Array(ScopeTypeSchema, {
              description:
                '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union(
            [
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ],
            { default: null },
          ),
        ),
        hitsPerPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
