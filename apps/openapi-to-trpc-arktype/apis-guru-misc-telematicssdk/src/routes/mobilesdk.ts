import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mobilesdkRouter = t.router({
  getMobilesdkStageTrackGetTrackV1: t.procedure
    .input(type({ 'trackToken?': 'string' }))
    .output(
      type({
        'Result?': type({
          'Code?': 'number',
          'Track?': type({
            'AccelerationCount?': 'number',
            'AddressEnd?': 'string',
            'AddressFinishParts?': type({
              'City?': 'string',
              'CountryCode?': 'string',
              'District?': 'string',
              'House?': 'string',
              'PostalCode?': 'string',
              'Street?': 'string',
            }),
            'AddressStart?': 'string',
            'AddressStartParts?': type({
              'City?': 'string',
              'CountryCode?': 'string',
              'District?': 'string',
              'House?': 'string',
              'PostalCode?': 'string',
              'Street?': 'string',
            }),
            'BeaconId?': 'number',
            'CityFinish?': 'string',
            'CityStart?': 'string',
            'DecelerationCount?': 'number',
            'Distance?': 'number',
            'DrivingTips?': 'string',
            'Duration?': 'number',
            'EcoScore?': 'number',
            'EcoScoreBrakes?': 'number',
            'EcoScoreDepreciation?': 'number',
            'EcoScoreFuel?': 'number',
            'EcoScoreTyres?': 'number',
            'EndDate?': 'string',
            'HighOverSpeedMileage?': 'number',
            'MidOverSpeedMileage?': 'number',
            'OriginChanged?': 'boolean',
            'PhoneUsage?': 'number',
            'Points?': type(
              type({
                'AlertType?': 'string',
                'AlertValue?': 'number',
                'Cornering?': 'boolean',
                'Course?': 'number',
                'Height?': 'number',
                'Id?': 'number',
                'Lateral?': 'number',
                'Latitude?': 'number',
                'Longitude?': 'number',
                'MidSpeed?': 'number',
                'Number?': 'number',
                'PhoneUsage?': 'boolean',
                'PointDate?': 'string',
                'Speed?': 'number',
                'SpeedLimit?': 'number',
                'SpeedType?': 'string',
                'TotalMeters?': 'number',
                'Yaw?': 'number',
              }),
            ).array(),
            'Rating?': 'number',
            'Rating100?': 'number',
            'RatingAcceleration?': 'number',
            'RatingAcceleration100?': 'number',
            'RatingBraking?': 'number',
            'RatingBraking100?': 'number',
            'RatingCornering?': 'number',
            'RatingCornering100?': 'number',
            'RatingPhoneDistraction100?': 'number',
            'RatingPhoneUsage?': 'number',
            'RatingSpeeding?': 'number',
            'RatingSpeeding100?': 'number',
            'RatingTimeOfDay?': 'number',
            'ShareType?': 'string',
            'StartDate?': 'string',
            'Status?': 'string',
            'TrackOriginCode?': 'string',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
