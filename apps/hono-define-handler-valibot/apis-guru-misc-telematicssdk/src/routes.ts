import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getMobilesdkStageTrackGetTrackV1Handler = defineHandler({
  query: v.partial(v.object({ trackToken: v.pipe(v.string(), v.metadata({ examples: [''] })) })),
  response: v.partial(
    v.object({
      Result: v.partial(
        v.object({
          Code: v.pipe(v.number(), v.metadata({ examples: [200] })),
          Track: v.partial(
            v.object({
              AccelerationCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
              AddressEnd: v.pipe(
                v.string(),
                v.metadata({ examples: ['<street>, <city>, <Country>'] }),
              ),
              AddressFinishParts: v.partial(
                v.object({
                  City: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  CountryCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  District: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  House: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  PostalCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  Street: v.pipe(v.string(), v.metadata({ examples: [''] })),
                }),
              ),
              AddressStart: v.pipe(
                v.string(),
                v.metadata({ examples: ['<street>, <city>, <Country>'] }),
              ),
              AddressStartParts: v.partial(
                v.object({
                  City: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  CountryCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  District: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  House: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  PostalCode: v.pipe(v.string(), v.metadata({ examples: [''] })),
                  Street: v.pipe(v.string(), v.metadata({ examples: [''] })),
                }),
              ),
              BeaconId: v.pipe(v.number(), v.metadata({ examples: [0] })),
              CityFinish: v.pipe(v.string(), v.metadata({ examples: ['Podgorica'] })),
              CityStart: v.pipe(v.string(), v.metadata({ examples: ['Podgorica'] })),
              DecelerationCount: v.pipe(v.number(), v.metadata({ examples: [1] })),
              Distance: v.pipe(v.number(), v.metadata({ examples: [2.215] })),
              DrivingTips: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'Why you have rating 40 on this trip:\r\n- Rapid Acceleration - 2.73 m/ss, time 13:37:07, speed 43 km/h\r\n- Harsh Braking - -3.76 m/ss, time 13:39:48, speed 54 km/h',
                  ],
                }),
              ),
              Duration: v.pipe(v.number(), v.metadata({ examples: [5.9] })),
              EcoScore: v.pipe(v.number(), v.metadata({ examples: [91] })),
              EcoScoreBrakes: v.pipe(v.number(), v.metadata({ examples: [100] })),
              EcoScoreDepreciation: v.pipe(v.number(), v.metadata({ examples: [100] })),
              EcoScoreFuel: v.pipe(v.number(), v.metadata({ examples: [86] })),
              EcoScoreTyres: v.pipe(v.number(), v.metadata({ examples: [100] })),
              EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-02-27T13:42:48+01:00'] })),
              HighOverSpeedMileage: v.pipe(v.number(), v.metadata({ examples: [0] })),
              MidOverSpeedMileage: v.pipe(v.number(), v.metadata({ examples: [0] })),
              OriginChanged: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              PhoneUsage: v.pipe(v.number(), v.metadata({ examples: [0] })),
              Points: v.array(
                v.partial(
                  v.object({
                    AlertType: v.pipe(v.string(), v.metadata({ examples: [''] })),
                    AlertValue: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    Cornering: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    Course: v.pipe(v.number(), v.metadata({ examples: [64.7411117553711] })),
                    Height: v.pipe(v.number(), v.metadata({ examples: [47042] })),
                    Id: v.pipe(v.number(), v.metadata({ examples: [5562646835] })),
                    Lateral: v.pipe(v.number(), v.metadata({ examples: [0] })),
                    Latitude: v.pipe(v.number(), v.metadata({ examples: [42.42971] })),
                    Longitude: v.pipe(v.number(), v.metadata({ examples: [19.26057] })),
                    MidSpeed: v.pipe(v.number(), v.metadata({ examples: [1.8899999856948853] })),
                    Number: v.pipe(v.number(), v.metadata({ examples: [23] })),
                    PhoneUsage: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    PointDate: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2021-02-27T13:36:53+01:00'] }),
                    ),
                    Speed: v.pipe(v.number(), v.metadata({ examples: [6.803999900817871] })),
                    SpeedLimit: v.pipe(v.number(), v.metadata({ examples: [50] })),
                    SpeedType: v.pipe(v.string(), v.metadata({ examples: ['norm'] })),
                    TotalMeters: v.pipe(v.number(), v.metadata({ examples: [70.55370791973205] })),
                    Yaw: v.pipe(v.number(), v.metadata({ examples: [-3.707047985186452] })),
                  }),
                ),
              ),
              Rating: v.pipe(v.number(), v.metadata({ examples: [2] })),
              Rating100: v.pipe(v.number(), v.metadata({ examples: [56] })),
              RatingAcceleration: v.pipe(v.number(), v.metadata({ examples: [1] })),
              RatingAcceleration100: v.pipe(v.number(), v.metadata({ examples: [40] })),
              RatingBraking: v.pipe(v.number(), v.metadata({ examples: [1] })),
              RatingBraking100: v.pipe(v.number(), v.metadata({ examples: [40] })),
              RatingCornering: v.pipe(v.number(), v.metadata({ examples: [5] })),
              RatingCornering100: v.pipe(v.number(), v.metadata({ examples: [100] })),
              RatingPhoneDistraction100: v.pipe(v.number(), v.metadata({ examples: [100] })),
              RatingPhoneUsage: v.pipe(v.number(), v.metadata({ examples: [5] })),
              RatingSpeeding: v.pipe(v.number(), v.metadata({ examples: [5] })),
              RatingSpeeding100: v.pipe(v.number(), v.metadata({ examples: [100] })),
              RatingTimeOfDay: v.pipe(v.number(), v.metadata({ examples: [5] })),
              ShareType: v.pipe(v.string(), v.metadata({ examples: ['NotShared'] })),
              StartDate: v.pipe(
                v.string(),
                v.metadata({ examples: ['2021-02-27T13:36:54+01:00'] }),
              ),
              Status: v.pipe(v.string(), v.metadata({ examples: ['Active'] })),
              TrackOriginCode: v.pipe(v.string(), v.metadata({ examples: ['OriginalDriver'] })),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getStatisticsV1ScoringsConsolidatedHandler = defineHandler({
  query: v.partial(
    v.object({
      DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17T01:04:22.840Z'] })),
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18T01:04:22.840Z'] })),
      Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1ScoringsConsolidatedDailyHandler = defineHandler({
  query: v.partial(
    v.object({
      DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17T01:04:22.840Z'] })),
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18T01:04:22.840Z'] })),
      Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
  response: v.partial(
    v.object({
      Errors: v.array(v.any()),
      Result: v.array(
        v.partial(
          v.object({
            AccelerationScore: v.pipe(v.number(), v.metadata({ examples: [81.34408602150538] })),
            AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            BrakingScore: v.pipe(v.number(), v.metadata({ examples: [79.12903225806451] })),
            CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            CorneringScore: v.pipe(v.number(), v.metadata({ examples: [94.17204301075267] })),
            DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
            DistractedScore: v.pipe(v.number(), v.metadata({ examples: [79.53763440860214] })),
            InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            OverallScore: v.pipe(v.number(), v.metadata({ examples: [78.88172043010752] })),
            ReportDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17T00:00:00'] })),
            SpeedingScore: v.pipe(v.number(), v.metadata({ examples: [74.20430107526882] })),
          }),
        ),
      ),
      Status: v.pipe(v.number(), v.metadata({ examples: [200] })),
      Title: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1ScoringsIndividualIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-30'] })),
    }),
  ),
  response: v.partial(
    v.object({
      Errors: v.array(v.any()),
      Result: v.partial(
        v.object({
          AccelerationScore: v.pipe(v.number(), v.metadata({ examples: [79.9375] })),
          AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          BrakingScore: v.pipe(v.number(), v.metadata({ examples: [76.375] })),
          CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          CorneringScore: v.pipe(v.number(), v.metadata({ examples: [96.625] })),
          DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
          DistractedScore: v.pipe(v.number(), v.metadata({ examples: [94.0625] })),
          InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          OverallScore: v.pipe(v.number(), v.metadata({ examples: [84.3125] })),
          SpeedingScore: v.pipe(v.number(), v.metadata({ examples: [91.875] })),
        }),
      ),
      Status: v.pipe(v.number(), v.metadata({ examples: [200] })),
      Title: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1ScoringsIndividualDailyHandler = defineHandler({
  query: v.partial(
    v.object({
      Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-20'] })),
    }),
  ),
  response: v.partial(
    v.object({
      Errors: v.array(v.any()),
      Result: v.array(
        v.partial(
          v.object({
            AccelerationScore: v.pipe(v.number(), v.metadata({ examples: [53] })),
            AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            BrakingScore: v.pipe(v.number(), v.metadata({ examples: [100] })),
            CalcDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T00:00:00'] })),
            CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            CorneringScore: v.pipe(v.number(), v.metadata({ examples: [100] })),
            DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
            DistractedScore: v.pipe(v.number(), v.metadata({ examples: [100] })),
            InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            OverallScore: v.pipe(v.number(), v.metadata({ examples: [87] })),
            SpeedingScore: v.pipe(v.number(), v.metadata({ examples: [90] })),
          }),
        ),
      ),
      Status: v.pipe(v.number(), v.metadata({ examples: [200] })),
      Title: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1StatisticsConsolidatedHandler = defineHandler({
  query: v.partial(
    v.object({
      DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18'] })),
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-03-18'] })),
      Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1StatisticsConsolidatedDailyHandler = defineHandler({
  query: v.partial(
    v.object({
      DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
      StartDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-17'] })),
      EndDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-18'] })),
      Tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
      CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1StatisticsIndividualIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-30'] })),
    }),
  ),
  response: v.partial(
    v.object({
      Errors: v.array(v.any()),
      Result: v.partial(
        v.object({
          AccelerationCount: v.pipe(v.number(), v.metadata({ examples: [9] })),
          AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          AverageSpeedKmh: v.pipe(v.number(), v.metadata({ examples: [49.581539514805385] })),
          AverageSpeedMileh: v.pipe(v.number(), v.metadata({ examples: [30.80996865450006] })),
          BreakingCount: v.pipe(v.number(), v.metadata({ examples: [10] })),
          CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          CorneringCount: v.pipe(v.number(), v.metadata({ examples: [4] })),
          DayDrivingTime: v.pipe(v.number(), v.metadata({ examples: [189.4333329200745] })),
          DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
          DriverTripsCount: v.pipe(v.number(), v.metadata({ examples: [8] })),
          DrivingTime: v.pipe(v.number(), v.metadata({ examples: [302.45000000000005] })),
          InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          MaxSpeedKmh: v.pipe(v.number(), v.metadata({ examples: [184.2121734619141] })),
          MaxSpeedMileh: v.pipe(v.number(), v.metadata({ examples: [114.4694445892334] })),
          MileageKm: v.pipe(v.number(), v.metadata({ examples: [252.6] })),
          MileageMile: v.pipe(v.number(), v.metadata({ examples: [156.96563999999998] })),
          NightDrivingTime: v.pipe(v.number(), v.metadata({ examples: [0] })),
          OtherTripsCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
          PhoneUsageDistanceKm: v.pipe(v.number(), v.metadata({ examples: [6.418] })),
          PhoneUsageDistanceMile: v.pipe(v.number(), v.metadata({ examples: [3.9881452] })),
          PhoneUsageDurationMin: v.pipe(v.number(), v.metadata({ examples: [6.566666666666666] })),
          PhoneUsageOverSpeedDistanceKm: v.pipe(v.number(), v.metadata({ examples: [0.268] })),
          PhoneUsageOverSpeedDistanceMile: v.pipe(
            v.number(),
            v.metadata({ examples: [0.1665352] }),
          ),
          PhoneUsageOverSpeedDurationMin: v.pipe(
            v.number(),
            v.metadata({ examples: [0.18333333333333332] }),
          ),
          RushHoursDrivingTime: v.pipe(v.number(), v.metadata({ examples: [115.13333320617676] })),
          TotalSpeedingKm: v.pipe(v.number(), v.metadata({ examples: [68.81] })),
          TotalSpeedingMile: v.pipe(v.number(), v.metadata({ examples: [42.758534] })),
          TripsCount: v.pipe(v.number(), v.metadata({ examples: [8] })),
        }),
      ),
      Status: v.pipe(v.number(), v.metadata({ examples: [200] })),
      Title: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})

export const getStatisticsV1StatisticsIndividualDailyIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      startDate: v.pipe(v.string(), v.metadata({ examples: ['2021-03-30'] })),
      endDate: v.pipe(v.string(), v.metadata({ examples: ['2021-03-30'] })),
    }),
  ),
  response: v.partial(
    v.object({
      Errors: v.array(v.any()),
      Result: v.array(
        v.partial(
          v.object({
            AccelerationCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
            AppId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            AverageSpeedKmh: v.pipe(v.number(), v.metadata({ examples: [31.62167150248652] })),
            AverageSpeedMileh: v.pipe(v.number(), v.metadata({ examples: [19.649706671645124] })),
            BreakingCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
            CompanyId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            CorneringCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
            DayDrivingTime: v.pipe(v.number(), v.metadata({ examples: [2.1500000953674316] })),
            DeviceToken: v.pipe(v.string(), v.metadata({ examples: [''] })),
            DriverTripsCount: v.pipe(v.number(), v.metadata({ examples: [1] })),
            DrivingTime: v.pipe(v.number(), v.metadata({ examples: [2.1333333333333333] })),
            InstanceId: v.pipe(v.string(), v.metadata({ examples: [''] })),
            MaxSpeedKmh: v.pipe(v.number(), v.metadata({ examples: [52.30799865722656] })),
            MaxSpeedMileh: v.pipe(v.number(), v.metadata({ examples: [32.504190365600586] })),
            MileageKm: v.pipe(v.number(), v.metadata({ examples: [1.079] })),
            MileageMile: v.pipe(v.number(), v.metadata({ examples: [0.6704905999999999] })),
            NightDrivingTime: v.pipe(v.number(), v.metadata({ examples: [0] })),
            OtherTripsCount: v.pipe(v.number(), v.metadata({ examples: [0] })),
            PhoneUsageDistanceKm: v.pipe(v.number(), v.metadata({ examples: [0] })),
            PhoneUsageDistanceMile: v.pipe(v.number(), v.metadata({ examples: [0] })),
            PhoneUsageDurationMin: v.pipe(v.number(), v.metadata({ examples: [0] })),
            PhoneUsageOverSpeedDistanceKm: v.pipe(v.number(), v.metadata({ examples: [0] })),
            PhoneUsageOverSpeedDistanceMile: v.pipe(v.number(), v.metadata({ examples: [0] })),
            PhoneUsageOverSpeedDurationMin: v.pipe(v.number(), v.metadata({ examples: [0] })),
            ReportDate: v.pipe(v.string(), v.metadata({ examples: ['2021-01-13T00:00:00'] })),
            RushHoursDrivingTime: v.pipe(v.number(), v.metadata({ examples: [0] })),
            TotalSpeedingKm: v.pipe(v.number(), v.metadata({ examples: [0.138] })),
            TotalSpeedingMile: v.pipe(v.number(), v.metadata({ examples: [0.0857532] })),
            TripsCount: v.pipe(v.number(), v.metadata({ examples: [1] })),
          }),
        ),
      ),
      Status: v.pipe(v.number(), v.metadata({ examples: [200] })),
      Title: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
})
