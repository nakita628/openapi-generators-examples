import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ParamsAsStringSchema,
  QuerySchema,
  PageSchema,
  SupportedLanguageSchema,
  HitsPerPageSchema,
  SearchParamsSchema,
  NbHitsSchema,
  ObjectIDSchema,
  HighlightResultSchema,
  SearchResponseSchema,
  IndexNameSchema,
  FacetQuerySchema,
  MaxFacetHitsSchema,
  SearchQuerySchema,
  SearchStrategySchema,
  SearchForFacetValuesResponseSchema,
  SearchResultSchema,
  BrowseParamsSchema,
  BrowseResponseSchema,
  CreatedAtSchema,
  TaskIDSchema,
  DeletedAtSchema,
  UpdatedAtSchema,
  DeleteByParamsSchema,
  ActionSchema,
  BatchWriteParamsSchema,
  ObjectIDsSchema,
  BatchResponseSchema,
  IndexSettingsSchema,
  SettingsResponseSchema,
  SynonymTypeSchema,
  SynonymHitSchema,
  IdSchema,
  SynonymHitsSchema,
  SearchSynonymsResponseSchema,
  KeyStringSchema,
  ApiKeySchema,
  GetApiKeyResponseSchema,
  AddApiKeyResponseSchema,
  RuleIDSchema,
  AnchoringSchema,
  RuleSchema,
  ParametersQuerySchema,
  ParametersPageSchema,
  ParametersHitsPerPageSchema,
  DictionaryTypeSchema,
  DictionaryActionSchema,
  DictionaryEntrySchema,
  SearchDictionaryEntriesResponseSchema,
  StandardEntriesSchema,
  LanguagesSchema,
  UserIDSchema,
  UserIdSchema,
  ClusterNameSchema,
  NbRecordsSchema,
  DataSizeSchema,
  SourceSchema,
  SourcesSchema,
  LogTypeSchema,
  GetTaskResponseSchema,
  OperationTypeSchema,
  ScopeTypeSchema,
  ListIndicesResponseSchema,
  BadRequestResponse,
  FeatureNotEnabledResponse,
  MethodNotAllowedResponse,
  IndexNotFoundResponse,
  DeletedAtResponse,
  UpdatedAtWithObjectIdResponse,
  UpdatedAtResponse,
  CreatedAtResponse,
} from '../components'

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

