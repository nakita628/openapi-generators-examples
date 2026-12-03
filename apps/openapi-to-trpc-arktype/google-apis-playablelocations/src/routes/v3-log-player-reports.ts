import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../components'

const t = initTRPC.create()

export const v3LogPlayerReportsRouter = t.router({
  postV3LogPlayerReports: t.procedure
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
          'Required. Information about the client device (for example, device model and operating system).',
        ),
        'playerReports?': type(GoogleMapsPlayablelocationsV3PlayerReportSchema)
          .array()
          .describe(
            'Required. Player reports. The maximum number of player reports that you can log at once is 50.',
          ),
        'requestId?': type('string').describe(
          'Required. A string that uniquely identifies the log player reports request. This allows you to detect duplicate requests. We recommend that you use UUIDs for this value. The value must not exceed 50 characters. You should reuse the `request_id` only when retrying a request in the case of a failure. In that case, the request must be identical to the one that failed.',
        ),
      }),
    )
    .output(GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
