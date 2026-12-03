import { t, type UnwrapSchema } from 'elysia'
import {
  SearchQuerySchema,
  SynonymTypeSchema,
  ActionSchema,
  AnchoringSchema,
  ClusterNameSchema,
  CreatedAtSchema,
  DataSizeSchema,
  DeletedAtSchema,
  DictionaryActionSchema,
  DictionaryEntrySchema,
  FacetQuerySchema,
  GetApiKeyResponseSchema,
  HighlightResultSchema,
  HitsPerPageSchema,
  IdSchema,
  IndexNameSchema,
  KeyStringSchema,
  LanguagesSchema,
  MaxFacetHitsSchema,
  NbHitsSchema,
  NbRecordsSchema,
  ObjectIDSchema,
  ObjectIDsSchema,
  OperationTypeSchema,
  PageSchema,
  ParametersHitsPerPageSchema,
  ParametersPageSchema,
  ParametersQuerySchema,
  ParamsAsStringSchema,
  QuerySchema,
  RuleSchema,
  ScopeTypeSchema,
  SearchResultSchema,
  SearchStrategySchema,
  StandardEntriesSchema,
  SupportedLanguageSchema,
  TaskIDSchema,
  UpdatedAtSchema,
  UserIDSchema,
  UserIdSchema,
} from '../../components/schemas'

