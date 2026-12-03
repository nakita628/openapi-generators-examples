import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountSchema,
  AccountStatusSchema,
  AccountTaxSchema,
  AccountsClaimWebsiteResponseSchema,
  AccountsLinkRequestSchema,
  AccountsLinkResponseSchema,
  AccountsListResponseSchema,
  AccountstatusesListResponseSchema,
  AccounttaxListResponseSchema,
  DatafeedSchema,
  DatafeedStatusSchema,
  DatafeedsFetchNowResponseSchema,
  DatafeedsListResponseSchema,
  DatafeedstatusesListResponseSchema,
  LiaSettingsSchema,
  LiasettingsGetAccessibleGmbAccountsResponseSchema,
  LiasettingsListResponseSchema,
  LiasettingsRequestGmbAccessResponseSchema,
  LiasettingsRequestInventoryVerificationResponseSchema,
  LiasettingsSetInventoryVerificationContactResponseSchema,
  LiasettingsSetPosDataProviderResponseSchema,
  MerchantOrderReturnSchema,
  OrderSchema,
  OrderinvoicesCreateChargeInvoiceRequestSchema,
  OrderinvoicesCreateChargeInvoiceResponseSchema,
  OrderinvoicesCreateRefundInvoiceRequestSchema,
  OrderinvoicesCreateRefundInvoiceResponseSchema,
  OrderreportsListDisbursementsResponseSchema,
  OrderreportsListTransactionsResponseSchema,
  OrderreturnsListResponseSchema,
  OrdersAcknowledgeRequestSchema,
  OrdersAcknowledgeResponseSchema,
  OrdersAdvanceTestOrderResponseSchema,
  OrdersCancelLineItemRequestSchema,
  OrdersCancelLineItemResponseSchema,
  OrdersCancelRequestSchema,
  OrdersCancelResponseSchema,
  OrdersCancelTestOrderByCustomerRequestSchema,
  OrdersCancelTestOrderByCustomerResponseSchema,
  OrdersCreateTestOrderRequestSchema,
  OrdersCreateTestOrderResponseSchema,
  OrdersCreateTestReturnRequestSchema,
  OrdersCreateTestReturnResponseSchema,
  OrdersGetByMerchantOrderIdResponseSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  OrdersInStoreRefundLineItemRequestSchema,
  OrdersInStoreRefundLineItemResponseSchema,
  OrdersListResponseSchema,
  OrdersRefundRequestSchema,
  OrdersRefundResponseSchema,
  OrdersRejectReturnLineItemRequestSchema,
  OrdersRejectReturnLineItemResponseSchema,
  OrdersReturnLineItemRequestSchema,
  OrdersReturnLineItemResponseSchema,
  OrdersReturnRefundLineItemRequestSchema,
  OrdersReturnRefundLineItemResponseSchema,
  OrdersSetLineItemMetadataRequestSchema,
  OrdersSetLineItemMetadataResponseSchema,
  OrdersShipLineItemsRequestSchema,
  OrdersShipLineItemsResponseSchema,
  OrdersUpdateLineItemShippingDetailsRequestSchema,
  OrdersUpdateLineItemShippingDetailsResponseSchema,
  OrdersUpdateMerchantOrderIdRequestSchema,
  OrdersUpdateMerchantOrderIdResponseSchema,
  OrdersUpdateShipmentRequestSchema,
  OrdersUpdateShipmentResponseSchema,
  PosInventoryRequestSchema,
  PosInventoryResponseSchema,
  PosListResponseSchema,
  PosSaleRequestSchema,
  PosSaleResponseSchema,
  PosStoreSchema,
  ProductSchema,
  ProductStatusSchema,
  ProductsListResponseSchema,
  ProductstatusesListResponseSchema,
  ShippingSettingsSchema,
  ShippingsettingsGetSupportedCarriersResponseSchema,
  ShippingsettingsGetSupportedHolidaysResponseSchema,
  ShippingsettingsGetSupportedPickupServicesResponseSchema,
  ShippingsettingsListResponseSchema,
} from '../components'

