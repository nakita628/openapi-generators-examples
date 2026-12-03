import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ indexName: 'string' })),
    sValidator('json', SearchParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/queries',
    sValidator(
      'json',
      type({
        requests: type(SearchQuerySchema).array(),
        'strategy?': SearchStrategySchema,
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    sValidator('param', type({ indexName: 'string', facetName: 'string' })),
    sValidator(
      'json',
      type({
        'params?': ParamsAsStringSchema,
        'facetQuery?': FacetQuerySchema,
        'maxFacetHits?': MaxFacetHitsSchema,
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/browse',
    sValidator('param', type({ indexName: 'string' })),
    sValidator('json', BrowseParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName',
    sValidator('param', type({ indexName: 'string' })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/1/indexes/:indexName', sValidator('param', type({ indexName: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/indexes/:indexName/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: ObjectIDSchema })),
    sValidator(
      'query',
      type({
        'attributesToRetrieve?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: ObjectIDSchema })),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: ObjectIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    sValidator('param', type({ indexName: 'string' })),
    sValidator('json', DeleteByParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/clear',
    sValidator('param', type({ indexName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    sValidator('param', type({ indexName: 'string', objectID: ObjectIDSchema })),
    sValidator(
      'query',
      type({
        'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', type({}).describe('Attributes to update.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/batch',
    sValidator('param', type({ indexName: 'string' })),
    sValidator('json', BatchWriteParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/batch',
    sValidator(
      'json',
      type({
        requests: type(
          type({
            action: ActionSchema,
            'body?': type({}).describe('Operation arguments (varies with specified `action`).'),
            indexName: IndexNameSchema,
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }).describe('Batch parameters.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/objects',
    sValidator(
      'json',
      type({
        requests: type(
          type({
            'attributesToRetrieve?': type('string[]').describe(
              'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
            ),
            objectID: type('string').describe('Object ID for the record to retrieve.'),
            indexName: type('string').describe('Index from which to retrieve the records.'),
            '+': 'reject',
          }).describe('Request body for retrieving records.'),
        ).array(),
        '+': 'reject',
      }).describe('Request parameters.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/settings',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'query',
      type({
        'getVersion?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/settings',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', IndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', SynonymHitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/batch',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceExistingSynonyms?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', SynonymHitsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/search',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'json',
      type({
        'query?': QuerySchema,
        'type?': SynonymTypeSchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/keys', (c) => { throw new Error('Not implemented') })
  .post('/1/keys', sValidator('json', ApiKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/1/keys/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/1/keys/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', ApiKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/1/keys/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/1/keys/:key/restore', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: RuleIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: RuleIDSchema })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', RuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    sValidator('param', type({ indexName: 'string', objectID: RuleIDSchema })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/batch',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clearExistingRules?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('json', type(RuleSchema).array().describe('Rules to add or replace.')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'query',
      type({
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/search',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'json',
      type({
        'query?': ParametersQuerySchema,
        'anchoring?': AnchoringSchema,
        'context?': type('string').describe(
          'Only return rules that match the context (exact match).',
        ),
        'page?': ParametersPageSchema,
        'hitsPerPage?': ParametersHitsPerPageSchema,
        'enabled?': type(
          type('boolean').describe(
            'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
          ),
        ).or('null'),
        '+': 'reject',
      }).describe('Rules search parameters.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    sValidator('param', type({ dictionaryName: DictionaryTypeSchema })),
    sValidator(
      'json',
      type({
        'clearExistingDictionaryEntries?': type('boolean').describe(
          'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
        ),
        requests: type(
          type({ action: DictionaryActionSchema, body: DictionaryEntrySchema, '+': 'reject' }),
        )
          .array()
          .describe('List of additions and deletions to your dictionaries.'),
        '+': 'reject',
      }).describe('Request body for updating dictionary entries.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    sValidator('param', type({ dictionaryName: DictionaryTypeSchema })),
    sValidator(
      'json',
      type({
        query: QuerySchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        'language?': SupportedLanguageSchema,
        '+': 'reject',
      }).describe('Search parameter.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/1/dictionaries/*/settings',
    sValidator(
      'json',
      type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' }).describe(
        'Turn on or off the built-in Algolia stop words for a specific language.\n',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/dictionaries/*/languages', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'hitsPerPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping',
    sValidator('header', type({ 'x-algolia-user-id': UserIDSchema })),
    sValidator(
      'json',
      type({ cluster: ClusterNameSchema, '+': 'reject' }).describe('Assign userID parameters.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/batch',
    sValidator('header', type({ 'x-algolia-user-id': UserIDSchema })),
    sValidator(
      'json',
      type({
        cluster: ClusterNameSchema,
        users: type('string[]').describe('User IDs to assign.'),
        '+': 'reject',
      }).describe('Assign userID parameters.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters/mapping/top', (c) => { throw new Error('Not implemented') })
  .get(
    '/1/clusters/mapping/:userID',
    sValidator('param', type({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/clusters/mapping/:userID',
    sValidator('param', type({ userID: UserIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/clusters', (c) => { throw new Error('Not implemented') })
  .post(
    '/1/clusters/mapping/search',
    sValidator(
      'json',
      type({
        query: 'string',
        'clusterName?': ClusterNameSchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        '+': 'reject',
      }).describe('OK'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/pending',
    sValidator(
      'query',
      type({
        'getClusters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/1/security/sources', (c) => { throw new Error('Not implemented') })
  .put('/1/security/sources', sValidator('json', SourcesSchema), (c) => { throw new Error('Not implemented') })
  .post('/1/security/sources/append', sValidator('json', SourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/1/security/sources/:source', sValidator('param', type({ source: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/1/logs',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
        'indexName?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'type?': LogTypeSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/task/:taskID',
    sValidator(
      'param',
      type({
        taskID: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    sValidator(
      'param',
      type({
        indexName: 'string',
        taskID: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/operation',
    sValidator('param', type({ indexName: 'string' })),
    sValidator(
      'json',
      type({
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        'scope?': type(ScopeTypeSchema)
          .array()
          .describe(
            '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes',
    sValidator(
      'query',
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'hitsPerPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
