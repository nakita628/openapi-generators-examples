import { Elysia } from 'elysia'
import {
  AuditLoggingSettingsSchema,
  BooleanOperatorOptionsSchema,
  BooleanPropertyOptionsSchema,
  CompositeFilterSchema,
  ContextAttributeSchema,
  CustomerIndexStatsSchema,
  CustomerQueryStatsSchema,
  CustomerSearchApplicationStatsSchema,
  CustomerSessionStatsSchema,
  CustomerSettingsSchema,
  CustomerUserStatsSchema,
  DataSourceSchema,
  DataSourceIndexStatsSchema,
  DataSourceRestrictionSchema,
  DateSchema,
  DateOperatorOptionsSchema,
  DatePropertyOptionsSchema,
  DateValuesSchema,
  DebugOptionsSchema,
  DeleteQueueItemsRequestSchema,
  DisplayedPropertySchema,
  DoubleOperatorOptionsSchema,
  DoublePropertyOptionsSchema,
  DoubleValuesSchema,
  EmailAddressSchema,
  EnumOperatorOptionsSchema,
  EnumPropertyOptionsSchema,
  EnumValuePairSchema,
  EnumValuesSchema,
  ErrorInfoSchema,
  ErrorMessageSchema,
  FacetBucketSchema,
  FacetOptionsSchema,
  FacetResultSchema,
  FieldViolationSchema,
  FilterSchema,
  FilterOptionsSchema,
  FreshnessOptionsSchema,
  GSuitePrincipalSchema,
  GetCustomerIndexStatsResponseSchema,
  GetCustomerQueryStatsResponseSchema,
  GetCustomerSearchApplicationStatsResponseSchema,
  GetCustomerSessionStatsResponseSchema,
  GetCustomerUserStatsResponseSchema,
  GetDataSourceIndexStatsResponseSchema,
  GetSearchApplicationQueryStatsResponseSchema,
  GetSearchApplicationSessionStatsResponseSchema,
  GetSearchApplicationUserStatsResponseSchema,
  HtmlOperatorOptionsSchema,
  HtmlPropertyOptionsSchema,
  HtmlValuesSchema,
  IntegerFacetingOptionsSchema,
  IntegerOperatorOptionsSchema,
  IntegerPropertyOptionsSchema,
  IntegerValuesSchema,
  InteractionSchema,
  ItemSchema,
  ItemAclSchema,
  ItemContentSchema,
  ItemCountByStatusSchema,
  ItemMetadataSchema,
  ItemStatusSchema,
  ItemStructuredDataSchema,
  ListDataSourceResponseSchema,
  ListItemNamesForUnmappedIdentityResponseSchema,
  ListItemsResponseSchema,
  ListOperationsResponseSchema,
  ListQuerySourcesResponseSchema,
  ListSearchApplicationsResponseSchema,
  ListUnmappedIdentitiesResponseSchema,
  MatchRangeSchema,
  MediaSchema,
  MetadataSchema,
  MetalineSchema,
  NameSchema,
  NamedPropertySchema,
  ObjectDefinitionSchema,
  ObjectDisplayOptionsSchema,
  ObjectOptionsSchema,
  ObjectPropertyOptionsSchema,
  ObjectValuesSchema,
  OperationSchema,
  PeopleSuggestionSchema,
  PersonSchema,
  PhoneNumberSchema,
  PhotoSchema,
  PollItemsRequestSchema,
  PollItemsResponseSchema,
  PrincipalSchema,
  ProcessingErrorSchema,
  PropertyDefinitionSchema,
  PropertyDisplayOptionsSchema,
  QueryCountByStatusSchema,
  QueryInterpretationSchema,
  QueryInterpretationConfigSchema,
  QueryInterpretationOptionsSchema,
  QueryOperatorSchema,
  QuerySourceSchema,
  QuerySuggestionSchema,
  RepositoryErrorSchema,
  RequestOptionsSchema,
  ResponseDebugInfoSchema,
  ResultCountsSchema,
  ResultDebugInfoSchema,
  ResultDisplayFieldSchema,
  ResultDisplayLineSchema,
  ResultDisplayMetadataSchema,
  RetrievalImportanceSchema,
  SchemaSchema,
  ScoringConfigSchema,
  SearchApplicationSchema,
  SearchApplicationQueryStatsSchema,
  SearchApplicationSessionStatsSchema,
  SearchApplicationUserStatsSchema,
  SearchItemsByViewUrlRequestSchema,
  SearchItemsByViewUrlResponseSchema,
  SearchQualityMetadataSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  SearchResultSchema,
  SnippetSchema,
  SortOptionsSchema,
  SourceSchema,
  SourceConfigSchema,
  SourceCrowdingConfigSchema,
  SourceResultCountSchema,
  SourceScoringConfigSchema,
  SpellResultSchema,
  StatusSchema,
  StructuredDataObjectSchema,
  StructuredResultSchema,
  SuggestRequestSchema,
  SuggestResponseSchema,
  SuggestResultSchema,
  TextOperatorOptionsSchema,
  TextPropertyOptionsSchema,
  TextValuesSchema,
  TimestampOperatorOptionsSchema,
  TimestampPropertyOptionsSchema,
  TimestampValuesSchema,
  UnmappedIdentitySchema,
  UnreserveItemsRequestSchema,
  UpdateSchemaRequestSchema,
  UploadItemRefSchema,
  VPCSettingsSchema,
  ValueSchema,
  ValueFilterSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AuditLoggingSettings: AuditLoggingSettingsSchema,
    BooleanOperatorOptions: BooleanOperatorOptionsSchema,
    BooleanPropertyOptions: BooleanPropertyOptionsSchema,
    CompositeFilter: CompositeFilterSchema,
    ContextAttribute: ContextAttributeSchema,
    CustomerIndexStats: CustomerIndexStatsSchema,
    CustomerQueryStats: CustomerQueryStatsSchema,
    CustomerSearchApplicationStats: CustomerSearchApplicationStatsSchema,
    CustomerSessionStats: CustomerSessionStatsSchema,
    CustomerSettings: CustomerSettingsSchema,
    CustomerUserStats: CustomerUserStatsSchema,
    DataSource: DataSourceSchema,
    DataSourceIndexStats: DataSourceIndexStatsSchema,
    DataSourceRestriction: DataSourceRestrictionSchema,
    Date: DateSchema,
    DateOperatorOptions: DateOperatorOptionsSchema,
    DatePropertyOptions: DatePropertyOptionsSchema,
    DateValues: DateValuesSchema,
    DebugOptions: DebugOptionsSchema,
    DeleteQueueItemsRequest: DeleteQueueItemsRequestSchema,
    DisplayedProperty: DisplayedPropertySchema,
    DoubleOperatorOptions: DoubleOperatorOptionsSchema,
    DoublePropertyOptions: DoublePropertyOptionsSchema,
    DoubleValues: DoubleValuesSchema,
    EmailAddress: EmailAddressSchema,
    EnumOperatorOptions: EnumOperatorOptionsSchema,
    EnumPropertyOptions: EnumPropertyOptionsSchema,
    EnumValuePair: EnumValuePairSchema,
    EnumValues: EnumValuesSchema,
    ErrorInfo: ErrorInfoSchema,
    ErrorMessage: ErrorMessageSchema,
    FacetBucket: FacetBucketSchema,
    FacetOptions: FacetOptionsSchema,
    FacetResult: FacetResultSchema,
    FieldViolation: FieldViolationSchema,
    Filter: FilterSchema,
    FilterOptions: FilterOptionsSchema,
    FreshnessOptions: FreshnessOptionsSchema,
    GSuitePrincipal: GSuitePrincipalSchema,
    GetCustomerIndexStatsResponse: GetCustomerIndexStatsResponseSchema,
    GetCustomerQueryStatsResponse: GetCustomerQueryStatsResponseSchema,
    GetCustomerSearchApplicationStatsResponse: GetCustomerSearchApplicationStatsResponseSchema,
    GetCustomerSessionStatsResponse: GetCustomerSessionStatsResponseSchema,
    GetCustomerUserStatsResponse: GetCustomerUserStatsResponseSchema,
    GetDataSourceIndexStatsResponse: GetDataSourceIndexStatsResponseSchema,
    GetSearchApplicationQueryStatsResponse: GetSearchApplicationQueryStatsResponseSchema,
    GetSearchApplicationSessionStatsResponse: GetSearchApplicationSessionStatsResponseSchema,
    GetSearchApplicationUserStatsResponse: GetSearchApplicationUserStatsResponseSchema,
    HtmlOperatorOptions: HtmlOperatorOptionsSchema,
    HtmlPropertyOptions: HtmlPropertyOptionsSchema,
    HtmlValues: HtmlValuesSchema,
    IntegerFacetingOptions: IntegerFacetingOptionsSchema,
    IntegerOperatorOptions: IntegerOperatorOptionsSchema,
    IntegerPropertyOptions: IntegerPropertyOptionsSchema,
    IntegerValues: IntegerValuesSchema,
    Interaction: InteractionSchema,
    Item: ItemSchema,
    ItemAcl: ItemAclSchema,
    ItemContent: ItemContentSchema,
    ItemCountByStatus: ItemCountByStatusSchema,
    ItemMetadata: ItemMetadataSchema,
    ItemStatus: ItemStatusSchema,
    ItemStructuredData: ItemStructuredDataSchema,
    ListDataSourceResponse: ListDataSourceResponseSchema,
    ListItemNamesForUnmappedIdentityResponse: ListItemNamesForUnmappedIdentityResponseSchema,
    ListItemsResponse: ListItemsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListQuerySourcesResponse: ListQuerySourcesResponseSchema,
    ListSearchApplicationsResponse: ListSearchApplicationsResponseSchema,
    ListUnmappedIdentitiesResponse: ListUnmappedIdentitiesResponseSchema,
    MatchRange: MatchRangeSchema,
    Media: MediaSchema,
    Metadata: MetadataSchema,
    Metaline: MetalineSchema,
    Name: NameSchema,
    NamedProperty: NamedPropertySchema,
    ObjectDefinition: ObjectDefinitionSchema,
    ObjectDisplayOptions: ObjectDisplayOptionsSchema,
    ObjectOptions: ObjectOptionsSchema,
    ObjectPropertyOptions: ObjectPropertyOptionsSchema,
    ObjectValues: ObjectValuesSchema,
    Operation: OperationSchema,
    PeopleSuggestion: PeopleSuggestionSchema,
    Person: PersonSchema,
    PhoneNumber: PhoneNumberSchema,
    Photo: PhotoSchema,
    PollItemsRequest: PollItemsRequestSchema,
    PollItemsResponse: PollItemsResponseSchema,
    Principal: PrincipalSchema,
    ProcessingError: ProcessingErrorSchema,
    PropertyDefinition: PropertyDefinitionSchema,
    PropertyDisplayOptions: PropertyDisplayOptionsSchema,
    QueryCountByStatus: QueryCountByStatusSchema,
    QueryInterpretation: QueryInterpretationSchema,
    QueryInterpretationConfig: QueryInterpretationConfigSchema,
    QueryInterpretationOptions: QueryInterpretationOptionsSchema,
    QueryOperator: QueryOperatorSchema,
    QuerySource: QuerySourceSchema,
    QuerySuggestion: QuerySuggestionSchema,
    RepositoryError: RepositoryErrorSchema,
    RequestOptions: RequestOptionsSchema,
    ResponseDebugInfo: ResponseDebugInfoSchema,
    ResultCounts: ResultCountsSchema,
    ResultDebugInfo: ResultDebugInfoSchema,
    ResultDisplayField: ResultDisplayFieldSchema,
    ResultDisplayLine: ResultDisplayLineSchema,
    ResultDisplayMetadata: ResultDisplayMetadataSchema,
    RetrievalImportance: RetrievalImportanceSchema,
    Schema: SchemaSchema,
    ScoringConfig: ScoringConfigSchema,
    SearchApplication: SearchApplicationSchema,
    SearchApplicationQueryStats: SearchApplicationQueryStatsSchema,
    SearchApplicationSessionStats: SearchApplicationSessionStatsSchema,
    SearchApplicationUserStats: SearchApplicationUserStatsSchema,
    SearchItemsByViewUrlRequest: SearchItemsByViewUrlRequestSchema,
    SearchItemsByViewUrlResponse: SearchItemsByViewUrlResponseSchema,
    SearchQualityMetadata: SearchQualityMetadataSchema,
    SearchRequest: SearchRequestSchema,
    SearchResponse: SearchResponseSchema,
    SearchResult: SearchResultSchema,
    Snippet: SnippetSchema,
    SortOptions: SortOptionsSchema,
    Source: SourceSchema,
    SourceConfig: SourceConfigSchema,
    SourceCrowdingConfig: SourceCrowdingConfigSchema,
    SourceResultCount: SourceResultCountSchema,
    SourceScoringConfig: SourceScoringConfigSchema,
    SpellResult: SpellResultSchema,
    Status: StatusSchema,
    StructuredDataObject: StructuredDataObjectSchema,
    StructuredResult: StructuredResultSchema,
    SuggestRequest: SuggestRequestSchema,
    SuggestResponse: SuggestResponseSchema,
    SuggestResult: SuggestResultSchema,
    TextOperatorOptions: TextOperatorOptionsSchema,
    TextPropertyOptions: TextPropertyOptionsSchema,
    TextValues: TextValuesSchema,
    TimestampOperatorOptions: TimestampOperatorOptionsSchema,
    TimestampPropertyOptions: TimestampPropertyOptionsSchema,
    TimestampValues: TimestampValuesSchema,
    UnmappedIdentity: UnmappedIdentitySchema,
    UnreserveItemsRequest: UnreserveItemsRequestSchema,
    UpdateSchemaRequest: UpdateSchemaRequestSchema,
    UploadItemRef: UploadItemRefSchema,
    VPCSettings: VPCSettingsSchema,
    Value: ValueSchema,
    ValueFilter: ValueFilterSchema,
  })
  .post('/v1/debug/:parent/items:searchByViewUrl', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchDebugDatasourcesItemsSearchByViewUrlParams,
    query: V1Model.cloudsearchDebugDatasourcesItemsSearchByViewUrlQuery,
    body: 'SearchItemsByViewUrlRequest',
    response: { 200: 'SearchItemsByViewUrlResponse' },
    detail: {
      tags: ['debug'],
      description:
        'Fetches the item whose viewUrl exactly matches that of the URL provided in the request. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.debug.datasources.items.searchByViewUrl',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.debug'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.debug'],
        },
      ],
    },
  })
  .get('/v1/debug/:parent/items:forunmappedidentity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchDebugIdentitysourcesItemsListForunmappedidentityParams,
    query: V1Model.cloudsearchDebugIdentitysourcesItemsListForunmappedidentityQuery,
    response: { 200: 'ListItemNamesForUnmappedIdentityResponse' },
    detail: {
      tags: ['debug'],
      description:
        'Lists names of items associated with an unmapped identity. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.debug.identitysources.items.listForunmappedidentity',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.debug'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.debug'],
        },
      ],
    },
  })
  .get('/v1/debug/:parent/unmappedids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchDebugIdentitysourcesUnmappedidsListParams,
    query: V1Model.cloudsearchDebugIdentitysourcesUnmappedidsListQuery,
    response: { 200: 'ListUnmappedIdentitiesResponse' },
    detail: {
      tags: ['debug'],
      description:
        'Lists unmapped user identities for an identity source. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.debug.identitysources.unmappedids.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.debug'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.debug'],
        },
      ],
    },
  })
  .get('/v1/indexing/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesItemsGetParams,
    query: V1Model.cloudsearchIndexingDatasourcesItemsGetQuery,
    response: { 200: 'Item' },
    detail: {
      tags: ['indexing'],
      description:
        'Gets Item resource by item name. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .delete('/v1/indexing/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesItemsDeleteParams,
    query: V1Model.cloudsearchIndexingDatasourcesItemsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['indexing'],
      description:
        'Deletes Item resource for the specified resource name. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .get('/v1/indexing/:name/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesItemsListParams,
    query: V1Model.cloudsearchIndexingDatasourcesItemsListQuery,
    response: { 200: 'ListItemsResponse' },
    detail: {
      tags: ['indexing'],
      description:
        'Lists all or a subset of Item resources. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .post('/v1/indexing/:name/items:deleteQueueItems', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesItemsDeleteQueueItemsParams,
    query: V1Model.cloudsearchIndexingDatasourcesItemsDeleteQueueItemsQuery,
    body: 'DeleteQueueItemsRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['indexing'],
      description:
        'Deletes all items in a queue. This method is useful for deleting stale items. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.deleteQueueItems',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .post('/v1/indexing/:name/items:poll', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesItemsPollParams,
    query: V1Model.cloudsearchIndexingDatasourcesItemsPollQuery,
    body: 'PollItemsRequest',
    response: { 200: 'PollItemsResponse' },
    detail: {
      tags: ['indexing'],
      description:
        'Polls for unreserved items from the indexing queue and marks a set as reserved, starting with items that have the oldest timestamp from the highest priority ItemStatus. The priority order is as follows: ERROR MODIFIED NEW_ITEM ACCEPTED Reserving items ensures that polling from other threads cannot create overlapping sets. After handling the reserved items, the client should put items back into the unreserved state, either by calling index, or by calling push with the type REQUEUE. Items automatically become available (unreserved) after 4 hours even if no update or push method is called. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.poll',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .post('/v1/indexing/:name/items:unreserve', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesItemsUnreserveParams,
    query: V1Model.cloudsearchIndexingDatasourcesItemsUnreserveQuery,
    body: 'UnreserveItemsRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['indexing'],
      description:
        'Unreserves all items from a queue, making them all eligible to be polled. This method is useful for resetting the indexing queue after a connector has been restarted. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.unreserve',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .get('/v1/indexing/:name/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesGetSchemaParams,
    query: V1Model.cloudsearchIndexingDatasourcesGetSchemaQuery,
    response: { 200: 'Schema' },
    detail: {
      tags: ['indexing'],
      description:
        'Gets the schema of a data source. **Note:** This API requires an admin or service account to execute.',
      operationId: 'cloudsearch.indexing.datasources.getSchema',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .put('/v1/indexing/:name/schema', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesUpdateSchemaParams,
    query: V1Model.cloudsearchIndexingDatasourcesUpdateSchemaQuery,
    body: 'UpdateSchemaRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['indexing'],
      description:
        'Updates the schema of a data source. This method does not perform incremental updates to the schema. Instead, this method updates the schema by overwriting the entire schema. **Note:** This API requires an admin or service account to execute.',
      operationId: 'cloudsearch.indexing.datasources.updateSchema',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .delete('/v1/indexing/:name/schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchIndexingDatasourcesDeleteSchemaParams,
    query: V1Model.cloudsearchIndexingDatasourcesDeleteSchemaQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['indexing'],
      description:
        'Deletes the schema of a data source. **Note:** This API requires an admin or service account to execute.',
      operationId: 'cloudsearch.indexing.datasources.deleteSchema',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .post('/v1/media/:resourceName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchMediaUploadParams,
    query: V1Model.cloudsearchMediaUploadQuery,
    body: 'Media',
    response: { 200: 'Media' },
    detail: {
      tags: ['media'],
      description:
        'Uploads media for indexing. The upload endpoint supports direct and resumable upload protocols and is intended for large items that can not be [inlined during index requests](https://developers.google.com/cloud-search/docs/reference/rest/v1/indexing.datasources.items#itemcontent). To index large content: 1. Call indexing.datasources.items.upload with the item name to begin an upload session and retrieve the UploadItemRef. 1. Call media.upload to upload the content, as a streaming request, using the same resource name from the UploadItemRef from step 1. 1. Call indexing.datasources.items.index to index the item. Populate the [ItemContent](/cloud-search/docs/reference/rest/v1/indexing.datasources.items#ItemContent) with the UploadItemRef from step 1. For additional information, see [Create a content connector using the REST API](https://developers.google.com/cloud-search/docs/guides/content-connector#rest). **Note:** This API requires a service account to execute.',
      operationId: 'cloudsearch.media.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
      ],
    },
  })
  .post('/v1/query/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchQuerySearchQuery,
    body: 'SearchRequest',
    response: { 200: 'SearchResponse' },
    detail: {
      tags: ['query'],
      description:
        "The Cloud Search Query API provides the search method, which returns the most relevant results from a user query. The results can come from Google Workspace apps, such as Gmail or Google Drive, or they can come from data that you have indexed from a third party. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      operationId: 'cloudsearch.query.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.query'],
        },
      ],
    },
  })
  .get('/v1/query/sources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchQuerySourcesListQuery,
    response: { 200: 'ListQuerySourcesResponse' },
    detail: {
      tags: ['query'],
      description:
        "Returns list of sources that user can use for Search and Suggest APIs. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      operationId: 'cloudsearch.query.sources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.query'],
        },
      ],
    },
  })
  .post('/v1/query/suggest', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchQuerySuggestQuery,
    body: 'SuggestRequest',
    response: { 200: 'SuggestResponse' },
    detail: {
      tags: ['query'],
      description:
        "Provides suggestions for autocompleting the query. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      operationId: 'cloudsearch.query.suggest',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.query'],
        },
      ],
    },
  })
  .get('/v1/settings/customer', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchSettingsGetCustomerQuery,
    response: { 200: 'CustomerSettings' },
    detail: {
      tags: ['settings'],
      description:
        'Get customer settings. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.getCustomer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .patch('/v1/settings/customer', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchSettingsUpdateCustomerQuery,
    body: 'CustomerSettings',
    response: { 200: 'Operation' },
    detail: {
      tags: ['settings'],
      description:
        'Update customer settings. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.updateCustomer',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .get('/v1/settings/datasources', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchSettingsDatasourcesListQuery,
    response: { 200: 'ListDataSourceResponse' },
    detail: {
      tags: ['settings'],
      description: 'Lists datasources. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.datasources.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .post('/v1/settings/datasources', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchSettingsDatasourcesCreateQuery,
    body: 'DataSource',
    response: { 200: 'Operation' },
    detail: {
      tags: ['settings'],
      description: 'Creates a datasource. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.datasources.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
      ],
    },
  })
  .get('/v1/settings/searchapplications', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchSettingsSearchapplicationsListQuery,
    response: { 200: 'ListSearchApplicationsResponse' },
    detail: {
      tags: ['settings'],
      description:
        'Lists all search applications. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .post('/v1/settings/searchapplications', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchSettingsSearchapplicationsCreateQuery,
    body: 'SearchApplication',
    response: { 200: 'Operation' },
    detail: {
      tags: ['settings'],
      description:
        'Creates a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .get('/v1/settings/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchSettingsSearchapplicationsGetParams,
    query: V1Model.cloudsearchSettingsSearchapplicationsGetQuery,
    response: { 200: 'SearchApplication' },
    detail: {
      tags: ['settings'],
      description:
        'Gets the specified search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .put('/v1/settings/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchSettingsSearchapplicationsUpdateParams,
    query: V1Model.cloudsearchSettingsSearchapplicationsUpdateQuery,
    body: 'SearchApplication',
    response: { 200: 'Operation' },
    detail: {
      tags: ['settings'],
      description:
        'Updates a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .delete('/v1/settings/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchSettingsSearchapplicationsDeleteParams,
    query: V1Model.cloudsearchSettingsSearchapplicationsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['settings'],
      description:
        'Deletes a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .patch('/v1/settings/:name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchSettingsSearchapplicationsPatchParams,
    query: V1Model.cloudsearchSettingsSearchapplicationsPatchQuery,
    body: 'SearchApplication',
    response: { 200: 'Operation' },
    detail: {
      tags: ['settings'],
      description:
        'Updates a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .get('/v1/stats/index', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchStatsGetIndexQuery,
    response: { 200: 'GetCustomerIndexStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        "Gets indexed item statistics aggreggated across all data sources. This API only returns statistics for previous dates; it doesn't return statistics for the current day. **Note:** This API requires a standard end user account to execute.",
      operationId: 'cloudsearch.stats.getIndex',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/index/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchStatsIndexDatasourcesGetParams,
    query: V1Model.cloudsearchStatsIndexDatasourcesGetQuery,
    response: { 200: 'GetDataSourceIndexStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Gets indexed item statistics for a single data source. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.index.datasources.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchStatsGetQueryQuery,
    response: { 200: 'GetCustomerQueryStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get the query statistics for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getQuery',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/query/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchStatsQuerySearchapplicationsGetParams,
    query: V1Model.cloudsearchStatsQuerySearchapplicationsGetQuery,
    response: { 200: 'GetSearchApplicationQueryStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get the query statistics for search application. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.query.searchapplications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/searchapplication', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchStatsGetSearchapplicationQuery,
    response: { 200: 'GetCustomerSearchApplicationStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get search application stats for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getSearchapplication',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/session', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchStatsGetSessionQuery,
    response: { 200: 'GetCustomerSessionStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get the # of search sessions, % of successful sessions with a click query statistics for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getSession',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/session/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchStatsSessionSearchapplicationsGetParams,
    query: V1Model.cloudsearchStatsSessionSearchapplicationsGetQuery,
    response: { 200: 'GetSearchApplicationSessionStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get the # of search sessions, % of successful sessions with a click query statistics for search application. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.session.searchapplications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/user', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.cloudsearchStatsGetUserQuery,
    response: { 200: 'GetCustomerUserStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get the users statistics for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getUser',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/stats/user/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchStatsUserSearchapplicationsGetParams,
    query: V1Model.cloudsearchStatsUserSearchapplicationsGetQuery,
    response: { 200: 'GetSearchApplicationUserStatsResponse' },
    detail: {
      tags: ['stats'],
      description:
        'Get the users statistics for search application. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.user.searchapplications.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.stats.indexing'],
        },
      ],
    },
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchOperationsGetParams,
    query: V1Model.cloudsearchOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['operations'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'cloudsearch.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.debug'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.debug'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
  .get('/v1/:name/lro', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.cloudsearchOperationsLroListParams,
    query: V1Model.cloudsearchOperationsLroListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['operations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'cloudsearch.operations.lro.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.debug'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.debug'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.indexing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.indexing'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud_search.settings.query'],
        },
      ],
    },
  })
