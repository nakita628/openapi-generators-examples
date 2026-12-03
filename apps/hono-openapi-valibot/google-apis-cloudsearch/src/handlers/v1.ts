import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CheckAccessResponseSchema,
  CustomerSettingsSchema,
  DataSourceSchema,
  DeleteQueueItemsRequestSchema,
  GetCustomerIndexStatsResponseSchema,
  GetCustomerQueryStatsResponseSchema,
  GetCustomerSearchApplicationStatsResponseSchema,
  GetCustomerSessionStatsResponseSchema,
  GetCustomerUserStatsResponseSchema,
  GetDataSourceIndexStatsResponseSchema,
  GetSearchApplicationQueryStatsResponseSchema,
  GetSearchApplicationSessionStatsResponseSchema,
  GetSearchApplicationUserStatsResponseSchema,
  IndexItemRequestSchema,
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
  PollItemsRequestSchema,
  PollItemsResponseSchema,
  PrincipalSchema,
  PushItemRequestSchema,
  ResetSearchApplicationRequestSchema,
  SchemaSchema,
  SearchApplicationSchema,
  SearchItemsByViewUrlRequestSchema,
  SearchItemsByViewUrlResponseSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  StartUploadItemRequestSchema,
  SuggestRequestSchema,
  SuggestResponseSchema,
  UnreserveItemsRequestSchema,
  UpdateSchemaRequestSchema,
  UploadItemRefSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/debug/:name/items:searchByViewUrl',
    describeRoute({
      description:
        'Fetches the item whose viewUrl exactly matches that of the URL provided in the request. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.debug.datasources.items.searchByViewUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchItemsByViewUrlResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['debug'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SearchItemsByViewUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/debug/:name:checkAccess',
    describeRoute({
      description:
        "Checks whether an item is accessible by specified principal. Principal must be a user; groups and domain values aren't supported. **Note:** This API requires an admin account to execute.",
      operationId: 'cloudsearch.debug.datasources.items.checkAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CheckAccessResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['debug'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', PrincipalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debug/:parent/items:forunmappedidentity',
    describeRoute({
      description:
        'Lists names of items associated with an unmapped identity. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.debug.identitysources.items.listForunmappedidentity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ListItemNamesForUnmappedIdentityResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['debug'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          groupResourceName: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          userResourceName: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/debug/:parent/unmappedids',
    describeRoute({
      description:
        'Lists unmapped user identities for an identity source. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.debug.identitysources.unmappedids.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListUnmappedIdentitiesResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['debug'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          resolutionStatusCode: v.picklist([
            'CODE_UNSPECIFIED',
            'NOT_FOUND',
            'IDENTITY_SOURCE_NOT_FOUND',
            'IDENTITY_SOURCE_MISCONFIGURED',
            'TOO_MANY_MAPPINGS_FOUND',
            'INTERNAL_ERROR',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indexing/:name',
    describeRoute({
      description:
        'Gets Item resource by item name. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          connectorName: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/indexing/:name',
    describeRoute({
      description:
        'Deletes Item resource for the specified resource name. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          connectorName: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          mode: v.picklist(['UNSPECIFIED', 'SYNCHRONOUS', 'ASYNCHRONOUS']),
          version: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indexing/:name/items',
    describeRoute({
      description:
        'Lists all or a subset of Item resources. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListItemsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          brief: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          connectorName: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/indexing/:name/items:deleteQueueItems',
    describeRoute({
      description:
        'Deletes all items in a queue. This method is useful for deleting stale items. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.deleteQueueItems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', DeleteQueueItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/indexing/:name/items:poll',
    describeRoute({
      description:
        'Polls for unreserved items from the indexing queue and marks a set as reserved, starting with items that have the oldest timestamp from the highest priority ItemStatus. The priority order is as follows: ERROR MODIFIED NEW_ITEM ACCEPTED Reserving items ensures that polling from other threads cannot create overlapping sets. After handling the reserved items, the client should put items back into the unreserved state, either by calling index, or by calling push with the type REQUEUE. Items automatically become available (unreserved) after 4 hours even if no update or push method is called. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.poll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PollItemsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', PollItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/indexing/:name/items:unreserve',
    describeRoute({
      description:
        'Unreserves all items from a queue, making them all eligible to be polled. This method is useful for resetting the indexing queue after a connector has been restarted. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.unreserve',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UnreserveItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indexing/:name/schema',
    describeRoute({
      description:
        'Gets the schema of a data source. **Note:** This API requires an admin or service account to execute.',
      operationId: 'cloudsearch.indexing.datasources.getSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SchemaSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/indexing/:name/schema',
    describeRoute({
      description:
        'Updates the schema of a data source. This method does not perform incremental updates to the schema. Instead, this method updates the schema by overwriting the entire schema. **Note:** This API requires an admin or service account to execute.',
      operationId: 'cloudsearch.indexing.datasources.updateSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UpdateSchemaRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/indexing/:name/schema',
    describeRoute({
      description:
        'Deletes the schema of a data source. **Note:** This API requires an admin or service account to execute.',
      operationId: 'cloudsearch.indexing.datasources.deleteSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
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
    '/v1/indexing/:name:index',
    describeRoute({
      description:
        'Updates Item ACL, metadata, and content. It will insert the Item if it does not exist. This method does not support partial updates. Fields with no provided values are cleared out in the Cloud Search index. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.index',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', IndexItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/indexing/:name:push',
    describeRoute({
      description:
        'Pushes an item onto a queue for later polling and updating. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.',
      operationId: 'cloudsearch.indexing.datasources.items.push',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', PushItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/indexing/:name:upload',
    describeRoute({
      description:
        "Creates an upload session for uploading item content. For items smaller than 100 KB, it's easier to embed the content inline within an index request. This API requires an admin or service account to execute. The service account used is the one whitelisted in the corresponding data source.",
      operationId: 'cloudsearch.indexing.datasources.items.upload',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UploadItemRefSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['indexing'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', StartUploadItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/media/:resourceName',
    describeRoute({
      description:
        'Uploads media for indexing. The upload endpoint supports direct and resumable upload protocols and is intended for large items that can not be [inlined during index requests](https://developers.google.com/cloud-search/docs/reference/rest/v1/indexing.datasources.items#itemcontent). To index large content: 1. Call indexing.datasources.items.upload with the item name to begin an upload session and retrieve the UploadItemRef. 1. Call media.upload to upload the content, as a streaming request, using the same resource name from the UploadItemRef from step 1. 1. Call indexing.datasources.items.index to index the item. Populate the [ItemContent](/cloud-search/docs/reference/rest/v1/indexing.datasources.items#ItemContent) with the UploadItemRef from step 1. For additional information, see [Create a content connector using the REST API](https://developers.google.com/cloud-search/docs/guides/content-connector#rest). **Note:** This API requires a service account to execute.',
      operationId: 'cloudsearch.media.upload',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MediaSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['media'],
    }),
    validator('param', v.object({ resourceName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query/search',
    describeRoute({
      description:
        "The Cloud Search Query API provides the search method, which returns the most relevant results from a user query. The results can come from Google Workspace apps, such as Gmail or Google Drive, or they can come from data that you have indexed from a third party. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      operationId: 'cloudsearch.query.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['query'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/query/sources',
    describeRoute({
      description:
        "Returns list of sources that user can use for Search and Suggest APIs. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      operationId: 'cloudsearch.query.sources.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListQuerySourcesResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['query'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          pageToken: v.string(),
          'requestOptions.debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'requestOptions.languageCode': v.string(),
          'requestOptions.searchApplicationId': v.string(),
          'requestOptions.timeZone': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/query/suggest',
    describeRoute({
      description:
        "Provides suggestions for autocompleting the query. **Note:** This API requires a standard end user account to execute. A service account can't perform Query API requests directly; to use a service account to perform queries, set up [Google Workspace domain-wide delegation of authority](https://developers.google.com/cloud-search/docs/guides/delegation/).",
      operationId: 'cloudsearch.query.suggest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SuggestResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['query'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SuggestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/customer',
    describeRoute({
      description:
        'Get customer settings. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.getCustomer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CustomerSettingsSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/customer',
    describeRoute({
      description:
        'Update customer settings. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.updateCustomer',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', CustomerSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/datasources',
    describeRoute({
      description: 'Lists datasources. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.datasources.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListDataSourceResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/settings/datasources',
    describeRoute({
      description: 'Creates a datasource. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.datasources.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', DataSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/searchapplications',
    describeRoute({
      description:
        'Lists all search applications. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListSearchApplicationsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/settings/searchapplications',
    describeRoute({
      description:
        'Creates a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', SearchApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/settings/:name',
    describeRoute({
      description:
        'Gets the specified search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchApplicationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/settings/:name',
    describeRoute({
      description:
        'Updates a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', SearchApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/settings/:name',
    describeRoute({
      description:
        'Deletes a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'debugOptions.enableDebugging': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/settings/:name',
    describeRoute({
      description:
        'Updates a search application. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', SearchApplicationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/settings/:name:reset',
    describeRoute({
      description:
        'Resets a search application to default settings. This will return an empty response. **Note:** This API requires an admin account to execute.',
      operationId: 'cloudsearch.settings.searchapplications.reset',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['settings'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', ResetSearchApplicationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/index',
    describeRoute({
      description:
        "Gets indexed item statistics aggreggated across all data sources. This API only returns statistics for previous dates; it doesn't return statistics for the current day. **Note:** This API requires a standard end user account to execute.",
      operationId: 'cloudsearch.stats.getIndex',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetCustomerIndexStatsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/index/:name',
    describeRoute({
      description:
        'Gets indexed item statistics for a single data source. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.index.datasources.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetDataSourceIndexStatsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/query',
    describeRoute({
      description:
        'Get the query statistics for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getQuery',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetCustomerQueryStatsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/query/:name',
    describeRoute({
      description:
        'Get the query statistics for search application. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.query.searchapplications.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetSearchApplicationQueryStatsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/searchapplication',
    describeRoute({
      description:
        'Get search application stats for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getSearchapplication',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetCustomerSearchApplicationStatsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'endDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'endDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'endDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'startDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'startDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'startDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/session',
    describeRoute({
      description:
        'Get the # of search sessions, % of successful sessions with a click query statistics for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getSession',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetCustomerSessionStatsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/session/:name',
    describeRoute({
      description:
        'Get the # of search sessions, % of successful sessions with a click query statistics for search application. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.session.searchapplications.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GetSearchApplicationSessionStatsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/user',
    describeRoute({
      description:
        'Get the users statistics for customer. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.getUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetCustomerUserStatsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/stats/user/:name',
    describeRoute({
      description:
        'Get the users statistics for search application. **Note:** This API requires a standard end user account to execute.',
      operationId: 'cloudsearch.stats.user.searchapplications.get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetSearchApplicationUserStatsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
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
      tags: ['stats'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          'fromDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'fromDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.day': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.month': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'toDate.year': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name',
    describeRoute({
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'cloudsearch.operations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OperationSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['operations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name/lro',
    describeRoute({
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'cloudsearch.operations.lro.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListOperationsResponseSchema) } },
          description: 'Successful response',
        },
      },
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
      tags: ['operations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