export const _1Handler = new Hono()
  .post(
    '/1/indexes/:indexName/query',
    describeRoute({
      tags: ['search'],
      operationId: 'searchSingleIndex',
      summary: 'Search an index',
      description:
        'Searches a single index and returns matching search results as hits.\n\nThis method lets you retrieve up to 1,000 hits.\nIf you need more, use the [`browse` operation](https://www.algolia.com/doc/rest-api/search/browse) or increase the `paginatedLimitedTo` index setting.\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SearchResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(SearchParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/queries',
    describeRoute({
      tags: ['search'],
      operationId: 'search',
      summary: 'Search multiple queries',
      description:
        'Runs multiple search queries against one or more indices in a single API request.\n\nUse cases include:\n\n- Searching different indices, such as products and marketing content.\n- Run multiple queries on the same index with different parameters or filters.\n\nIf you know the expected result type, use the `searchForHits` or `searchForFacets` helper to simplify the response format.\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { results: Type.Array(SearchResultSchema) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            requests: Type.Array(SearchQuerySchema),
            strategy: Type.Optional(SearchStrategySchema),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/facets/:facetName/query',
    describeRoute({
      tags: ['search'],
      operationId: 'searchForFacetValues',
      summary: 'Search for facet values',
      description:
        "Searches for values of a specified facet attribute.\n\n- By default, facet values are sorted by decreasing count.\n  You can adjust this with the `sortFacetValueBy` parameter.\n- Searching for facet values doesn't work if you have **more than 65 searchable facets and searchable attributes combined**.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchForFacetValuesResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          facetName: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            params: Type.Optional(ParamsAsStringSchema),
            facetQuery: Type.Optional(FacetQuerySchema),
            maxFacetHits: Type.Optional(MaxFacetHitsSchema),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/browse',
    describeRoute({
      tags: ['search'],
      operationId: 'browse',
      summary: 'Browse for records',
      description:
        "Retrieves records from an index, up to 1,000 per request.\n\nSearching returns _hits_ (records augmented with highlighting and ranking details).\nBrowsing returns matching records only.\nUse browse to export your indices.\n\n- The Analytics API doesn't collect data when using `browse`.\n- Records are ranked by attributes and custom ranking.\n- There's no ranking for typo tolerance, number of matched words, proximity, or geo distance.\n\nBrowse requests automatically apply these settings:\n\n- `advancedSyntax`: `false`\n- `attributesToHighlight`: `[]`\n- `attributesToSnippet`: `[]`\n- `distinct`: `false`\n- `enablePersonalization`: `false`\n- `enableRules`: `false`\n- `facets`: `[]`\n- `getRankingInfo`: `false`\n- `ignorePlurals`: `false`\n- `optionalFilters`: `[]`\n- `typoTolerance`: `true` or `false` (`min` and `strict` evaluate to `true`)\n\nIf you send these parameters with your browse requests, they're ignored.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BrowseResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(BrowseParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName',
    describeRoute({
      tags: ['search'],
      operationId: 'saveObject',
      description:
        "Adds a record to an index or replaces it.\n\n- If the record doesn't have an object ID, a new record with an auto-generated object ID is added to your index.\n- If a record with the specified object ID exists, the existing record is replaced.\n- If a record with the specified object ID doesn't exist, a new record is added to your index.\n- If you add a record to an index that doesn't exist yet, a new index is created.\n\nTo update _some_ attributes of a record, use the [`partial` operation](https://www.algolia.com/doc/rest-api/search/partial-update-object).\nTo add, update, or replace multiple records, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      summary: 'Add a new record (with auto-generated object ID)',
      responses: {
        '201': {
          description: 'Created',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      createdAt: CreatedAtSchema,
                      taskID: TaskIDSchema,
                      objectID: Type.Optional(ObjectIDSchema),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          { examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteIndex',
      summary: 'Delete an index',
      description:
        "Deletes an index and all its settings.\n\n- Deleting an index doesn't delete its analytics data.\n- If you try to delete a non-existing index, the operation is ignored without warning.\n- If the index you want to delete has replica indices, the replicas become independent indices.\n- If the index you want to delete is a replica index, you must first unlink it from its primary index before you can delete it.\n  For more information, see [Delete replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/deleting-replicas).\n",
      externalDocs: {
        url: 'https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/delete-indices',
        description: 'Delete indices.',
      },
      responses: {
        '200': DeletedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'getObject',
      summary: 'Retrieve a record',
      description:
        'Retrieves one record by its object ID.\n\nTo retrieve more than one record, use the [`objects` operation](https://www.algolia.com/doc/rest-api/search/get-objects).\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({}, { description: 'The requested record.' })),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ attributesToRetrieve: Type.Optional(Type.Array(Type.String())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'addOrUpdateObject',
      summary: 'Add or replace a record',
      description:
        'If a record with the specified object ID exists, the existing record is replaced.\nOtherwise, a new record is added to the index.\n\nIf you want to use auto-generated object IDs, use the [`saveObject` operation](https://www.algolia.com/doc/rest-api/search/save-object).\nTo update _some_ attributes of an existing record, use the [`partial` operation](https://www.algolia.com/doc/rest-api/search/partial-update-object) instead.\nTo add, update, or replace multiple records, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n',
      responses: {
        '200': UpdatedAtWithObjectIdResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {},
          { examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteObject',
      summary: 'Delete a record',
      description:
        'Deletes a record by its object ID.\n\nTo delete more than one record, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\nTo delete records matching a query, use the [`deleteBy` operation](https://www.algolia.com/doc/rest-api/search/delete-by).\n',
      responses: {
        '200': DeletedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/deleteByQuery',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteBy',
      summary: 'Delete records matching a filter',
      description:
        "This operation doesn't accept empty filters.\n\nThis operation is resource-intensive.\nUse it only if you can't get the object IDs of the records you want to delete.\nIt's more efficient to get a list of object IDs with the [`browse` operation](https://www.algolia.com/doc/rest-api/search/browse),\nand then delete the records using the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      externalDocs: {
        url: 'https://support.algolia.com/hc/articles/16385098766353-Should-I-use-the-deleteBy-method-for-deleting-records-that-match-a-query',
        description: 'Should I use the deleteBy method for deleting records.',
      },
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeleteByParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/clear',
    describeRoute({
      tags: ['search'],
      operationId: 'clearObjects',
      summary: 'Delete all records from an index',
      description:
        'Deletes only the records from an index while keeping settings, synonyms, and rules.\nThis operation is resource-intensive and subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/:objectID/partial',
    describeRoute({
      tags: ['search'],
      operationId: 'partialUpdateObject',
      summary: 'Add or update attributes',
      description:
        "Adds new attributes to a record, or updates existing ones.\n\n- If a record with the specified object ID doesn't exist,\n  a new record is added to the index **if** `createIfNotExists` is true.\n- If the index doesn't exist yet, this method creates a new index.\n- Use first-level attributes only. Nested attributes aren't supported.\n  If you specify a nested attribute, this operation replaces its first-level ancestor.\n\nTo update attributes without replacing the full record, use these built-in operations.\nThese operations are useful when the initial data isn't available.\n\n- `Increment`: increment a numeric attribute.\n- `Decrement`: decrement a numeric attribute.\n- `Add`: append a number or string element to an array attribute.\n- `Remove`: remove all matching number or string elements from an array attribute made of numbers or strings.\n- `AddUnique`: add a number or string element to an array attribute made of numbers or strings only if it's not already present.\n- `IncrementFrom`: increment a numeric integer attribute only if the provided value matches the current value. Otherwise, the update is ignored.\n  Example: If you pass an `IncrementFrom` value of 2 for the `version` attribute but the current value is 1, the API ignores the update.\n  If the object doesn't exist, the API only creates it if you pass an `IncrementFrom` value of 0.\n- `IncrementSet`: increment a numeric integer attribute only if the provided value is greater than the current value. Otherwise, the update is ignored.\n  Example: If you pass an `IncrementSet` value of 2 for the `version` attribute and the current value is 1, the API updates the object.\n  If the object doesn't exist yet, the API only creates it if you pass an `IncrementSet` value greater than 0.\n\nSpecify an operation by providing an object with the attribute to update as the key and its value as an object with these properties:\n\n- `_operation`: the operation to apply on the attribute.\n- `value`: the right-hand side argument to the operation, for example, increment or decrement step, or a value to add or remove.\n\nWhen updating multiple attributes or using multiple operations targeting the same record, use a single partial update for faster processing.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      responses: {
        '200': UpdatedAtWithObjectIdResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: ObjectIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({}, { description: 'Attributes to update.' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/batch',
    describeRoute({
      tags: ['search'],
      operationId: 'batch',
      summary: 'Batch indexing operations on one index',
      description:
        "Adds, updates, or deletes records in one index with a single API request.\n\nBatching index updates reduces latency and increases data integrity.\n\n- Actions are applied in the order they're specified.\n- Actions are equivalent to the individual API requests of the same name.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BatchResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(BatchWriteParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/batch',
    describeRoute({
      tags: ['search'],
      operationId: 'multipleBatch',
      description:
        'Adds, updates, or deletes records in multiple indices with a single API request.\n\n- Actions are applied in the order they are specified.\n- Actions are equivalent to the individual API requests of the same name.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n',
      summary: 'Batch indexing operations on multiple indices',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      taskID: Type.Record(Type.String(), TaskIDSchema, {
                        description: 'Task IDs. One for each index.',
                      }),
                      objectIDs: ObjectIDsSchema,
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/*/objects',
    describeRoute({
      tags: ['search'],
      operationId: 'getObjects',
      summary: 'Retrieve records',
      description:
        'Retrieves one or more records, potentially from different indices.\n\nRecords are returned in the same order as the requests.\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      message: Type.Optional(
                        Type.String({
                          description: 'An optional status message.',
                          examples: ['Index INDEX_NAME does not exist.'],
                        }),
                      ),
                      results: Type.Array(
                        Type.Union([
                          Type.Object(
                            {},
                            {
                              description:
                                "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
                            },
                          ),
                          Type.Null(),
                        ]),
                        { description: 'Retrieved records.' },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
                {
                  additionalProperties: false,
                  description: 'Request body for retrieving records.',
                },
              ),
            ),
          },
          { additionalProperties: false, description: 'Request parameters.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/settings',
    describeRoute({
      tags: ['search'],
      operationId: 'getSettings',
      description: 'Retrieves an object with non-null index settings.',
      summary: 'Retrieve index settings',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SettingsResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/settings',
    describeRoute({
      tags: ['search'],
      operationId: 'setSettings',
      description:
        "Update the specified index settings.\n\nIndex settings that you don't specify are left unchanged.\nSpecify `null` to reset a setting to its default value.\n\nFor best performance, update the index settings before you add new records to your index.\n",
      summary: 'Update index settings',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(IndexSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/synonyms/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'getSynonym',
      summary: 'Retrieve a synonym',
      description:
        'Retrieves a synonym by its ID.\nTo find the object IDs for your synonyms,\nuse the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-synonyms).\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SynonymHitSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Type.String({ examples: ['synonymID'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/synonyms/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'saveSynonym',
      summary: 'Create or replace a synonym',
      description:
        "If a synonym with the specified object ID doesn't exist, Algolia adds a new one.\nOtherwise, the existing synonym is replaced.\nTo add multiple synonyms in a single API request, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/save-synonyms).\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Type.String({ examples: ['synonymID'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SynonymHitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/synonyms/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteSynonym',
      summary: 'Delete a synonym',
      description:
        'Deletes a synonym by its ID.\nTo find the object IDs of your synonyms, use the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-synonyms).\n',
      responses: {
        '200': DeletedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: Type.String({ examples: ['synonymID'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/batch',
    describeRoute({
      tags: ['search'],
      operationId: 'saveSynonyms',
      summary: 'Create or replace synonyms',
      description:
        "If a synonym with the `objectID` doesn't exist, Algolia adds a new one.\nOtherwise, existing synonyms are replaced.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(SynonymHitsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/clear',
    describeRoute({
      tags: ['search'],
      operationId: 'clearSynonyms',
      summary: 'Delete all synonyms',
      description: 'Deletes all synonyms from the index.',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/synonyms/search',
    describeRoute({
      tags: ['search'],
      operationId: 'searchSynonyms',
      summary: 'Search for synonyms',
      description: 'Searches for synonyms in your index.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchSynonymsResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/keys',
    describeRoute({
      tags: ['search'],
      operationId: 'listApiKeys',
      summary: 'List API keys',
      description:
        'Lists all API keys associated with your Algolia application, including their permissions and restrictions.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { keys: Type.Array(GetApiKeyResponseSchema, { description: 'API keys.' }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/keys',
    describeRoute({
      tags: ['search'],
      operationId: 'addApiKey',
      summary: 'Create an API key',
      description: 'Creates a new API key with specific permissions and restrictions.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddApiKeyResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/keys/:key',
    describeRoute({
      tags: ['search'],
      operationId: 'getApiKey',
      summary: 'Retrieve API key permissions',
      description:
        "Gets the permissions and restrictions of an API key.\n\nWhen authenticating with the admin API key, you can request information for any of your application's keys.\nWhen authenticating with other API keys, you can only retrieve information for that key,\nwith the description replaced by `<redacted>`.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetApiKeyResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/keys/:key',
    describeRoute({
      tags: ['search'],
      operationId: 'updateApiKey',
      summary: 'Update an API key',
      description:
        'Replaces the permissions of an existing API key.\n\nAny unspecified attribute resets that attribute to its default value.\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { key: KeyStringSchema, updatedAt: UpdatedAtSchema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    ),
    validator('json', toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/keys/:key',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteApiKey',
      summary: 'Delete an API key',
      description: 'Deletes the API key.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ deletedAt: DeletedAtSchema }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/keys/:key/restore',
    describeRoute({
      tags: ['search'],
      operationId: 'restoreApiKey',
      summary: 'Restore an API key',
      description:
        "Restores a deleted API key.\n\nRestoring resets the `validity` attribute to `0`.\n\nAlgolia stores up to 1,000 API keys per application.\nIf you create more, the oldest API keys are deleted and can't be restored.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddApiKeyResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ key: Type.String({ examples: ['ALGOLIA_API_KEY'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/rules/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'getRule',
      summary: 'Retrieve a rule',
      description:
        'Retrieves a rule by its ID.\nTo find the object ID of rules, use the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-rules).\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RuleSchema)) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/indexes/:indexName/rules/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'saveRule',
      summary: 'Create or replace a rule',
      description:
        "If a rule with the specified object ID doesn't exist, it's created.\nOtherwise, the existing rule is replaced.\n\nTo create or update more than one rule, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/save-rules).\n",
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator('json', toStandardSchemaV1(RuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/indexes/:indexName/rules/:objectID',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteRule',
      summary: 'Delete a rule',
      description:
        'Deletes a rule by its ID.\nTo find the object ID for rules,\nuse the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-rules).\n',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }),
          objectID: RuleIDSchema,
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/batch',
    describeRoute({
      tags: ['search'],
      operationId: 'saveRules',
      summary: 'Create or update rules',
      description:
        "Create or update multiple rules.\n\nIf a rule with the specified object ID doesn't exist, Algolia creates a new one.\nOtherwise, existing rules are replaced.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Array(RuleSchema, { description: 'Rules to add or replace.' })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/clear',
    describeRoute({
      tags: ['search'],
      operationId: 'clearRules',
      summary: 'Delete all rules',
      description: 'Deletes all rules from the index.',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/rules/search',
    describeRoute({
      tags: ['search'],
      operationId: 'searchRules',
      summary: 'Search for rules',
      description: 'Searches for rules in your index.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      hits: Type.Array(RuleSchema, {
                        description: 'Rules that matched the search criteria.',
                      }),
                      nbHits: Type.Integer({
                        description: 'Number of rules that matched the search criteria.',
                      }),
                      page: Type.Integer({ description: 'Current page.' }),
                      nbPages: Type.Integer({ description: 'Number of pages.' }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/batch',
    describeRoute({
      tags: ['search'],
      operationId: 'batchDictionaryEntries',
      description:
        'Adds or deletes multiple entries from your plurals, segmentation, or stop word dictionaries.',
      summary: 'Add or delete dictionary entries',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dictionaryName: DictionaryTypeSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/dictionaries/:dictionaryName/search',
    describeRoute({
      tags: ['search'],
      operationId: 'searchDictionaryEntries',
      description: 'Searches for standard and custom dictionary entries.',
      summary: 'Search dictionary entries',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SearchDictionaryEntriesResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dictionaryName: DictionaryTypeSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/dictionaries/*/settings',
    describeRoute({
      tags: ['search'],
      operationId: 'getDictionarySettings',
      summary: 'Retrieve dictionary settings',
      description: 'Retrieves the languages for which standard dictionary entries are turned off.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { disableStandardEntries: StandardEntriesSchema },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/dictionaries/*/settings',
    describeRoute({
      tags: ['search'],
      operationId: 'setDictionarySettings',
      description: 'Turns standard stop word dictionary entries on or off for a given language.',
      summary: 'Update dictionary settings',
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { disableStandardEntries: StandardEntriesSchema },
          {
            additionalProperties: false,
            description:
              'Turn on or off the built-in Algolia stop words for a specific language.\n',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/dictionaries/*/languages',
    describeRoute({
      tags: ['search'],
      operationId: 'getDictionaryLanguages',
      description:
        'Lists supported languages with their supported dictionary types and number of custom entries.\n',
      summary: 'List available languages',
      externalDocs: {
        url: 'https://www.algolia.com/doc/guides/managing-results/optimize-search-results/handling-natural-languages-nlp/in-depth/supported-languages',
        description: 'Supported languages.',
      },
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), LanguagesSchema))),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping',
    describeRoute({
      tags: ['search'],
      operationId: 'listUserIds',
      deprecated: true,
      summary: 'List user IDs',
      description:
        "Lists the userIDs assigned to a multi-cluster application.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { userIDs: Type.Array(UserIdSchema, { description: 'User IDs.' }) },
                    { description: 'User ID data.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping',
    describeRoute({
      tags: ['search'],
      operationId: 'assignUserId',
      deprecated: true,
      summary: 'Assign or move a user ID',
      description:
        'Assigns or moves a user ID to a cluster.\n\nThe time it takes to move a user is proportional to the amount of data linked to the user ID.\n',
      responses: {
        '200': CreatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-algolia-user-id': UserIDSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          { cluster: ClusterNameSchema },
          { additionalProperties: false, description: 'Assign userID parameters.' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/batch',
    describeRoute({
      tags: ['search'],
      operationId: 'batchAssignUserIds',
      deprecated: true,
      summary: 'Assign multiple userIDs',
      description:
        "Assigns multiple user IDs to a cluster.\n\n**You can't move users with this operation**.\n",
      responses: {
        '200': CreatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'x-algolia-user-id': UserIDSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/top',
    describeRoute({
      tags: ['search'],
      operationId: 'getTopUserIds',
      deprecated: true,
      summary: 'Get top user IDs',
      description:
        "Get the IDs of the 10 users with the highest number of records per cluster.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      topUsers: Type.Array(Type.Record(Type.String(), Type.Array(UserIdSchema)), {
                        description:
                          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
                      }),
                    },
                    { description: 'User IDs and clusters.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/:userID',
    describeRoute({
      tags: ['search'],
      operationId: 'getUserId',
      deprecated: true,
      summary: 'Retrieve user ID',
      description:
        "Returns the user ID data stored in the mapping.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserIdSchema)) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userID: UserIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/clusters/mapping/:userID',
    describeRoute({
      tags: ['search'],
      operationId: 'removeUserId',
      deprecated: true,
      summary: 'Delete user ID',
      description: 'Deletes a user ID and its associated data from the clusters.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ deletedAt: DeletedAtSchema }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userID: UserIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters',
    describeRoute({
      tags: ['search'],
      operationId: 'listClusters',
      deprecated: true,
      summary: 'List clusters',
      description: 'Lists the available clusters in a multi-cluster setup.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      topUsers: Type.Array(ClusterNameSchema, {
                        description:
                          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
                      }),
                    },
                    { description: 'Clusters.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/clusters/mapping/search',
    describeRoute({
      tags: ['search'],
      operationId: 'searchUserIds',
      deprecated: true,
      summary: 'Search for user IDs',
      description:
        "Since it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n\nTo ensure rapid updates, the user IDs index isn't built at the same time as the mapping. Instead, it's built every 12 hours, at the same time as the update of user ID usage. For example, if you add or move a user ID, the search will show an old value until the next time the mapping is rebuilt (every 12 hours).\n",
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      hits: Type.Array(
                        Type.Object({
                          userID: UserIDSchema,
                          clusterName: ClusterNameSchema,
                          nbRecords: NbRecordsSchema,
                          dataSize: DataSizeSchema,
                          objectID: Type.String({
                            description: 'userID of the requested user. Same as userID.',
                          }),
                          _highlightResult: Type.Object({
                            userID: HighlightResultSchema,
                            clusterName: HighlightResultSchema,
                          }),
                        }),
                        { description: 'User objects that match the query.' },
                      ),
                      nbHits: NbHitsSchema,
                      page: PageSchema,
                      hitsPerPage: ParametersHitsPerPageSchema,
                      updatedAt: UpdatedAtSchema,
                    },
                    { description: 'userIDs data.' },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/clusters/mapping/pending',
    describeRoute({
      tags: ['search'],
      operationId: 'hasPendingMappings',
      deprecated: true,
      summary: 'Get migration and user mapping status',
      description:
        'To determine when the time-consuming process of creating a large batch of users or migrating users from one cluster to another is complete, this operation retrieves the status of the process.\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      pending: Type.Boolean({
                        description:
                          'Whether there are clusters undergoing migration, creation, or deletion.',
                      }),
                      clusters: Type.Optional(
                        Type.Record(Type.String(), Type.Array(Type.String()), {
                          description:
                            'Cluster pending mapping state: migrating, creating, deleting.\n',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/security/sources',
    describeRoute({
      tags: ['search'],
      operationId: 'getSources',
      summary: 'List allowed sources',
      description: 'Retrieves all allowed IP addresses with access to your application.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SourcesSchema)) } },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/1/security/sources',
    describeRoute({
      tags: ['search'],
      operationId: 'replaceSources',
      summary: 'Replace allowed sources',
      description: 'Replaces the list of allowed sources.',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ updatedAt: UpdatedAtSchema }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SourcesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/security/sources/append',
    describeRoute({
      tags: ['search'],
      operationId: 'appendSource',
      description: 'Adds a source to the list of allowed sources.',
      summary: 'Add a source',
      responses: {
        '200': CreatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/1/security/sources/:source',
    describeRoute({
      tags: ['search'],
      operationId: 'deleteSource',
      description: 'Deletes a source from the list of allowed sources.',
      summary: 'Delete a source',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ deletedAt: DeletedAtSchema }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ source: Type.String({ examples: ['10.0.0.1/32'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/logs',
    describeRoute({
      tags: ['search'],
      operationId: 'getLogs',
      description:
        "The request must be authenticated by an API key with the [`logs` ACL](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n\n- Logs are held for the last seven days.\n- Up to 1,000 API requests per server are logged.\n- This request counts towards your [operations quota](https://support.algolia.com/hc/articles/17245378392977-How-does-Algolia-count-records-and-operations) but doesn't appear in the logs itself.\n",
      summary: 'Retrieve log entries',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      logs: Type.Array(
                        Type.Object({
                          cid: Type.Optional(
                            Type.String({
                              description:
                                "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
                              examples: ['MyAppl-1tMcE-a7BqLm2Pd0Z'],
                            }),
                          ),
                          timestamp: Type.String({
                            description: 'Date and time of the API request, in RFC 3339 format.',
                            examples: ['2023-03-08T12:34:56Z'],
                          }),
                          method: Type.String({
                            description: 'HTTP method of the request.',
                            examples: ['GET'],
                          }),
                          answer_code: Type.String({
                            description: 'HTTP status code of the response.',
                            examples: ['200'],
                          }),
                          query_body: Type.String({
                            maxLength: 1000,
                            description: 'Request body.',
                            examples: [
                              '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
                            ],
                          }),
                          answer: Type.String({
                            maxLength: 1000,
                            description: 'Response body.',
                            examples: [
                              '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
                            ],
                          }),
                          url: Type.String({
                            description: 'URL of the API endpoint.',
                            examples: ['/1/indexes'],
                          }),
                          ip: Type.String({
                            format: 'ipv4',
                            description: 'IP address of the client that performed the request.',
                            examples: ['93.184.216.34'],
                          }),
                          query_headers: Type.String({
                            description: 'Request headers (API keys are obfuscated).',
                            examples: [
                              'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
                            ],
                          }),
                          sha1: Type.String({
                            description: 'SHA1 signature of the log entry.',
                            examples: ['26c53bd7e38ca71f4741b71994cd94a600b7ac68'],
                          }),
                          nb_api_calls: Type.Optional(
                            Type.String({
                              description: 'Number of API requests.',
                              examples: ['1'],
                            }),
                          ),
                          processing_time_ms: Type.String({
                            description:
                              "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
                            examples: ['2'],
                          }),
                          index: Type.Optional(
                            Type.String({
                              description: 'Index targeted by the query.',
                              examples: ['products'],
                            }),
                          ),
                          query_params: Type.Optional(
                            Type.String({
                              description: 'Query parameters sent with the request.',
                              examples: ['query=georgia&attributesToRetrieve=name,city,country'],
                            }),
                          ),
                          query_nb_hits: Type.Optional(
                            Type.String({
                              description:
                                'Number of search results (hits) returned for the query.',
                              examples: ['1'],
                            }),
                          ),
                          inner_queries: Type.Optional(
                            Type.Array(
                              Type.Object({
                                index_name: Type.Optional(
                                  Type.String({
                                    description: 'Index targeted by the query.',
                                    examples: ['products'],
                                  }),
                                ),
                                user_token: Type.Optional(
                                  Type.String({
                                    description: 'A user identifier.',
                                    examples: ['93.189.166.128'],
                                  }),
                                ),
                                query_id: Type.Optional(
                                  Type.String({
                                    description: 'Unique query identifier.',
                                    examples: ['96f59a3145dd9bd8963dc223950507c8'],
                                  }),
                                ),
                              }),
                              { description: 'Queries performed for the given request.' },
                            ),
                          ),
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/task/:taskID',
    describeRoute({
      tags: ['search'],
      operationId: 'getAppTask',
      description: 'Checks the status of a given application task.\n',
      summary: 'Check application task status',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTaskResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes/:indexName/task/:taskID',
    describeRoute({
      tags: ['search'],
      operationId: 'getTask',
      description:
        "Checks the status of a given task.\n\nIndexing tasks are asynchronous.\nWhen you add, update, or delete records or indices,\na task is created on a queue and completed depending on the load on the server.\n\nThe indexing tasks' responses include a task ID that you can use to check the status.\n",
      summary: 'Check task status',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetTaskResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1/indexes/:indexName/operation',
    describeRoute({
      tags: ['search'],
      operationId: 'operationIndex',
      summary: 'Copy or move an index',
      description:
        "Copies or moves (renames) an index within the same Algolia application.\n\nNotes:\n- Existing destination indices are overwritten, except for their analytics data.\n- If the destination index doesn't exist yet, it's created.\n- This operation is resource-intensive.\n\n**Copy**\n\n- If the source index doesn't exist, copying creates a new index with 0 records and default settings.\n- You can't copy the `enableReRanking`, `mode`, and `replicas` settings.\n- You can't copy to a destination index that already has replicas.\n- Be aware of the [size limits](https://www.algolia.com/doc/guides/scaling/algolia-service-limits/#application-record-and-index-limits).\n- For more information, see [Copy indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/copy-indices).\n\n**Move**\n\n- If the source index doesn't exist, moving is ignored without returning an error.\n- When moving an index, the analytics data keeps its original name, and a new set of analytics data is started for the new name.\n  To access the original analytics in the dashboard, create an index with the original name.\n- If the destination index has replicas, moving will overwrite the existing index and copy the data to the replica indices.\n- For more information, see [Move indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/move-indices).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      responses: {
        '200': UpdatedAtResponse,
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ indexName: Type.String({ examples: ['ALGOLIA_INDEX_NAME'] }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/1/indexes',
    describeRoute({
      tags: ['search'],
      operationId: 'listIndices',
      summary: 'List indices',
      description:
        'Lists all indices in the current Algolia application.\n\nThe request follows any index restrictions of the API key you use to make the request.\n',
      responses: {
        '200': {
          description: 'OK',
          headers: { 'Correlation-ID': { $ref: '#/components/headers/Correlation-ID' } },
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListIndicesResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
