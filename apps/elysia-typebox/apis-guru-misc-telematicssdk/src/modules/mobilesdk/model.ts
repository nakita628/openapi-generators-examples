import { t, type UnwrapSchema } from 'elysia'

export const MobilesdkModel = {
  tripsTripDetailsQuery: t.Object({ trackToken: t.Optional(t.String({ example: '' })) }),
  tripsTripDetailsResponse200: t.Object({
    Result: t.Optional(
      t.Object({
        Code: t.Optional(t.Number({ example: 200 })),
        Track: t.Optional(
          t.Object({
            AccelerationCount: t.Optional(t.Number({ example: 0 })),
            AddressEnd: t.Optional(t.String({ example: '<street>, <city>, <Country>' })),
            AddressFinishParts: t.Optional(
              t.Object({
                City: t.Optional(t.String({ example: '' })),
                CountryCode: t.Optional(t.String({ example: '' })),
                District: t.Optional(t.String({ example: '' })),
                House: t.Optional(t.String({ example: '' })),
                PostalCode: t.Optional(t.String({ example: '' })),
                Street: t.Optional(t.String({ example: '' })),
              }),
            ),
            AddressStart: t.Optional(t.String({ example: '<street>, <city>, <Country>' })),
            AddressStartParts: t.Optional(
              t.Object({
                City: t.Optional(t.String({ example: '' })),
                CountryCode: t.Optional(t.String({ example: '' })),
                District: t.Optional(t.String({ example: '' })),
                House: t.Optional(t.String({ example: '' })),
                PostalCode: t.Optional(t.String({ example: '' })),
                Street: t.Optional(t.String({ example: '' })),
              }),
            ),
            BeaconId: t.Optional(t.Number({ example: 0 })),
            CityFinish: t.Optional(t.String({ example: 'Podgorica' })),
            CityStart: t.Optional(t.String({ example: 'Podgorica' })),
            DecelerationCount: t.Optional(t.Number({ example: 1 })),
            Distance: t.Optional(t.Number({ example: 2.215 })),
            DrivingTips: t.Optional(
              t.String({
                example:
                  'Why you have rating 40 on this trip:\r\n- Rapid Acceleration - 2.73 m/ss, time 13:37:07, speed 43 km/h\r\n- Harsh Braking - -3.76 m/ss, time 13:39:48, speed 54 km/h',
              }),
            ),
            Duration: t.Optional(t.Number({ example: 5.9 })),
            EcoScore: t.Optional(t.Number({ example: 91 })),
            EcoScoreBrakes: t.Optional(t.Number({ example: 100 })),
            EcoScoreDepreciation: t.Optional(t.Number({ example: 100 })),
            EcoScoreFuel: t.Optional(t.Number({ example: 86 })),
            EcoScoreTyres: t.Optional(t.Number({ example: 100 })),
            EndDate: t.Optional(t.String({ example: '2021-02-27T13:42:48+01:00' })),
            HighOverSpeedMileage: t.Optional(t.Number({ example: 0 })),
            MidOverSpeedMileage: t.Optional(t.Number({ example: 0 })),
            OriginChanged: t.Optional(t.Boolean({ example: false })),
            PhoneUsage: t.Optional(t.Number({ example: 0 })),
            Points: t.Optional(
              t.Array(
                t.Object({
                  AlertType: t.Optional(t.String({ example: '' })),
                  AlertValue: t.Optional(t.Number({ example: 0 })),
                  Cornering: t.Optional(t.Boolean({ example: false })),
                  Course: t.Optional(t.Number({ example: 64.7411117553711 })),
                  Height: t.Optional(t.Number({ example: 47042 })),
                  Id: t.Optional(t.Number({ example: 5562646835 })),
                  Lateral: t.Optional(t.Number({ example: 0 })),
                  Latitude: t.Optional(t.Number({ example: 42.42971 })),
                  Longitude: t.Optional(t.Number({ example: 19.26057 })),
                  MidSpeed: t.Optional(t.Number({ example: 1.8899999856948853 })),
                  Number: t.Optional(t.Number({ example: 23 })),
                  PhoneUsage: t.Optional(t.Boolean({ example: false })),
                  PointDate: t.Optional(t.String({ example: '2021-02-27T13:36:53+01:00' })),
                  Speed: t.Optional(t.Number({ example: 6.803999900817871 })),
                  SpeedLimit: t.Optional(t.Number({ example: 50 })),
                  SpeedType: t.Optional(t.String({ example: 'norm' })),
                  TotalMeters: t.Optional(t.Number({ example: 70.55370791973205 })),
                  Yaw: t.Optional(t.Number({ example: -3.707047985186452 })),
                }),
              ),
            ),
            Rating: t.Optional(t.Number({ example: 2 })),
            Rating100: t.Optional(t.Number({ example: 56 })),
            RatingAcceleration: t.Optional(t.Number({ example: 1 })),
            RatingAcceleration100: t.Optional(t.Number({ example: 40 })),
            RatingBraking: t.Optional(t.Number({ example: 1 })),
            RatingBraking100: t.Optional(t.Number({ example: 40 })),
            RatingCornering: t.Optional(t.Number({ example: 5 })),
            RatingCornering100: t.Optional(t.Number({ example: 100 })),
            RatingPhoneDistraction100: t.Optional(t.Number({ example: 100 })),
            RatingPhoneUsage: t.Optional(t.Number({ example: 5 })),
            RatingSpeeding: t.Optional(t.Number({ example: 5 })),
            RatingSpeeding100: t.Optional(t.Number({ example: 100 })),
            RatingTimeOfDay: t.Optional(t.Number({ example: 5 })),
            ShareType: t.Optional(t.String({ example: 'NotShared' })),
            StartDate: t.Optional(t.String({ example: '2021-02-27T13:36:54+01:00' })),
            Status: t.Optional(t.String({ example: 'Active' })),
            TrackOriginCode: t.Optional(t.String({ example: 'OriginalDriver' })),
          }),
        ),
      }),
    ),
  }),
} as const

export type MobilesdkModel = {
  [k in keyof typeof MobilesdkModel]: UnwrapSchema<(typeof MobilesdkModel)[k]>
}
