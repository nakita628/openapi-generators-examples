import { Elysia } from 'elysia'
import {
  GoogleMapsPlayablelocationsV3ImpressionSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema,
  GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../../components/schemas'
import { V3LogimpressionsModel } from './model'

export const v3Logimpressions = new Elysia()
  .model({
    GoogleMapsPlayablelocationsV3Impression: GoogleMapsPlayablelocationsV3ImpressionSchema,
    GoogleMapsPlayablelocationsV3LogImpressionsRequest:
      GoogleMapsPlayablelocationsV3LogImpressionsRequestSchema,
    GoogleMapsPlayablelocationsV3LogImpressionsResponse:
      GoogleMapsPlayablelocationsV3LogImpressionsResponseSchema,
    GoogleMapsUnityClientInfo: GoogleMapsUnityClientInfoSchema,
  })
  .post('/v3:logImpressions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3LogimpressionsModel.playablelocationsLogImpressionsQuery,
    body: 'GoogleMapsPlayablelocationsV3LogImpressionsRequest',
    response: { 200: 'GoogleMapsPlayablelocationsV3LogImpressionsResponse' },
    detail: {
      tags: ['v3'],
      description:
        'Logs new events when playable locations are displayed, and when they are interacted with. Impressions are not partially saved; either all impressions are saved and this request succeeds, or no impressions are saved, and this request fails.',
      operationId: 'playablelocations.logImpressions',
    },
  })
