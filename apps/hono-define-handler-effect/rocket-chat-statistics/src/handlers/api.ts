import { Hono } from 'hono'
import {
  getApiV1StatisticsListHandler,
  getApiV1StatisticsHandler,
  postApiV1StatisticsTelemetryHandler,
  getApiV1EngagementDashboardUsersNewUsersHandler,
  getApiV1EngagementDashboardUsersActiveUsersHandler,
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekHandler,
  getApiV1EngagementDashboardUsersChatBusierHourlyDataHandler,
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataHandler,
  getApiV1EngagementDashboardMessagesMessagesSentHandler,
  getApiV1EngagementDashboardMessagesOriginHandler,
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsHandler,
  getApiV1EngagementDashboardChannelsListHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/statistics.list',
    getApiV1StatisticsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/statistics',
    getApiV1StatisticsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statistics.telemetry',
    postApiV1StatisticsTelemetryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/users/new-users',
    getApiV1EngagementDashboardUsersNewUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/users/active-users',
    getApiV1EngagementDashboardUsersActiveUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/hourly-data',
    getApiV1EngagementDashboardUsersChatBusierHourlyDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/weekly-data',
    getApiV1EngagementDashboardUsersChatBusierWeeklyDataHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/messages/messages-sent',
    getApiV1EngagementDashboardMessagesMessagesSentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/messages/origin',
    getApiV1EngagementDashboardMessagesOriginHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    getApiV1EngagementDashboardMessagesTopFivePopularChannelsHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/engagement-dashboard/channels/list',
    getApiV1EngagementDashboardChannelsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
