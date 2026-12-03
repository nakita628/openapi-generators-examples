import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v3SamplePlayableLocationsRouter = t.router({
  postV3SamplePlayableLocations: t.procedure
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
        'areaFilter?': GoogleMapsPlayablelocationsV3SampleAreaFilterSchema.describe(
          'Required. Specifies the area to search within for playable locations.',
        ),
        'criteria?': type(GoogleMapsPlayablelocationsV3SampleCriterionSchema)
          .array()
          .describe(
            'Required. Specifies one or more (up to 5) criteria for filtering the returned playable locations.',
          ),
      }),
    )
    .output(GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