export const merchantIdHandler = new Hono()
  .get(
    '/:merchantId/accounts',
    describeRoute({
      description: 'Lists the sub-accounts in your Merchant Center account.',
      operationId: 'content.accounts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/accounts',
    describeRoute({
      description: 'Creates a Merchant Center sub-account.',
      operationId: 'content.accounts.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/accounts/:accountId',
    describeRoute({
      description: 'Retrieves a Merchant Center account.',
      operationId: 'content.accounts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:merchantId/accounts/:accountId',
    describeRoute({
      description:
        'Updates a Merchant Center account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.accounts.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:merchantId/accounts/:accountId',
    describeRoute({
      description: 'Deletes a Merchant Center sub-account.',
      operationId: 'content.accounts.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/accounts/:accountId/claimwebsite',
    describeRoute({
      description: 'Claims the website of a Merchant Center sub-account.',
      operationId: 'content.accounts.claimwebsite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsClaimWebsiteResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        overwrite: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/accounts/:accountId/link',
    describeRoute({
      description:
        'Performs an action on a link between two Merchant Center accounts, namely accountId and linkedAccountId.',
      operationId: 'content.accounts.link',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountsLinkResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounts'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', AccountsLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/accountstatuses',
    describeRoute({
      description: 'Lists the statuses of the sub-accounts in your Merchant Center account.',
      operationId: 'content.accountstatuses.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountstatusesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accountstatuses'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/accountstatuses/:accountId',
    describeRoute({
      description:
        'Retrieves the status of a Merchant Center account. No itemLevelIssues are returned for multi-client accounts.',
      operationId: 'content.accountstatuses.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountStatusSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accountstatuses'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/accounttax',
    describeRoute({
      description: 'Lists the tax settings of the sub-accounts in your Merchant Center account.',
      operationId: 'content.accounttax.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccounttaxListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounttax'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/accounttax/:accountId',
    describeRoute({
      description: 'Retrieves the tax settings of the account.',
      operationId: 'content.accounttax.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTaxSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounttax'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:merchantId/accounttax/:accountId',
    describeRoute({
      description:
        'Updates the tax settings of the account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.accounttax.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTaxSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['accounttax'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', AccountTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/datafeeds',
    describeRoute({
      description: 'Lists the configurations for datafeeds in your Merchant Center account.',
      operationId: 'content.datafeeds.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeeds'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/datafeeds',
    describeRoute({
      description: 'Registers a datafeed configuration with your Merchant Center account.',
      operationId: 'content.datafeeds.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeeds'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', DatafeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/datafeeds/:datafeedId',
    describeRoute({
      description: 'Retrieves a datafeed configuration from your Merchant Center account.',
      operationId: 'content.datafeeds.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeeds'],
    }),
    validator('param', z.object({ merchantId: z.string(), datafeedId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:merchantId/datafeeds/:datafeedId',
    describeRoute({
      description:
        'Updates a datafeed configuration of your Merchant Center account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.datafeeds.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeeds'],
    }),
    validator('param', z.object({ merchantId: z.string(), datafeedId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', DatafeedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:merchantId/datafeeds/:datafeedId',
    describeRoute({
      description: 'Deletes a datafeed configuration from your Merchant Center account.',
      operationId: 'content.datafeeds.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeeds'],
    }),
    validator('param', z.object({ merchantId: z.string(), datafeedId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/datafeeds/:datafeedId/fetchNow',
    describeRoute({
      description:
        'Invokes a fetch for the datafeed in your Merchant Center account. If you need to call this method more than once per day, we recommend you use the Products service to update your product data.',
      operationId: 'content.datafeeds.fetchnow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedsFetchNowResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeeds'],
    }),
    validator('param', z.object({ merchantId: z.string(), datafeedId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/datafeedstatuses',
    describeRoute({
      description: 'Lists the statuses of the datafeeds in your Merchant Center account.',
      operationId: 'content.datafeedstatuses.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedstatusesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeedstatuses'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/datafeedstatuses/:datafeedId',
    describeRoute({
      description: 'Retrieves the status of a datafeed from your Merchant Center account.',
      operationId: 'content.datafeedstatuses.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatafeedStatusSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['datafeedstatuses'],
    }),
    validator('param', z.object({ merchantId: z.string(), datafeedId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/liasettings',
    describeRoute({
      description: 'Lists the LIA settings of the sub-accounts in your Merchant Center account.',
      operationId: 'content.liasettings.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiasettingsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/liasettings/:accountId',
    describeRoute({
      description: 'Retrieves the LIA settings of the account.',
      operationId: 'content.liasettings.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiaSettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:merchantId/liasettings/:accountId',
    describeRoute({
      description:
        'Updates the LIA settings of the account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.liasettings.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LiaSettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', LiaSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/liasettings/:accountId/accessiblegmbaccounts',
    describeRoute({
      description: 'Retrieves the list of accessible Google My Business accounts.',
      operationId: 'content.liasettings.getaccessiblegmbaccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(LiasettingsGetAccessibleGmbAccountsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/liasettings/:accountId/requestgmbaccess',
    describeRoute({
      description: 'Requests access to a specified Google My Business account.',
      operationId: 'content.liasettings.requestgmbaccess',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiasettingsRequestGmbAccessResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        gmbEmail: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/liasettings/:accountId/requestinventoryverification/:country',
    describeRoute({
      description: 'Requests inventory validation for the specified country.',
      operationId: 'content.liasettings.requestinventoryverification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(LiasettingsRequestInventoryVerificationResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator(
      'param',
      z.object({ merchantId: z.string(), accountId: z.string(), country: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/liasettings/:accountId/setinventoryverificationcontact',
    describeRoute({
      description: 'Sets the inventory verification contract for the specified country.',
      operationId: 'content.liasettings.setinventoryverificationcontact',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(LiasettingsSetInventoryVerificationContactResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string(),
        language: z.string(),
        contactName: z.string(),
        contactEmail: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/liasettings/:accountId/setposdataprovider',
    describeRoute({
      description: 'Sets the POS data provider for the specified country.',
      operationId: 'content.liasettings.setposdataprovider',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LiasettingsSetPosDataProviderResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['liasettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string(),
        posDataProviderId: z.string().exactOptional(),
        posExternalAccountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orderinvoices/:orderId/createChargeInvoice',
    describeRoute({
      description:
        'Creates a charge invoice for a shipment group, and triggers a charge capture for orderinvoice enabled orders.',
      operationId: 'content.orderinvoices.createchargeinvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(OrderinvoicesCreateChargeInvoiceResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orderinvoices'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrderinvoicesCreateChargeInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orderinvoices/:orderId/createRefundInvoice',
    describeRoute({
      description:
        'Creates a refund invoice for one or more shipment groups, and triggers a refund for orderinvoice enabled orders. This can only be used for line items that have previously been charged using `createChargeInvoice`. All amounts (except for the summary) are incremental with respect to the previous invoice.',
      operationId: 'content.orderinvoices.createrefundinvoice',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(OrderinvoicesCreateRefundInvoiceResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orderinvoices'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrderinvoicesCreateRefundInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/orderreports/disbursements',
    describeRoute({
      description: 'Retrieves a report for disbursements from your Merchant Center account.',
      operationId: 'content.orderreports.listdisbursements',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrderreportsListDisbursementsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orderreports'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        disbursementEndDate: z.string().exactOptional(),
        disbursementStartDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/orderreports/disbursements/:disbursementId/transactions',
    describeRoute({
      description:
        'Retrieves a list of transactions for a disbursement from your Merchant Center account.',
      operationId: 'content.orderreports.listtransactions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrderreportsListTransactionsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orderreports'],
    }),
    validator('param', z.object({ merchantId: z.string(), disbursementId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        transactionEndDate: z.string().exactOptional(),
        transactionStartDate: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/orderreturns',
    describeRoute({
      description: 'Lists order returns in your Merchant Center account.',
      operationId: 'content.orderreturns.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderreturnsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orderreturns'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createdEndDate: z.string().exactOptional(),
        createdStartDate: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.enum(['RETURN_CREATION_TIME_DESC', 'RETURN_CREATION_TIME_ASC']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/orderreturns/:returnId',
    describeRoute({
      description: 'Retrieves an order return from your Merchant Center account.',
      operationId: 'content.orderreturns.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MerchantOrderReturnSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orderreturns'],
    }),
    validator('param', z.object({ merchantId: z.string(), returnId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/orders',
    describeRoute({
      description: 'Lists the orders in your Merchant Center account.',
      operationId: 'content.orders.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acknowledged: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
        placedDateEnd: z.string().exactOptional(),
        placedDateStart: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'ACTIVE',
                'COMPLETED',
                'CANCELED',
                'IN_PROGRESS',
                'PENDING_SHIPMENT',
                'PARTIALLY_SHIPPED',
                'SHIPPED',
                'PARTIALLY_DELIVERED',
                'DELIVERED',
                'PARTIALLY_RETURNED',
                'RETURNED',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/orders/:orderId',
    describeRoute({
      description: 'Retrieves an order from your Merchant Center account.',
      operationId: 'content.orders.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/acknowledge',
    describeRoute({
      description: 'Marks an order as acknowledged.',
      operationId: 'content.orders.acknowledge',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersAcknowledgeResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersAcknowledgeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/cancel',
    describeRoute({
      description: 'Cancels all line items in an order, making a full refund.',
      operationId: 'content.orders.cancel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersCancelResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersCancelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/cancelLineItem',
    describeRoute({
      description: 'Cancels a line item, making a full refund.',
      operationId: 'content.orders.cancellineitem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersCancelLineItemResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersCancelLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/inStoreRefundLineItem',
    describeRoute({
      description:
        'Deprecated. Notifies that item return and refund was handled directly by merchant outside of Google payments processing (e.g. cash refund done in store). Note: We recommend calling the returnrefundlineitem method to refund in-store returns. We will issue the refund directly to the customer. This helps to prevent possible differences arising between merchant and Google transaction records. We also recommend having the point of sale system communicate with Google to ensure that customers do not receive a double refund by first refunding via Google then via an in-store return.',
      operationId: 'content.orders.instorerefundlineitem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersInStoreRefundLineItemResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersInStoreRefundLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/refund',
    describeRoute({
      description: 'Deprecated, please use returnRefundLineItem instead.',
      operationId: 'content.orders.refund',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersRefundResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersRefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/rejectReturnLineItem',
    describeRoute({
      description: 'Rejects return on an line item.',
      operationId: 'content.orders.rejectreturnlineitem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersRejectReturnLineItemResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersRejectReturnLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/returnLineItem',
    describeRoute({
      description: 'Returns a line item.',
      operationId: 'content.orders.returnlineitem',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersReturnLineItemResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersReturnLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/returnRefundLineItem',
    describeRoute({
      description:
        'Returns and refunds a line item. Note that this method can only be called on fully shipped orders. Please also note that the Orderreturns API is the preferred way to handle returns after you receive a return from a customer. You can use Orderreturns.list or Orderreturns.get to search for the return, and then use Orderreturns.processreturn to issue the refund. If the return cannot be found, then we recommend using this API to issue a refund.',
      operationId: 'content.orders.returnrefundlineitem',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersReturnRefundLineItemResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersReturnRefundLineItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/setLineItemMetadata',
    describeRoute({
      description:
        'Sets (or overrides if it already exists) merchant provided annotations in the form of key-value pairs. A common use case would be to supply us with additional structured information about a line item that cannot be provided via other methods. Submitted key-value pairs can be retrieved as part of the orders resource.',
      operationId: 'content.orders.setlineitemmetadata',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersSetLineItemMetadataResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersSetLineItemMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/shipLineItems',
    describeRoute({
      description: 'Marks line item(s) as shipped.',
      operationId: 'content.orders.shiplineitems',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersShipLineItemsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersShipLineItemsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/testreturn',
    describeRoute({
      description: 'Sandbox only. Creates a test return.',
      operationId: 'content.orders.createtestreturn',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersCreateTestReturnResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersCreateTestReturnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/updateLineItemShippingDetails',
    describeRoute({
      description: 'Updates ship by and delivery by dates for a line item.',
      operationId: 'content.orders.updatelineitemshippingdetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(OrdersUpdateLineItemShippingDetailsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersUpdateLineItemShippingDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/updateMerchantOrderId',
    describeRoute({
      description: 'Updates the merchant order ID for a given order.',
      operationId: 'content.orders.updatemerchantorderid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersUpdateMerchantOrderIdResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersUpdateMerchantOrderIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/orders/:orderId/updateShipment',
    describeRoute({
      description: "Updates a shipment's status, carrier, and/or tracking ID.",
      operationId: 'content.orders.updateshipment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrdersUpdateShipmentResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersUpdateShipmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/ordersbymerchantid/:merchantOrderId',
    describeRoute({
      description: 'Retrieves an order using merchant order ID.',
      operationId: 'content.orders.getbymerchantorderid',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersGetByMerchantOrderIdResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), merchantOrderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/pos/:targetMerchantId/inventory',
    describeRoute({
      description: 'Submit inventory for the given merchant.',
      operationId: 'content.pos.inventory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PosInventoryResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['pos'],
    }),
    validator('param', z.object({ merchantId: z.string(), targetMerchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PosInventoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/pos/:targetMerchantId/sale',
    describeRoute({
      description: 'Submit a sale event for the given merchant.',
      operationId: 'content.pos.sale',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PosSaleResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['pos'],
    }),
    validator('param', z.object({ merchantId: z.string(), targetMerchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PosSaleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/pos/:targetMerchantId/store',
    describeRoute({
      description: 'Lists the stores of the target merchant.',
      operationId: 'content.pos.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PosListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['pos'],
    }),
    validator('param', z.object({ merchantId: z.string(), targetMerchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/pos/:targetMerchantId/store',
    describeRoute({
      description: 'Creates a store for the given merchant.',
      operationId: 'content.pos.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PosStoreSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['pos'],
    }),
    validator('param', z.object({ merchantId: z.string(), targetMerchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', PosStoreSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/pos/:targetMerchantId/store/:storeCode',
    describeRoute({
      description: 'Retrieves information about the given store.',
      operationId: 'content.pos.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PosStoreSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['pos'],
    }),
    validator(
      'param',
      z.object({ merchantId: z.string(), targetMerchantId: z.string(), storeCode: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:merchantId/pos/:targetMerchantId/store/:storeCode',
    describeRoute({
      description: 'Deletes a store for the given merchant.',
      operationId: 'content.pos.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['pos'],
    }),
    validator(
      'param',
      z.object({ merchantId: z.string(), targetMerchantId: z.string(), storeCode: z.string() }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/products',
    describeRoute({
      description:
        'Lists the products in your Merchant Center account. The response might contain fewer items than specified by maxResults. Rely on nextPageToken to determine if there are more items to be requested.',
      operationId: 'content.products.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeInvalidInsertedItems: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/products',
    describeRoute({
      description:
        'Uploads a product to your Merchant Center account. If an item with the same channel, contentLanguage, offerId, and targetCountry already exists, this method updates that entry.',
      operationId: 'content.products.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', ProductSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/products/:productId',
    describeRoute({
      description: 'Retrieves a product from your Merchant Center account.',
      operationId: 'content.products.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', z.object({ merchantId: z.string(), productId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:merchantId/products/:productId',
    describeRoute({
      description: 'Deletes a product from your Merchant Center account.',
      operationId: 'content.products.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['products'],
    }),
    validator('param', z.object({ merchantId: z.string(), productId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/productstatuses',
    describeRoute({
      description: 'Lists the statuses of the products in your Merchant Center account.',
      operationId: 'content.productstatuses.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductstatusesListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['productstatuses'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAttributes: z.stringbool().exactOptional(),
        includeInvalidInsertedItems: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/productstatuses/:productId',
    describeRoute({
      description: 'Gets the status of a product from your Merchant Center account.',
      operationId: 'content.productstatuses.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProductStatusSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['productstatuses'],
    }),
    validator('param', z.object({ merchantId: z.string(), productId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAttributes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/shippingsettings',
    describeRoute({
      description:
        'Lists the shipping settings of the sub-accounts in your Merchant Center account.',
      operationId: 'content.shippingsettings.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShippingsettingsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['shippingsettings'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/shippingsettings/:accountId',
    describeRoute({
      description: 'Retrieves the shipping settings of the account.',
      operationId: 'content.shippingsettings.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShippingSettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['shippingsettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:merchantId/shippingsettings/:accountId',
    describeRoute({
      description:
        'Updates the shipping settings of the account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.shippingsettings.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShippingSettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['shippingsettings'],
    }),
    validator('param', z.object({ merchantId: z.string(), accountId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        dryRun: z.stringbool().exactOptional(),
      }),
    ),
    validator('json', ShippingSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/supportedCarriers',
    describeRoute({
      description: 'Retrieves supported carriers and carrier services for an account.',
      operationId: 'content.shippingsettings.getsupportedcarriers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ShippingsettingsGetSupportedCarriersResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['shippingsettings'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/supportedHolidays',
    describeRoute({
      description: 'Retrieves supported holidays for an account.',
      operationId: 'content.shippingsettings.getsupportedholidays',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ShippingsettingsGetSupportedHolidaysResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['shippingsettings'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/supportedPickupServices',
    describeRoute({
      description: 'Retrieves supported pickup services for an account.',
      operationId: 'content.shippingsettings.getsupportedpickupservices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ShippingsettingsGetSupportedPickupServicesResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['shippingsettings'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/testorders',
    describeRoute({
      description: 'Sandbox only. Creates a test order.',
      operationId: 'content.orders.createtestorder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersCreateTestOrderResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersCreateTestOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/testorders/:orderId/advance',
    describeRoute({
      description:
        'Sandbox only. Moves a test order from state "`inProgress`" to state "`pendingShipment`".',
      operationId: 'content.orders.advancetestorder',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersAdvanceTestOrderResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:merchantId/testorders/:orderId/cancelByCustomer',
    describeRoute({
      description: 'Sandbox only. Cancels a test order for customer-initiated cancellation.',
      operationId: 'content.orders.canceltestorderbycustomer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersCancelTestOrderByCustomerResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator('param', z.object({ merchantId: z.string(), orderId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', OrdersCancelTestOrderByCustomerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:merchantId/testordertemplates/:templateName',
    describeRoute({
      description:
        'Sandbox only. Retrieves an order template that can be used to quickly create a new order in sandbox.',
      operationId: 'content.orders.gettestordertemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrdersGetTestOrderTemplateResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['orders'],
    }),
    validator(
      'param',
      z.object({
        merchantId: z.string(),
        templateName: z.enum(['TEMPLATE1', 'TEMPLATE2', 'TEMPLATE1A', 'TEMPLATE1B', 'TEMPLATE3']),
      }),
    ),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        country: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