export const _1Model = {
  searchSingleIndexParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  searchBody: t.Object(
    { requests: t.Array(SearchQuerySchema), strategy: t.Optional(SearchStrategySchema) },
    { additionalProperties: false, title: 'searchMethodParams' },
  ),
  searchResponse200: t.Object(
    { results: t.Array(SearchResultSchema) },
    { additionalProperties: false, title: 'searchResponses' },
  ),
  searchForFacetValuesParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    facetName: t.String(),
  }),
  searchForFacetValuesBody: t.Object(
    {
      params: t.Optional(ParamsAsStringSchema),
      facetQuery: t.Optional(FacetQuerySchema),
      maxFacetHits: t.Optional(MaxFacetHitsSchema),
    },
    { additionalProperties: false, title: 'searchForFacetValuesRequest' },
  ),
  browseParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  saveObjectParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  saveObjectBody: t.Object(
    {},
    { example: { objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' } },
  ),
  saveObjectResponse201: t.Object(
    { createdAt: CreatedAtSchema, taskID: TaskIDSchema, objectID: t.Optional(ObjectIDSchema) },
    { additionalProperties: false, title: 'saveObjectResponse' },
  ),
  deleteIndexParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  deleteIndexResponse200: t.Object(
    { taskID: TaskIDSchema, deletedAt: DeletedAtSchema },
    {
      additionalProperties: false,
      title: 'deletedAtResponse',
      description: 'Response, taskID, and deletion timestamp.',
    },
  ),
  getObjectParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'test-record-123', description: 'Unique record identifier.' }),
  }),
  getObjectQuery: t.Object({ attributesToRetrieve: t.Optional(t.Array(t.String())) }),
  getObjectResponse200: t.Object({}, { description: 'The requested record.' }),
  addOrUpdateObjectParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'test-record-123', description: 'Unique record identifier.' }),
  }),
  addOrUpdateObjectBody: t.Object(
    {},
    { example: { objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' } },
  ),
  addOrUpdateObjectResponse200: t.Object(
    {
      taskID: t.Optional(TaskIDSchema),
      updatedAt: t.Optional(UpdatedAtSchema),
      objectID: t.Optional(ObjectIDSchema),
    },
    {
      additionalProperties: false,
      title: 'updatedAtWithObjectIdResponse',
      description: 'Response, taskID, unique object identifier, and an update timestamp.',
    },
  ),
  deleteObjectParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'test-record-123', description: 'Unique record identifier.' }),
  }),
  deleteObjectResponse200: t.Object(
    { taskID: TaskIDSchema, deletedAt: DeletedAtSchema },
    {
      additionalProperties: false,
      title: 'deletedAtResponse',
      description: 'Response, taskID, and deletion timestamp.',
    },
  ),
  deleteByParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  clearObjectsParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  partialUpdateObjectParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'test-record-123', description: 'Unique record identifier.' }),
  }),
  partialUpdateObjectQuery: t.Object({
    createIfNotExists: t.Optional(t.Boolean({ default: true })),
  }),
  partialUpdateObjectBody: t.Object({}, { description: 'Attributes to update.' }),
  partialUpdateObjectResponse200: t.Object(
    {
      taskID: t.Optional(TaskIDSchema),
      updatedAt: t.Optional(UpdatedAtSchema),
      objectID: t.Optional(ObjectIDSchema),
    },
    {
      additionalProperties: false,
      title: 'updatedAtWithObjectIdResponse',
      description: 'Response, taskID, unique object identifier, and an update timestamp.',
    },
  ),
  batchParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  multipleBatchBody: t.Object(
    {
      requests: t.Array(
        t.Object(
          {
            action: ActionSchema,
            body: t.Optional(
              t.Object(
                {},
                { description: 'Operation arguments (varies with specified `action`).' },
              ),
            ),
            indexName: IndexNameSchema,
          },
          { additionalProperties: false, title: 'multipleBatchRequest' },
        ),
      ),
    },
    { additionalProperties: false, title: 'batchParams', description: 'Batch parameters.' },
  ),
  multipleBatchResponse200: t.Object(
    {
      taskID: t.Record(t.String(), TaskIDSchema, { description: 'Task IDs. One for each index.' }),
      objectIDs: ObjectIDsSchema,
    },
    { additionalProperties: false, title: 'multipleBatchResponse' },
  ),
  getObjectsBody: t.Object(
    {
      requests: t.Array(
        t.Object(
          {
            attributesToRetrieve: t.Optional(
              t.Array(t.String(), {
                example: ['author', 'title', 'content'],
                description:
                  'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
              }),
            ),
            objectID: t.String({
              example: 'product-1',
              description: 'Object ID for the record to retrieve.',
            }),
            indexName: t.String({
              example: 'books',
              description: 'Index from which to retrieve the records.',
            }),
          },
          {
            additionalProperties: false,
            title: 'getObjectsRequest',
            description: 'Request body for retrieving records.',
          },
        ),
      ),
    },
    { additionalProperties: false, title: 'getObjectsParams', description: 'Request parameters.' },
  ),
  getObjectsResponse200: t.Object(
    {
      message: t.Optional(
        t.String({
          example: 'Index INDEX_NAME does not exist.',
          description: 'An optional status message.',
        }),
      ),
      results: t.Array(
        t.Union([
          t.Object(
            {},
            {
              description:
                "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
            },
          ),
          t.Null(),
        ]),
        { description: 'Retrieved records.' },
      ),
    },
    { additionalProperties: false, title: 'getObjectsResponse' },
  ),
  getSettingsParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  getSettingsQuery: t.Object({
    getVersion: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  setSettingsParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  setSettingsQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  getSynonymParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'synonymID' }),
  }),
  saveSynonymParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'synonymID' }),
  }),
  saveSynonymQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  saveSynonymResponse200: t.Object(
    { taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema },
    { additionalProperties: false, title: 'saveSynonymResponse' },
  ),
  deleteSynonymParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ example: 'synonymID' }),
  }),
  deleteSynonymQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  deleteSynonymResponse200: t.Object(
    { taskID: TaskIDSchema, deletedAt: DeletedAtSchema },
    {
      additionalProperties: false,
      title: 'deletedAtResponse',
      description: 'Response, taskID, and deletion timestamp.',
    },
  ),
  saveSynonymsParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  saveSynonymsQuery: t.Object({
    forwardToReplicas: t.Optional(t.Boolean()),
    replaceExistingSynonyms: t.Optional(t.Boolean()),
  }),
  clearSynonymsParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  clearSynonymsQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  searchSynonymsParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  searchSynonymsBody: t.Object(
    {
      query: t.Optional(QuerySchema),
      type: t.Optional(SynonymTypeSchema),
      page: t.Optional(PageSchema),
      hitsPerPage: t.Optional(HitsPerPageSchema),
    },
    { additionalProperties: false, title: 'searchSynonymsParams' },
  ),
  listApiKeysResponse200: t.Object(
    { keys: t.Array(GetApiKeyResponseSchema, { description: 'API keys.' }) },
    { additionalProperties: false, title: 'listApiKeysResponse' },
  ),
  getApiKeyParams: t.Object({ key: t.String({ example: 'ALGOLIA_API_KEY' }) }),
  updateApiKeyParams: t.Object({ key: t.String({ example: 'ALGOLIA_API_KEY' }) }),
  updateApiKeyResponse200: t.Object(
    { key: KeyStringSchema, updatedAt: UpdatedAtSchema },
    { additionalProperties: false, title: 'updateApiKeyResponse' },
  ),
  deleteApiKeyParams: t.Object({ key: t.String({ example: 'ALGOLIA_API_KEY' }) }),
  deleteApiKeyResponse200: t.Object(
    { deletedAt: DeletedAtSchema },
    { additionalProperties: false, title: 'deleteApiKeyResponse' },
  ),
  restoreApiKeyParams: t.Object({ key: t.String({ example: 'ALGOLIA_API_KEY' }) }),
  getRuleParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ title: 'objectID', description: 'Unique identifier of a rule object.' }),
  }),
  saveRuleParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ title: 'objectID', description: 'Unique identifier of a rule object.' }),
  }),
  saveRuleQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  deleteRuleParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    objectID: t.String({ title: 'objectID', description: 'Unique identifier of a rule object.' }),
  }),
  deleteRuleQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  saveRulesParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  saveRulesQuery: t.Object({
    forwardToReplicas: t.Optional(t.Boolean()),
    clearExistingRules: t.Optional(t.Boolean()),
  }),
  saveRulesBody: t.Array(RuleSchema, { description: 'Rules to add or replace.' }),
  clearRulesParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  clearRulesQuery: t.Object({ forwardToReplicas: t.Optional(t.Boolean()) }),
  searchRulesParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  searchRulesBody: t.Object(
    {
      query: t.Optional(ParametersQuerySchema),
      anchoring: t.Optional(AnchoringSchema),
      context: t.Optional(
        t.String({
          example: 'mobile',
          description: 'Only return rules that match the context (exact match).',
        }),
      ),
      page: t.Optional(ParametersPageSchema),
      hitsPerPage: t.Optional(ParametersHitsPerPageSchema),
      enabled: t.Optional(
        t.Union(
          [
            t.Boolean({
              description:
                'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
            }),
            t.Null(),
          ],
          { default: null },
        ),
      ),
    },
    {
      additionalProperties: false,
      title: 'searchRulesParams',
      description: 'Rules search parameters.',
    },
  ),
  searchRulesResponse200: t.Object(
    {
      hits: t.Array(RuleSchema, { description: 'Rules that matched the search criteria.' }),
      nbHits: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of rules that matched the search criteria.',
      }),
      page: t.Integer({ maximum: 9007199254740991, description: 'Current page.' }),
      nbPages: t.Integer({ maximum: 9007199254740991, description: 'Number of pages.' }),
    },
    { additionalProperties: false, title: 'searchRulesResponse' },
  ),
  batchDictionaryEntriesParams: t.Object({
    dictionaryName: t.UnionEnum(['plurals', 'stopwords', 'compounds'], { default: undefined }),
  }),
  batchDictionaryEntriesBody: t.Object(
    {
      clearExistingDictionaryEntries: t.Optional(
        t.Boolean({
          description:
            'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
          default: false,
        }),
      ),
      requests: t.Array(
        t.Object(
          { action: DictionaryActionSchema, body: DictionaryEntrySchema },
          { additionalProperties: false, title: 'batchDictionaryEntriesRequest' },
        ),
        { description: 'List of additions and deletions to your dictionaries.' },
      ),
    },
    {
      additionalProperties: false,
      title: 'batchDictionaryEntriesParams',
      description: 'Request body for updating dictionary entries.',
    },
  ),
  searchDictionaryEntriesParams: t.Object({
    dictionaryName: t.UnionEnum(['plurals', 'stopwords', 'compounds'], { default: undefined }),
  }),
  searchDictionaryEntriesBody: t.Object(
    {
      query: QuerySchema,
      page: t.Optional(PageSchema),
      hitsPerPage: t.Optional(HitsPerPageSchema),
      language: t.Optional(SupportedLanguageSchema),
    },
    {
      additionalProperties: false,
      title: 'searchDictionaryEntriesParams',
      description: 'Search parameter.',
    },
  ),
  getDictionarySettingsResponse200: t.Object(
    { disableStandardEntries: StandardEntriesSchema },
    { additionalProperties: false, title: 'getDictionarySettingsResponse' },
  ),
  setDictionarySettingsBody: t.Object(
    { disableStandardEntries: StandardEntriesSchema },
    {
      additionalProperties: false,
      title: 'dictionarySettingsParams',
      description: 'Turn on or off the built-in Algolia stop words for a specific language.\n',
    },
  ),
  getDictionaryLanguagesResponse200: t.Record(t.String(), LanguagesSchema, {
    title: 'getDictionaryLanguagesResponse',
  }),
  listUserIdsQuery: t.Object({
    page: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], { default: null }),
    ),
    hitsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  listUserIdsResponse200: t.Object(
    { userIDs: t.Array(UserIdSchema, { description: 'User IDs.' }) },
    { title: 'listUserIdsResponse', description: 'User ID data.' },
  ),
  assignUserIdHeaders: t.Object({
    'x-algolia-user-id': t.String({
      pattern: '^[a-zA-Z0-9 \\-*.]+$',
      example: 'user1',
      description: 'Unique identifier of the user who makes the search request.',
    }),
  }),
  assignUserIdBody: t.Object(
    { cluster: ClusterNameSchema },
    {
      additionalProperties: false,
      title: 'assignUserIdParams',
      description: 'Assign userID parameters.',
    },
  ),
  assignUserIdResponse200: t.Object(
    { createdAt: CreatedAtSchema },
    {
      additionalProperties: false,
      title: 'createdAtResponse',
      description: 'Response and creation timestamp.',
    },
  ),
  batchAssignUserIdsHeaders: t.Object({
    'x-algolia-user-id': t.String({
      pattern: '^[a-zA-Z0-9 \\-*.]+$',
      example: 'user1',
      description: 'Unique identifier of the user who makes the search request.',
    }),
  }),
  batchAssignUserIdsBody: t.Object(
    {
      cluster: ClusterNameSchema,
      users: t.Array(t.String(), {
        example: ['einstein', 'bohr', 'feynman'],
        description: 'User IDs to assign.',
      }),
    },
    {
      additionalProperties: false,
      title: 'batchAssignUserIdsParams',
      description: 'Assign userID parameters.',
    },
  ),
  batchAssignUserIdsResponse200: t.Object(
    { createdAt: CreatedAtSchema },
    {
      additionalProperties: false,
      title: 'createdAtResponse',
      description: 'Response and creation timestamp.',
    },
  ),
  getTopUserIdsResponse200: t.Object(
    {
      topUsers: t.Array(t.Record(t.String(), t.Array(UserIdSchema)), {
        description:
          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
      }),
    },
    { title: 'getTopUserIdsResponse', description: 'User IDs and clusters.' },
  ),
  getUserIdParams: t.Object({
    userID: t.String({
      pattern: '^[a-zA-Z0-9 \\-*.]+$',
      example: 'user1',
      description: 'Unique identifier of the user who makes the search request.',
    }),
  }),
  removeUserIdParams: t.Object({
    userID: t.String({
      pattern: '^[a-zA-Z0-9 \\-*.]+$',
      example: 'user1',
      description: 'Unique identifier of the user who makes the search request.',
    }),
  }),
  removeUserIdResponse200: t.Object(
    { deletedAt: DeletedAtSchema },
    { additionalProperties: false, title: 'removeUserIdResponse' },
  ),
  listClustersResponse200: t.Object(
    {
      topUsers: t.Array(ClusterNameSchema, {
        description:
          'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
      }),
    },
    { title: 'listClustersResponse', description: 'Clusters.' },
  ),
  searchUserIdsBody: t.Object(
    {
      query: t.String(),
      clusterName: t.Optional(ClusterNameSchema),
      page: t.Optional(PageSchema),
      hitsPerPage: t.Optional(HitsPerPageSchema),
    },
    { additionalProperties: false, title: 'searchUserIdsParams', description: 'OK' },
  ),
  searchUserIdsResponse200: t.Object(
    {
      hits: t.Array(
        t.Object(
          {
            userID: UserIDSchema,
            clusterName: ClusterNameSchema,
            nbRecords: NbRecordsSchema,
            dataSize: DataSizeSchema,
            objectID: t.String({ description: 'userID of the requested user. Same as userID.' }),
            _highlightResult: t.Object(
              { userID: HighlightResultSchema, clusterName: HighlightResultSchema },
              { title: 'userHighlightResult' },
            ),
          },
          { title: 'userHit' },
        ),
        { description: 'User objects that match the query.' },
      ),
      nbHits: NbHitsSchema,
      page: PageSchema,
      hitsPerPage: ParametersHitsPerPageSchema,
      updatedAt: UpdatedAtSchema,
    },
    { title: 'searchUserIdsResponse', description: 'userIDs data.' },
  ),
  hasPendingMappingsQuery: t.Object({ getClusters: t.Optional(t.Boolean()) }),
  hasPendingMappingsResponse200: t.Object(
    {
      pending: t.Boolean({
        description: 'Whether there are clusters undergoing migration, creation, or deletion.',
      }),
      clusters: t.Optional(
        t.Record(t.String(), t.Array(t.String()), {
          description: 'Cluster pending mapping state: migrating, creating, deleting.\n',
        }),
      ),
    },
    { additionalProperties: false, title: 'hasPendingMappingsResponse' },
  ),
  replaceSourcesResponse200: t.Object(
    { updatedAt: UpdatedAtSchema },
    { additionalProperties: false, title: 'replaceSourceResponse' },
  ),
  appendSourceResponse200: t.Object(
    { createdAt: CreatedAtSchema },
    {
      additionalProperties: false,
      title: 'createdAtResponse',
      description: 'Response and creation timestamp.',
    },
  ),
  deleteSourceParams: t.Object({ source: t.String({ example: '10.0.0.1/32' }) }),
  deleteSourceResponse200: t.Object(
    { deletedAt: DeletedAtSchema },
    { additionalProperties: false, title: 'deleteSourceResponse' },
  ),
  getLogsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    length: t.Optional(t.Integer({ maximum: 1000, default: 10 })),
    indexName: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.UnionEnum(['all', 'query', 'build', 'error'], { default: 'all' })),
  }),
  getLogsResponse200: t.Object(
    {
      logs: t.Array(
        t.Object(
          {
            cid: t.Optional(
              t.String({
                example: 'MyAppl-1tMcE-a7BqLm2Pd0Z',
                description:
                  "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
              }),
            ),
            timestamp: t.String({
              example: '2023-03-08T12:34:56Z',
              description: 'Date and time of the API request, in RFC 3339 format.',
            }),
            method: t.String({ example: 'GET', description: 'HTTP method of the request.' }),
            answer_code: t.String({
              example: '200',
              description: 'HTTP status code of the response.',
            }),
            query_body: t.String({
              maxLength: 1000,
              example:
                '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
              description: 'Request body.',
            }),
            answer: t.String({
              maxLength: 1000,
              example:
                '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
              description: 'Response body.',
            }),
            url: t.String({
              format: 'uri-reference',
              example: '/1/indexes',
              description: 'URL of the API endpoint.',
            }),
            ip: t.String({
              format: 'ipv4',
              example: '93.184.216.34',
              description: 'IP address of the client that performed the request.',
            }),
            query_headers: t.String({
              example:
                'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
              description: 'Request headers (API keys are obfuscated).',
            }),
            sha1: t.String({
              example: '26c53bd7e38ca71f4741b71994cd94a600b7ac68',
              description: 'SHA1 signature of the log entry.',
            }),
            nb_api_calls: t.Optional(
              t.String({ example: '1', description: 'Number of API requests.' }),
            ),
            processing_time_ms: t.String({
              example: '2',
              description:
                "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
            }),
            index: t.Optional(
              t.String({ example: 'products', description: 'Index targeted by the query.' }),
            ),
            query_params: t.Optional(
              t.String({
                example: 'query=georgia&attributesToRetrieve=name,city,country',
                description: 'Query parameters sent with the request.',
              }),
            ),
            query_nb_hits: t.Optional(
              t.String({
                example: '1',
                description: 'Number of search results (hits) returned for the query.',
              }),
            ),
            inner_queries: t.Optional(
              t.Array(
                t.Object(
                  {
                    index_name: t.Optional(
                      t.String({
                        example: 'products',
                        description: 'Index targeted by the query.',
                      }),
                    ),
                    user_token: t.Optional(
                      t.String({ example: '93.189.166.128', description: 'A user identifier.' }),
                    ),
                    query_id: t.Optional(
                      t.String({
                        example: '96f59a3145dd9bd8963dc223950507c8',
                        description: 'Unique query identifier.',
                      }),
                    ),
                  },
                  { title: 'logQuery' },
                ),
                { description: 'Queries performed for the given request.' },
              ),
            ),
          },
          { title: 'log' },
        ),
      ),
    },
    { additionalProperties: false, title: 'getLogsResponse' },
  ),
  getAppTaskParams: t.Object({
    taskID: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1506303845001 }),
  }),
  getTaskParams: t.Object({
    indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }),
    taskID: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1506303845001 }),
  }),
  operationIndexParams: t.Object({ indexName: t.String({ example: 'ALGOLIA_INDEX_NAME' }) }),
  operationIndexBody: t.Object(
    {
      operation: OperationTypeSchema,
      destination: IndexNameSchema,
      scope: t.Optional(
        t.Array(ScopeTypeSchema, {
          description:
            '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
        }),
      ),
    },
    { additionalProperties: false, title: 'operationIndexParams' },
  ),
  listIndicesQuery: t.Object({
    page: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], { default: null }),
    ),
    hitsPerPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
} as const

export type _1Model = { [k in keyof typeof _1Model]: UnwrapSchema<(typeof _1Model)[k]> }
