import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema,
  GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountReportsSearch: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
        'startDate.day?': 'number.integer',
        'startDate.month?': 'number.integer',
        'startDate.year?': 'number.integer',
      }),
    )
    .output(GoogleAdsHomeservicesLocalservicesV1SearchAccountReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DetailedLeadReportsSearch: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
        'startDate.day?': 'number.integer',
        'startDate.month?': 'number.integer',
        'startDate.year?': 'number.integer',
      }),
    )
    .output(GoogleAdsHomeservicesLocalservicesV1SearchDetailedLeadReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
