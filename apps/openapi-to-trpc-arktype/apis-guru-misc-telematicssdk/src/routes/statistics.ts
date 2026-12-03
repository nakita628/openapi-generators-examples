import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const statisticsRouter = t.router({
  getStatisticsV1ScoringsConsolidated: t.procedure
    .input(
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1ScoringsConsolidatedDaily: t.procedure
    .input(
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1ScoringsIndividual: t.procedure
    .input(type({ 'startDate?': 'string', 'endDate?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1ScoringsIndividualDaily: t.procedure
    .input(type({ 'Tag?': 'string', 'StartDate?': 'string', 'EndDate?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsConsolidated: t.procedure
    .input(
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsConsolidatedDaily: t.procedure
    .input(
      type({
        'DeviceToken?': 'string',
        'StartDate?': 'string',
        'EndDate?': 'string',
        'Tag?': 'string',
        'InstanceId?': 'string',
        'AppId?': 'string',
        'CompanyId?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsIndividual: t.procedure
    .input(type({ 'startDate?': 'string', 'endDate?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatisticsV1StatisticsIndividualDaily: t.procedure
    .input(type({ 'startDate?': 'string', 'endDate?': 'string' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
