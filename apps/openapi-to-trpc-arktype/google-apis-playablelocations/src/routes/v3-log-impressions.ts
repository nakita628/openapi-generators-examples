import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleMapsPlayablelocationsV3ImpressionSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v3LogImpressionsRouter = t.router({
  postV3LogImpressions: t.procedure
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
        'clientInfo?': GoogleMapsUnityClientInfoSchema.describe(
          'Required. Information about the client device. For example, device model and operating system.',
        ),
        'impressions?': type(GoogleMapsPlayablelocationsV3ImpressionSchema)
          .array()
          .describe(
            'Required. Impression event details. The maximum number of impression reports that you can log at once is 50.',
          ),
        'requestId?': type('string').describe(
          'Required. A string that uniquely identifies the log impressions request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in case of failure. In this case, the request must be identical to the one that failed.',
        ),
      }),
    )
    .output(GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
