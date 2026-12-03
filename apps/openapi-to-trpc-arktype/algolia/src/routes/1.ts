import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AclSchema,
  ActionSchema,
  AddApiKeyResponseSchema,
  AnchoringSchema,
  ApiKeySchema,
  AroundLatLngSchema,
  AroundRadiusSchema,
  BatchResponseSchema,
  BrowseParamsSchema,
  BrowseResponseSchema,
  ClusterNameSchema,
  ConditionSchema,
  ConsequenceSchema,
  CreatedAtSchema,
  DataSizeSchema,
  DeletedAtSchema,
  DictionaryActionSchema,
  DictionaryEntrySchema,
  DictionaryTypeSchema,
  FacetFiltersSchema,
  FacetQuerySchema,
  FiltersSchema,
  GetApiKeyResponseSchema,
  GetTaskResponseSchema,
  HighlightResultSchema,
  HitsPerPageSchema,
  IdSchema,
  IndexNameSchema,
  IndexSettingsSchema,
  InsideBoundingBoxSchema,
  InsidePolygonSchema,
  KeyStringSchema,
  LanguagesSchema,
  ListIndicesResponseSchema,
  LogTypeSchema,
  MaxFacetHitsSchema,
  NbHitsSchema,
  NbRecordsSchema,
  NumericFiltersSchema,
  ObjectIDSchema,
  ObjectIDsSchema,
  OperationTypeSchema,
  PageSchema,
  ParametersHitsPerPageSchema,
  ParametersPageSchema,
  ParametersQuerySchema,
  ParamsAsStringSchema,
  QuerySchema,
  RuleIDSchema,
  RuleSchema,
  ScopeTypeSchema,
  SearchDictionaryEntriesResponseSchema,
  SearchForFacetValuesResponseSchema,
  SearchParamsSchema,
  SearchQuerySchema,
  SearchResponseSchema,
  SearchResultSchema,
  SearchStrategySchema,
  SearchSynonymsResponseSchema,
  SettingsResponseSchema,
  SourceSchema,
  SourcesSchema,
  StandardEntriesSchema,
  SupportedLanguageSchema,
  SynonymHitSchema,
  SynonymHitsSchema,
  SynonymTypeSchema,
  TagFiltersSchema,
  TaskIDSchema,
  TimeRangeSchema,
  UpdatedAtResponseSchema,
  UpdatedAtSchema,
  UserIDSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const _1Router = t.router({
  post1IndexesIndexNameQuery: t.procedure
    .input(type({ indexName: 'string', body: SearchParamsSchema }))
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesQueries: t.procedure
    .input(
      type({
        requests: type(SearchQuerySchema).array(),
        'strategy?': SearchStrategySchema,
        '+': 'reject',
      }),
    )
    .output(type({ results: type(SearchResultSchema).array(), '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameFacetsFacetNameQuery: t.procedure
    .input(
      type({
        indexName: 'string',
        facetName: 'string',
        'params?': ParamsAsStringSchema,
        'facetQuery?': FacetQuerySchema,
        'maxFacetHits?': MaxFacetHitsSchema,
      }),
    )
    .output(SearchForFacetValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBrowse: t.procedure
    .input(type({ indexName: 'string', body: BrowseParamsSchema }))
    .output(BrowseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexName: t.procedure
    .input(type({ indexName: 'string', body: type({}) }))
    .output(
      type({
        createdAt: CreatedAtSchema,
        taskID: TaskIDSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexName: t.procedure
    .input(type({ indexName: 'string' }))
    .output(
      type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameObjectID: t.procedure
    .input(
      type({ indexName: 'string', objectID: ObjectIDSchema, 'attributesToRetrieve?': 'string[]' }),
    )
    .output(type({}).describe('The requested record.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameObjectID: t.procedure
    .input(type({ indexName: 'string', objectID: ObjectIDSchema, body: type({}) }))
    .output(
      type({
        'taskID?': TaskIDSchema,
        'updatedAt?': UpdatedAtSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }).describe('Response, taskID, unique object identifier, and an update timestamp.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameObjectID: t.procedure
    .input(type({ indexName: 'string', objectID: ObjectIDSchema }))
    .output(
      type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameDeleteByQuery: t.procedure
    .input(
      type({
        indexName: 'string',
        'facetFilters?': FacetFiltersSchema,
        'filters?': FiltersSchema,
        'numericFilters?': NumericFiltersSchema,
        'tagFilters?': TagFiltersSchema,
        'aroundLatLng?': AroundLatLngSchema,
        'aroundRadius?': AroundRadiusSchema,
        'insideBoundingBox?': InsideBoundingBoxSchema,
        'insidePolygon?': InsidePolygonSchema,
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameClear: t.procedure
    .input(type({ indexName: 'string' }))
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameObjectIDPartial: t.procedure
    .input(
      type({
        indexName: 'string',
        objectID: ObjectIDSchema,
        'createIfNotExists?': 'boolean',
        body: type({}).describe('Attributes to update.'),
      }),
    )
    .output(
      type({
        'taskID?': TaskIDSchema,
        'updatedAt?': UpdatedAtSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }).describe('Response, taskID, unique object identifier, and an update timestamp.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBatch: t.procedure
    .input(
      type({
        indexName: 'string',
        requests: type(
          type({
            action: ActionSchema,
            body: type({}).describe('Operation arguments (varies with specified `action`).'),
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .output(BatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesBatch: t.procedure
    .input(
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
    )
    .output(
      type({
        taskID: type({ '[string]': TaskIDSchema }).describe('Task IDs. One for each index.'),
        objectIDs: ObjectIDsSchema,
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesObjects: t.procedure
    .input(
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
    )
    .output(
      type({
        'message?': type('string').describe('An optional status message.'),
        results: type(
          type(type({}))
            .or('null')
            .describe(
              "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
            ),
        )
          .array()
          .describe('Retrieved records.'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSettings: t.procedure
    .input(type({ indexName: 'string', 'getVersion?': 'number.integer' }))
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSettings: t.procedure
    .input(
      type({ indexName: 'string', 'forwardToReplicas?': 'boolean', body: IndexSettingsSchema }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(type({ indexName: 'string', objectID: 'string' }))
    .output(SynonymHitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      type({
        indexName: 'string',
        objectID: 'string',
        'forwardToReplicas?': 'boolean',
        type: SynonymTypeSchema,
        'synonyms?': type('string[]').describe('Words or phrases considered equivalent.'),
        'input?': type('string').describe(
          'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
        ),
        'word?': type('string').describe(
          'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
        ),
        'corrections?': type('string[]').describe('Words to be matched in records.'),
        'placeholder?': type('string').describe(
          '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
        ),
        'replacements?': type('string[]').describe(
          'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
        ),
      }),
    )
    .output(type({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(type({ indexName: 'string', objectID: 'string', 'forwardToReplicas?': 'boolean' }))
    .output(
      type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsBatch: t.procedure
    .input(
      type({
        indexName: 'string',
        'forwardToReplicas?': 'boolean',
        'replaceExistingSynonyms?': 'boolean',
        body: SynonymHitsSchema,
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsClear: t.procedure
    .input(type({ indexName: 'string', 'forwardToReplicas?': 'boolean' }))
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsSearch: t.procedure
    .input(
      type({
        indexName: 'string',
        'query?': QuerySchema,
        'type?': SynonymTypeSchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
      }),
    )
    .output(SearchSynonymsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Keys: t.procedure
    .output(
      type({ keys: type(GetApiKeyResponseSchema).array().describe('API keys.'), '+': 'reject' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1Keys: t.procedure
    .input(ApiKeySchema)
    .output(AddApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1KeysKey: t.procedure
    .input(type({ key: 'string' }))
    .output(GetApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1KeysKey: t.procedure
    .input(
      type({
        key: 'string',
        acl: type(AclSchema)
          .array()
          .describe(
            "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
          ),
        'description?': type('string').describe(
          'Description of an API key to help you identify this API key.',
        ),
        'indexes?': type('string[]').describe(
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        ),
        'maxHitsPerQuery?': type('number.integer').describe(
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
        ),
        'maxQueriesPerIPPerHour?': type('number.integer').describe(
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
        ),
        'queryParameters?': type('string').describe(
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        ),
        'referers?': type('string[]').describe(
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        ),
        'validity?': type('number.integer').describe(
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        ),
      }),
    )
    .output(type({ key: KeyStringSchema, updatedAt: UpdatedAtSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1KeysKey: t.procedure
    .input(type({ key: 'string' }))
    .output(type({ deletedAt: DeletedAtSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1KeysKeyRestore: t.procedure
    .input(type({ key: 'string' }))
    .output(AddApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameRulesObjectID: t.procedure
    .input(type({ indexName: 'string', objectID: RuleIDSchema }))
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      type({
        indexName: 'string',
        objectID: RuleIDSchema,
        'forwardToReplicas?': 'boolean',
        'conditions?': type(type(ConditionSchema).array())
          .and(type('0 <= unknown[] <= 25'))
          .describe(
            "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
          ),
        consequence: ConsequenceSchema,
        'description?': type('string').describe(
          "Description of the rule's purpose to help you distinguish between different rules.",
        ),
        'enabled?': type('boolean').describe('Whether the rule is active.'),
        'validity?': type(TimeRangeSchema)
          .array()
          .describe('Time periods when the rule is active.'),
        'tags?': 'string[]',
        'scope?': 'string',
        'condition?': ConditionSchema.describe(
          'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
        ),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameRulesObjectID: t.procedure
    .input(type({ indexName: 'string', objectID: RuleIDSchema, 'forwardToReplicas?': 'boolean' }))
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesBatch: t.procedure
    .input(
      type({
        indexName: 'string',
        'forwardToReplicas?': 'boolean',
        'clearExistingRules?': 'boolean',
        body: type(RuleSchema).array().describe('Rules to add or replace.'),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesClear: t.procedure
    .input(type({ indexName: 'string', 'forwardToReplicas?': 'boolean' }))
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesSearch: t.procedure
    .input(
      type({
        indexName: 'string',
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
      }),
    )
    .output(
      type({
        hits: type(RuleSchema).array().describe('Rules that matched the search criteria.'),
        nbHits: type('number.integer').describe(
          'Number of rules that matched the search criteria.',
        ),
        page: type('number.integer').describe('Current page.'),
        nbPages: type('number.integer').describe('Number of pages.'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameBatch: t.procedure
    .input(
      type({
        dictionaryName: DictionaryTypeSchema,
        'clearExistingDictionaryEntries?': type('boolean').describe(
          'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
        ),
        requests: type(
          type({ action: DictionaryActionSchema, body: DictionaryEntrySchema, '+': 'reject' }),
        )
          .array()
          .describe('List of additions and deletions to your dictionaries.'),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameSearch: t.procedure
    .input(
      type({
        dictionaryName: DictionaryTypeSchema,
        query: QuerySchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        'language?': SupportedLanguageSchema,
      }),
    )
    .output(SearchDictionaryEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesSettings: t.procedure
    .output(type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1DictionariesSettings: t.procedure
    .input(
      type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' }).describe(
        'Turn on or off the built-in Algolia stop words for a specific language.\n',
      ),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesLanguages: t.procedure.output(type({ '[string]': LanguagesSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get1ClustersMapping: t.procedure
    .input(type({ 'page?': 'number.integer >= 0 | null', 'hitsPerPage?': 'number.integer' }))
    .output(
      type({ userIDs: type(UserIdSchema).array().describe('User IDs.') }).describe('User ID data.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMapping: t.procedure
    .input(
      type({ cluster: ClusterNameSchema, '+': 'reject' }).describe('Assign userID parameters.'),
    )
    .output(
      type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingBatch: t.procedure
    .input(
      type({
        cluster: ClusterNameSchema,
        users: type('string[]').describe('User IDs to assign.'),
        '+': 'reject',
      }).describe('Assign userID parameters.'),
    )
    .output(
      type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingTop: t.procedure
    .output(
      type({
        topUsers: type(type({ '[string]': type(UserIdSchema).array() }))
          .array()
          .describe(
            'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
          ),
      }).describe('User IDs and clusters.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingUserID: t.procedure
    .input(type({ userID: UserIDSchema }))
    .output(UserIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1ClustersMappingUserID: t.procedure
    .input(type({ userID: UserIDSchema }))
    .output(type({ deletedAt: DeletedAtSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Clusters: t.procedure
    .output(
      type({
        topUsers: type(ClusterNameSchema)
          .array()
          .describe(
            'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
          ),
      }).describe('Clusters.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingSearch: t.procedure
    .input(
      type({
        query: 'string',
        'clusterName?': ClusterNameSchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        '+': 'reject',
      }).describe('OK'),
    )
    .output(
      type({
        hits: type(
          type({
            userID: UserIDSchema,
            clusterName: ClusterNameSchema,
            nbRecords: NbRecordsSchema,
            dataSize: DataSizeSchema,
            objectID: type('string').describe('userID of the requested user. Same as userID.'),
            _highlightResult: type({
              userID: HighlightResultSchema,
              clusterName: HighlightResultSchema,
            }),
          }),
        )
          .array()
          .describe('User objects that match the query.'),
        nbHits: NbHitsSchema,
        page: PageSchema,
        hitsPerPage: ParametersHitsPerPageSchema,
        updatedAt: UpdatedAtSchema,
      }).describe('userIDs data.'),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingPending: t.procedure
    .input(type({ 'getClusters?': 'boolean' }))
    .output(
      type({
        pending: type('boolean').describe(
          'Whether there are clusters undergoing migration, creation, or deletion.',
        ),
        'clusters?': type({ '[string]': 'string[]' }).describe(
          'Cluster pending mapping state: migrating, creating, deleting.\n',
        ),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1SecuritySources: t.procedure.output(SourcesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put1SecuritySources: t.procedure
    .input(SourcesSchema)
    .output(type({ updatedAt: UpdatedAtSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1SecuritySourcesAppend: t.procedure
    .input(SourceSchema)
    .output(
      type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1SecuritySourcesSource: t.procedure
    .input(type({ source: 'string' }))
    .output(type({ deletedAt: DeletedAtSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Logs: t.procedure
    .input(
      type({
        'offset?': 'number.integer',
        'length?': 'number.integer <= 1000',
        'indexName?': 'string | null',
        'type?': LogTypeSchema,
      }),
    )
    .output(
      type({
        logs: type(
          type({
            'cid?': type('string').describe(
              "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
            ),
            timestamp: type('string').describe(
              'Date and time of the API request, in RFC 3339 format.',
            ),
            method: type('string').describe('HTTP method of the request.'),
            answer_code: type('string').describe('HTTP status code of the response.'),
            query_body: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Request body.'),
            answer: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Response body.'),
            url: type('string').describe('URL of the API endpoint.'),
            ip: type('string.ip.v4').describe(
              'IP address of the client that performed the request.',
            ),
            query_headers: type('string').describe('Request headers (API keys are obfuscated).'),
            sha1: type('string').describe('SHA1 signature of the log entry.'),
            'nb_api_calls?': type('string').describe('Number of API requests.'),
            processing_time_ms: type('string').describe(
              "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
            ),
            'index?': type('string').describe('Index targeted by the query.'),
            'query_params?': type('string').describe('Query parameters sent with the request.'),
            'query_nb_hits?': type('string').describe(
              'Number of search results (hits) returned for the query.',
            ),
            'inner_queries?': type(
              type({
                'index_name?': type('string').describe('Index targeted by the query.'),
                'user_token?': type('string').describe('A user identifier.'),
                'query_id?': type('string').describe('Unique query identifier.'),
              }),
            )
              .array()
              .describe('Queries performed for the given request.'),
          }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1TaskTaskID: t.procedure
    .input(
      type({
        taskID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameTaskTaskID: t.procedure
    .input(
      type({
        indexName: 'string',
        taskID: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameOperation: t.procedure
    .input(
      type({
        indexName: 'string',
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        'scope?': type(ScopeTypeSchema)
          .array()
          .describe(
            '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
          ),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Indexes: t.procedure
    .input(type({ 'page?': 'number.integer >= 0 | null', 'hitsPerPage?': 'number.integer' }))
    .output(ListIndicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
