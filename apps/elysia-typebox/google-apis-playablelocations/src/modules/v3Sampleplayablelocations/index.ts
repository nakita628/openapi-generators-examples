import { Elysia } from 'elysia'
import {
  GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
  GoogleMapsPlayablelocationsV3SampleCriterionSchema,
  GoogleMapsPlayablelocationsV3SampleFilterSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema,
  GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
  GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema,
  GoogleTypeLatLngSchema,
} from '../../components/schemas'
import { V3SampleplayablelocationsModel } from './model'

export const v3Sampleplayablelocations = new Elysia()
  .model({
    GoogleMapsPlayablelocationsV3SampleAreaFilter:
      GoogleMapsPlayablelocationsV3SampleAreaFilterSchema,
    GoogleMapsPlayablelocationsV3SampleCriterion:
      GoogleMapsPlayablelocationsV3SampleCriterionSchema,
    GoogleMapsPlayablelocationsV3SampleFilter: GoogleMapsPlayablelocationsV3SampleFilterSchema,
    GoogleMapsPlayablelocationsV3SamplePlayableLocation:
      GoogleMapsPlayablelocationsV3SamplePlayableLocationSchema,
    GoogleMapsPlayablelocationsV3SamplePlayableLocationList:
      GoogleMapsPlayablelocationsV3SamplePlayableLocationListSchema,
    GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequest:
      GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequestSchema,
    GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponse:
      GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponseSchema,
    GoogleMapsPlayablelocationsV3SampleSpacingOptions:
      GoogleMapsPlayablelocationsV3SampleSpacingOptionsSchema,
    GoogleTypeLatLng: GoogleTypeLatLngSchema,
  })
  .post('/v3:samplePlayableLocations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3SampleplayablelocationsModel.playablelocationsSamplePlayableLocationsQuery,
    body: 'GoogleMapsPlayablelocationsV3SamplePlayableLocationsRequest',
    response: { 200: 'GoogleMapsPlayablelocationsV3SamplePlayableLocationsResponse' },
    detail: {
      tags: ['v3'],
      description:
        'Returns a set of playable locations that lie within a specified area, that satisfy optional filter criteria. Note: Identical `SamplePlayableLocations` requests can return different results as the state of the world changes over time.',
      operationId: 'playablelocations.samplePlayableLocations',
    },
  })
