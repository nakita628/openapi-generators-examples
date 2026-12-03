import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1IamTroubleshoot: t.procedure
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
        'accessTuple?': GoogleCloudPolicytroubleshooterV1AccessTupleSchema.describe(
          'The information to use for checking whether a principal has a permission for a resource.',
        ),
      }),
    )
    .output(GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
