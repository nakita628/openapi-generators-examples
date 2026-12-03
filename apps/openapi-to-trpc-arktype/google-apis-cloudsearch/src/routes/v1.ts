import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuditLoggingSettingsSchema,
  CheckAccessResponseSchema,
  ContextAttributeSchema,
  CustomerSettingsSchema,
  DataSourceRestrictionSchema,
  DebugOptionsSchema,
  FacetOptionsSchema,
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
  IndexItemOptionsSchema,
  ItemSchema,
  ListDataSourceResponseSchema,
  ListItemNamesForUnmappedIdentityResponseSchema,
  ListItemsResponseSchema,
  ListOperationsResponseSchema,
  ListQuerySourcesResponseSchema,
  ListSearchApplicationsResponseSchema,
  ListUnmappedIdentitiesResponseSchema,
  MediaSchema,
  OperationSchema,
  PollItemsResponseSchema,
  PushItemSchema,
  QueryInterpretationConfigSchema,
  QueryInterpretationOptionsSchema,
  RequestOptionsSchema,
  SchemaSchema,
  ScoringConfigSchema,
  SearchApplicationSchema,
  SearchItemsByViewUrlResponseSchema,
  SearchResponseSchema,
  SortOptionsSchema,
  SourceConfigSchema,
  SuggestResponseSchema,
  UploadItemRefSchema,
  VPCSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1DebugNameItemsSearchByViewUrl: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'pageToken?': type('string').describe(
          'The next_page_token value returned from a previous request, if any.',
        ),
        'viewUrl?': type('string').describe(
          'Specify the full view URL to find the corresponding item. The maximum length is 2048 characters.',
        ),
      }),
    )
    .output(SearchItemsByViewUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebugNameCheckAccess: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'groupResourceName?': type('string').describe(
          'This principal is a group identified using an external identity. The name field must specify the group resource name with this format: identitysources/{source_id}/groups/{ID}',
        ),
        'gsuitePrincipal?': GSuitePrincipalSchema.describe(
          'This principal is a Google Workspace user, group or domain.',
        ),
        'userResourceName?': type('string').describe(
          'This principal is a user identified using an external identity. The name field must specify the user resource name with this format: identitysources/{source_id}/users/{ID}',
        ),
      }),
    )
    .output(CheckAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentItemsForunmappedidentity: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'groupResourceName?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'userResourceName?': 'string',
      }),
    )
    .output(ListItemNamesForUnmappedIdentityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebugParentUnmappedids: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'resolutionStatusCode?':
          "'CODE_UNSPECIFIED' | 'NOT_FOUND' | 'IDENTITY_SOURCE_NOT_FOUND' | 'IDENTITY_SOURCE_MISCONFIGURED' | 'TOO_MANY_MAPPINGS_FOUND' | 'INTERNAL_ERROR'",
      }),
    )
    .output(ListUnmappedIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': 'string',
        'debugOptions.enableDebugging?': 'boolean',
      }),
    )
    .output(ItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'mode?': "'UNSPECIFIED' | 'SYNCHRONOUS' | 'ASYNCHRONOUS'",
        'version?': 'string',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'brief?': 'boolean',
        'connectorName?': 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsDeleteQueueItems: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': type('string').describe(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'queue?': type('string').describe('The name of a queue to delete items from.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsPoll: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': type('string').describe(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximum number of items to return. The maximum value is 100 and the default value is 20.',
        ),
        'queue?': type('string').describe(
          "Queue name to fetch items from. If unspecified, PollItems will fetch from 'default' queue. The maximum length is 100 characters.",
        ),
        'statusCodes?': type("'CODE_UNSPECIFIED' | 'ERROR' | 'MODIFIED' | 'NEW_ITEM' | 'ACCEPTED'")
          .array()
          .describe('Limit the items polled to the ones with these statuses.'),
      }),
    )
    .output(PollItemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameItemsUnreserve: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': type('string').describe(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'queue?': type('string').describe('The name of a queue to unreserve items from.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IndexingNameSchema: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions.enableDebugging?': 'boolean',
      }),
    )
    .output(SchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1IndexingNameSchema: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'schema?': SchemaSchema.describe('The new schema for the source.'),
        'validateOnly?': type('boolean').describe(
          'If true, the schema will be checked for validity, but will not be registered with the data source, even if valid.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IndexingNameSchema: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions.enableDebugging?': 'boolean',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameIndex: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': type('string').describe(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'indexItemOptions?': IndexItemOptionsSchema,
        'item?': ItemSchema.describe(
          'The name of the item. Format: datasources/{source_id}/items/{item_id}',
        ),
        'mode?': type("'UNSPECIFIED' | 'SYNCHRONOUS' | 'ASYNCHRONOUS'").describe(
          'Required. The RequestMode for this request.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNamePush: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': type('string').describe(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
        'item?': PushItemSchema.describe('Item to push onto the queue.'),
      }),
    )
    .output(ItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IndexingNameUpload: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'connectorName?': type('string').describe(
          'The name of connector making this call. Format: datasources/{source_id}/connectors/{ID}',
        ),
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
      }),
    )
    .output(UploadItemRefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MediaResourceName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resourceName: 'string',
      }),
    )
    .output(MediaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'contextAttributes?': type(ContextAttributeSchema)
          .array()
          .describe(
            'Context attributes for the request which will be used to adjust ranking of search results. The maximum number of elements is 10.',
          ),
        'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
          .array()
          .describe(
            'The sources to use for querying. If not specified, all data sources from the current search application are used.',
          ),
        'facetOptions?': type(FacetOptionsSchema).array(),
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Maximum number of search results to return in one page. Valid values are between 1 and 100, inclusive. Default value is 10. Minimum value is 50 when results beyond 2000 are requested.',
        ),
        'query?': type('string').describe(
          'The raw query string. See supported search operators in the [Narrow your search with operators](https://support.google.com/cloudsearch/answer/6172299)',
        ),
        'queryInterpretationOptions?': QueryInterpretationOptionsSchema.describe(
          'Options to interpret the user query.',
        ),
        'requestOptions?': RequestOptionsSchema.describe(
          'Request options, such as the search application and user timezone.',
        ),
        'sortOptions?': SortOptionsSchema.describe('The options for sorting the search results'),
        'start?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Starting index of the results.',
        ),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuerySources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'pageToken?': 'string',
        'requestOptions.debugOptions.enableDebugging?': 'boolean',
        'requestOptions.languageCode?': 'string',
        'requestOptions.searchApplicationId?': 'string',
        'requestOptions.timeZone?': 'string',
      }),
    )
    .output(ListQuerySourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuerySuggest: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
          .array()
          .describe(
            'The sources to use for suggestions. If not specified, the data sources are taken from the current search application. NOTE: Suggestions are only supported for the following sources: * Third-party data sources * PredefinedSource.PERSON * PredefinedSource.GOOGLE_DRIVE',
          ),
        'query?': type('string').describe(
          'Partial query for which autocomplete suggestions will be shown. For example, if the query is "sea", then the server might return "season", "search", "seagull" and so on.',
        ),
        'requestOptions?': RequestOptionsSchema.describe(
          'Request options, such as the search application and user timezone.',
        ),
      }),
    )
    .output(SuggestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsCustomer: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    )
    .output(CustomerSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsCustomer: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'updateMask?': 'string',
        'auditLoggingSettings?': AuditLoggingSettingsSchema.describe(
          'Audit Logging settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
        ),
        'vpcSettings?': VPCSettingsSchema.describe(
          'VPC SC settings for the customer. If update_mask is empty then this field will be updated based on UpdateCustomerSettings request.',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsDatasources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsDatasources: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'disableModifications?': type('boolean').describe(
          'If true, sets the datasource to read-only mode. In read-only mode, the Indexing API rejects any requests to index or delete items in this source. Enabling read-only mode does not stop the processing of previously accepted data.',
        ),
        'disableServing?': type('boolean').describe(
          'Disable serving any search or assist results.',
        ),
        'displayName?': type('string').describe(
          'Required. Display name of the datasource The maximum length is 300 characters.',
        ),
        'indexingServiceAccounts?': type('string[]').describe(
          'List of service accounts that have indexing access.',
        ),
        'itemsVisibility?': type(GSuitePrincipalSchema)
          .array()
          .describe(
            'This field restricts visibility to items at the datasource level. Items within the datasource are restricted to the union of users and groups included in this field. Note that, this does not ensure access to a specific item, as users need to have ACL permissions on the contained items. This ensures a high level access on the entire datasource, and that the individual items are not shared outside this visibility.',
          ),
        'name?': type('string').describe(
          'The name of the datasource resource. Format: datasources/{source_id}. The name is ignored when creating a datasource.',
        ),
        'operationIds?': type('string[]').describe(
          'IDs of the Long Running Operations (LROs) currently running for this schema.',
        ),
        'returnThumbnailUrls?': type('boolean').describe(
          'Can a user request to get thumbnail URI for Items indexed in this data source.',
        ),
        'shortName?': type('string').describe(
          "A short name or alias for the source. This value will be used to match the 'source' operator. For example, if the short name is *<value>* then queries like *source:<value>* will only return results for this source. The value must be unique across all datasources. The value must only contain alphanumeric characters (a-zA-Z0-9). The value cannot start with 'google' and cannot be one of the following: mail, gmail, docs, drive, groups, sites, calendar, hangouts, gplus, keep, people, teams. Its maximum length is 32 characters.",
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsSearchapplications: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'debugOptions.enableDebugging?': 'boolean',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListSearchApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsSearchapplications: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
          .array()
          .describe(
            'Retrictions applied to the configurations. The maximum number of elements is 10.',
          ),
        'defaultFacetOptions?': type(FacetOptionsSchema)
          .array()
          .describe(
            'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          ),
        'defaultSortOptions?': SortOptionsSchema.describe(
          'The default options for sorting the search results',
        ),
        'displayName?': type('string').describe(
          'Display name of the Search Application. The maximum length is 300 characters.',
        ),
        'enableAuditLog?': type('boolean').describe(
          'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
        ),
        'name?': type('string').describe(
          'The name of the Search Application. Format: searchapplications/{application_id}.',
        ),
        'operationIds?': type('string[]').describe(
          'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
        ),
        'queryInterpretationConfig?': QueryInterpretationConfigSchema.describe(
          'The default options for query interpretation',
        ),
        'returnResultThumbnailUrls?': type('boolean').describe(
          'With each result we should return the URI for its thumbnail (when applicable)',
        ),
        'scoringConfig?': ScoringConfigSchema.describe('Configuration for ranking results.'),
        'sourceConfig?': type(SourceConfigSchema)
          .array()
          .describe('Configuration for a sources specified in data_source_restrictions.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions.enableDebugging?': 'boolean',
      }),
    )
    .output(SearchApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SettingsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
          .array()
          .describe(
            'Retrictions applied to the configurations. The maximum number of elements is 10.',
          ),
        'defaultFacetOptions?': type(FacetOptionsSchema)
          .array()
          .describe(
            'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          ),
        'defaultSortOptions?': SortOptionsSchema.describe(
          'The default options for sorting the search results',
        ),
        'displayName?': type('string').describe(
          'Display name of the Search Application. The maximum length is 300 characters.',
        ),
        'enableAuditLog?': type('boolean').describe(
          'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
        ),
        'operationIds?': type('string[]').describe(
          'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
        ),
        'queryInterpretationConfig?': QueryInterpretationConfigSchema.describe(
          'The default options for query interpretation',
        ),
        'returnResultThumbnailUrls?': type('boolean').describe(
          'With each result we should return the URI for its thumbnail (when applicable)',
        ),
        'scoringConfig?': ScoringConfigSchema.describe('Configuration for ranking results.'),
        'sourceConfig?': type(SourceConfigSchema)
          .array()
          .describe('Configuration for a sources specified in data_source_restrictions.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SettingsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions.enableDebugging?': 'boolean',
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SettingsName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'dataSourceRestrictions?': type(DataSourceRestrictionSchema)
          .array()
          .describe(
            'Retrictions applied to the configurations. The maximum number of elements is 10.',
          ),
        'defaultFacetOptions?': type(FacetOptionsSchema)
          .array()
          .describe(
            'The default fields for returning facet results. The sources specified here also have been included in data_source_restrictions above.',
          ),
        'defaultSortOptions?': SortOptionsSchema.describe(
          'The default options for sorting the search results',
        ),
        'displayName?': type('string').describe(
          'Display name of the Search Application. The maximum length is 300 characters.',
        ),
        'enableAuditLog?': type('boolean').describe(
          'Indicates whether audit logging is on/off for requests made for the search application in query APIs.',
        ),
        'operationIds?': type('string[]').describe(
          'Output only. IDs of the Long Running Operations (LROs) currently running for this schema. Output only field.',
        ),
        'queryInterpretationConfig?': QueryInterpretationConfigSchema.describe(
          'The default options for query interpretation',
        ),
        'returnResultThumbnailUrls?': type('boolean').describe(
          'With each result we should return the URI for its thumbnail (when applicable)',
        ),
        'scoringConfig?': ScoringConfigSchema.describe('Configuration for ranking results.'),
        'sourceConfig?': type(SourceConfigSchema)
          .array()
          .describe('Configuration for a sources specified in data_source_restrictions.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SettingsNameReset: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'debugOptions?': DebugOptionsSchema.describe('Common debug options.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndex: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetCustomerIndexStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsIndexName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetDataSourceIndexStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQuery: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetCustomerQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsQueryName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetSearchApplicationQueryStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSearchapplication: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'endDate.day?': 'number.integer',
        'endDate.month?': 'number.integer',
        'endDate.year?': 'number.integer',
        'startDate.day?': 'number.integer',
        'startDate.month?': 'number.integer',
        'startDate.year?': 'number.integer',
      }),
    )
    .output(GetCustomerSearchApplicationStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSession: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetCustomerSessionStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsSessionName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetSearchApplicationSessionStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUser: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetCustomerUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StatsUserName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'fromDate.day?': 'number.integer',
        'fromDate.month?': 'number.integer',
        'fromDate.year?': 'number.integer',
        'toDate.day?': 'number.integer',
        'toDate.month?': 'number.integer',
        'toDate.year?': 'number.integer',
      }),
    )
    .output(GetSearchApplicationUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameLro: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
