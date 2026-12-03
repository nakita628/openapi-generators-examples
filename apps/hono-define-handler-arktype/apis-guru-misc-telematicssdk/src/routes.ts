import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getMobilesdkStageTrackGetTrackV1Handler = defineHandler({
  query: { '~standard': type({ 'trackToken?': 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getStatisticsV1ScoringsConsolidatedHandler = defineHandler({
  query: {
    '~standard': type({
      'DeviceToken?': 'string',
      'StartDate?': 'string',
      'EndDate?': 'string',
      'Tag?': 'string',
      'InstanceId?': 'string',
      'AppId?': 'string',
      'CompanyId?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1ScoringsConsolidatedDailyHandler = defineHandler({
  query: {
    '~standard': type({
      'DeviceToken?': 'string',
      'StartDate?': 'string',
      'EndDate?': 'string',
      'Tag?': 'string',
      'InstanceId?': 'string',
      'AppId?': 'string',
      'CompanyId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'Errors?': 'unknown[]',
      'Result?': type(
        type({
          'AccelerationScore?': 'number',
          'AppId?': 'string',
          'BrakingScore?': 'number',
          'CompanyId?': 'string',
          'CorneringScore?': 'number',
          'DeviceToken?': 'string',
          'DistractedScore?': 'number',
          'InstanceId?': 'string',
          'OverallScore?': 'number',
          'ReportDate?': 'string',
          'SpeedingScore?': 'number',
        }),
      ).array(),
      'Status?': 'number',
      'Title?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1ScoringsIndividualIndexHandler = defineHandler({
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Errors?': 'unknown[]',
      'Result?': type({
        'AccelerationScore?': 'number',
        'AppId?': 'string',
        'BrakingScore?': 'number',
        'CompanyId?': 'string',
        'CorneringScore?': 'number',
        'DeviceToken?': 'string',
        'DistractedScore?': 'number',
        'InstanceId?': 'string',
        'OverallScore?': 'number',
        'SpeedingScore?': 'number',
      }),
      'Status?': 'number',
      'Title?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1ScoringsIndividualDailyHandler = defineHandler({
  query: {
    '~standard': type({ 'Tag?': 'string', 'StartDate?': 'string', 'EndDate?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'Errors?': 'unknown[]',
      'Result?': type(
        type({
          'AccelerationScore?': 'number',
          'AppId?': 'string',
          'BrakingScore?': 'number',
          'CalcDate?': 'string',
          'CompanyId?': 'string',
          'CorneringScore?': 'number',
          'DeviceToken?': 'string',
          'DistractedScore?': 'number',
          'InstanceId?': 'string',
          'OverallScore?': 'number',
          'SpeedingScore?': 'number',
        }),
      ).array(),
      'Status?': 'number',
      'Title?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1StatisticsConsolidatedHandler = defineHandler({
  query: {
    '~standard': type({
      'DeviceToken?': 'string',
      'StartDate?': 'string',
      'EndDate?': 'string',
      'Tag?': 'string',
      'InstanceId?': 'string',
      'AppId?': 'string',
      'CompanyId?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1StatisticsConsolidatedDailyHandler = defineHandler({
  query: {
    '~standard': type({
      'DeviceToken?': 'string',
      'StartDate?': 'string',
      'EndDate?': 'string',
      'Tag?': 'string',
      'InstanceId?': 'string',
      'AppId?': 'string',
      'CompanyId?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1StatisticsIndividualIndexHandler = defineHandler({
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Errors?': 'unknown[]',
      'Result?': type({
        'AccelerationCount?': 'number',
        'AppId?': 'string',
        'AverageSpeedKmh?': 'number',
        'AverageSpeedMileh?': 'number',
        'BreakingCount?': 'number',
        'CompanyId?': 'string',
        'CorneringCount?': 'number',
        'DayDrivingTime?': 'number',
        'DeviceToken?': 'string',
        'DriverTripsCount?': 'number',
        'DrivingTime?': 'number',
        'InstanceId?': 'string',
        'MaxSpeedKmh?': 'number',
        'MaxSpeedMileh?': 'number',
        'MileageKm?': 'number',
        'MileageMile?': 'number',
        'NightDrivingTime?': 'number',
        'OtherTripsCount?': 'number',
        'PhoneUsageDistanceKm?': 'number',
        'PhoneUsageDistanceMile?': 'number',
        'PhoneUsageDurationMin?': 'number',
        'PhoneUsageOverSpeedDistanceKm?': 'number',
        'PhoneUsageOverSpeedDistanceMile?': 'number',
        'PhoneUsageOverSpeedDurationMin?': 'number',
        'RushHoursDrivingTime?': 'number',
        'TotalSpeedingKm?': 'number',
        'TotalSpeedingMile?': 'number',
        'TripsCount?': 'number',
      }),
      'Status?': 'number',
      'Title?': 'string',
    })['~standard'],
  },
})

export const getStatisticsV1StatisticsIndividualDailyIndexHandler = defineHandler({
  query: { '~standard': type({ 'startDate?': 'string', 'endDate?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Errors?': 'unknown[]',
      'Result?': type(
        type({
          'AccelerationCount?': 'number',
          'AppId?': 'string',
          'AverageSpeedKmh?': 'number',
          'AverageSpeedMileh?': 'number',
          'BreakingCount?': 'number',
          'CompanyId?': 'string',
          'CorneringCount?': 'number',
          'DayDrivingTime?': 'number',
          'DeviceToken?': 'string',
          'DriverTripsCount?': 'number',
          'DrivingTime?': 'number',
          'InstanceId?': 'string',
          'MaxSpeedKmh?': 'number',
          'MaxSpeedMileh?': 'number',
          'MileageKm?': 'number',
          'MileageMile?': 'number',
          'NightDrivingTime?': 'number',
          'OtherTripsCount?': 'number',
          'PhoneUsageDistanceKm?': 'number',
          'PhoneUsageDistanceMile?': 'number',
          'PhoneUsageDurationMin?': 'number',
          'PhoneUsageOverSpeedDistanceKm?': 'number',
          'PhoneUsageOverSpeedDistanceMile?': 'number',
          'PhoneUsageOverSpeedDurationMin?': 'number',
          'ReportDate?': 'string',
          'RushHoursDrivingTime?': 'number',
          'TotalSpeedingKm?': 'number',
          'TotalSpeedingMile?': 'number',
          'TripsCount?': 'number',
        }),
      ).array(),
      'Status?': 'number',
      'Title?': 'string',
    })['~standard'],
  },
})
