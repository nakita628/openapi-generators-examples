import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ResourceCatalogsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceProductsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceVersionsSearch: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'query?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
