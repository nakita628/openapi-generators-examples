import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
  GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v0Router = t.router({
  getV0CustomersCustomerIdCustomColumns: t.procedure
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
        customerId: 'string',
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0CustomersCustomerIdSearchAds360Search: t.procedure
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
        customerId: 'string',
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
        ),
        'pageToken?': type('string').describe(
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
        ),
        'query?': type('string').describe('Required. The query string.'),
        'returnTotalResultsCount?': type('boolean').describe(
          'If true, the total number of results that match the query ignoring the LIMIT clause will be included in the response. Default is false.',
        ),
        'summaryRowSetting?': type(
          "'UNSPECIFIED' | 'UNKNOWN' | 'NO_SUMMARY_ROW' | 'SUMMARY_ROW_WITH_RESULTS' | 'SUMMARY_ROW_ONLY'",
        ).describe(
          'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
        ),
        'validateOnly?': type('boolean').describe(
          'If true, the request is validated but not executed.',
        ),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0CustomersCustomerIdSearchAds360SearchStream: t.procedure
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
        customerId: 'string',
        'batchSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The number of rows that are returned in each stream response batch. When too large batch is requested, the server may decide to further limit the number of returned rows.',
        ),
        'query?': type('string').describe('Required. The query string.'),
        'summaryRowSetting?': type(
          "'UNSPECIFIED' | 'UNKNOWN' | 'NO_SUMMARY_ROW' | 'SUMMARY_ROW_WITH_RESULTS' | 'SUMMARY_ROW_ONLY'",
        ).describe(
          'Determines whether a summary row will be returned. By default, summary row is not returned. If requested, the summary row will be sent in a response by itself after all other query results are returned.',
        ),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV0SearchAds360FieldsSearch: t.procedure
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
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Number of elements to retrieve in a single page. When too large a page is requested, the server may decide to further limit the number of returned resources.',
        ),
        'pageToken?': type('string').describe(
          'Token of the page to retrieve. If not specified, the first page of results will be returned. Use the value obtained from `next_page_token` in the previous response in order to request the next page of results.',
        ),
        'query?': type('string').describe('Required. The query string.'),
      }),
    )
    .output(GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV0ResourceName: t.procedure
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
    .output(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
