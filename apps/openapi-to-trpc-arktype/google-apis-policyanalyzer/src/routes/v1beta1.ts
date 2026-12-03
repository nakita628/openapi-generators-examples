import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema } from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ParentActivitiesQuery: t.procedure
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
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
