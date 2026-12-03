import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/statistics.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1StatisticsListQuery,
    headers: ApiModel.getApiV1StatisticsListHeaders,
    response: {
      200: ApiModel.getApiV1StatisticsListResponse200,
      401: ApiModel.getApiV1StatisticsListResponse401,
      403: ApiModel.getApiV1StatisticsListResponse403,
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Get Statistics List',
      description:
        'Get statistics about the Rocket.Chat workspace. \n\nPermission required: `view-statistics` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters, retired OAuth provider statistics, and the `allowUnsafeQueryAndFieldsApiParamsEnabled` field. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n|8.7.0             | Added the `fips` field to statistics records. |        \n|0.51.0            | Added       |',
      operationId: 'get-api-v1-statistics.list',
    },
  })
  .get('/api/v1/statistics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1StatisticsQuery,
    headers: ApiModel.getApiV1StatisticsHeaders,
    response: {
      200: ApiModel.getApiV1StatisticsResponse200,
      401: ApiModel.getApiV1StatisticsResponse401,
      403: ApiModel.getApiV1StatisticsResponse403,
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Get Last Statistics',
      description:
        'Statistics about the Rocket.Chat workspace. \n\nPermission required: `view-statistics` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed retired OAuth provider statistics and the `allowUnsafeQueryAndFieldsApiParamsEnabled` field. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n|8.7.0             | Added the `fips` field to statistics records. |        \n|0.51.0            | Added       |',
      operationId: 'get-api-v1-statistics',
    },
  })
  .post('/api/v1/statistics.telemetry', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1StatisticsTelemetryHeaders,
    body: ApiModel.postApiV1StatisticsTelemetryBody,
    response: {
      200: ApiModel.postApiV1StatisticsTelemetryResponse200,
      400: ApiModel.postApiV1StatisticsTelemetryResponse400,
      401: ApiModel.postApiV1StatisticsTelemetryResponse401,
    },
    detail: {
      tags: ['Statistics'],
      summary: 'Send Telemetry Events',
      description:
        'Send one or more telemetry events to the workspace. Each event increases a usage counter that is stored as a workspace setting.\n\nThe workspace processes the events in the order you send them. If an event has an unknown `eventName`, the request fails with `event not found`, but the events before it in the list are still processed.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 4.6.0   | Added       |',
      operationId: 'post-api-v1-statistics.telemetry',
    },
  })
  .get('/api/v1/engagement-dashboard/users/new-users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardUsersNewUsersQuery,
    headers: ApiModel.getApiV1EngagementDashboardUsersNewUsersHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardUsersNewUsersResponse200,
      400: ApiModel.getApiV1EngagementDashboardUsersNewUsersResponse400,
      401: ApiModel.getApiV1EngagementDashboardUsersNewUsersResponse401,
      403: ApiModel.getApiV1EngagementDashboardUsersNewUsersResponse403,
    },
    detail: {
      tags: ['Users Engagement'],
      summary: 'Get New Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of newly registered users during a specific period.\n\nPermission required: `view-engagement-dashboard`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-new-users',
    },
  })
  .get('/api/v1/engagement-dashboard/users/active-users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardUsersActiveUsersQuery,
    headers: ApiModel.getApiV1EngagementDashboardUsersActiveUsersHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardUsersActiveUsersResponse200,
      400: ApiModel.getApiV1EngagementDashboardUsersActiveUsersResponse400,
      401: ApiModel.getApiV1EngagementDashboardUsersActiveUsersResponse401,
      403: t.Void(),
    },
    detail: {
      tags: ['Users Engagement'],
      summary: 'Get Active Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of active users in the workspace during a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-active-users',
    },
  })
  .get(
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQuery,
      headers: ApiModel.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekHeaders,
      response: {
        200: ApiModel.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse200,
        400: ApiModel.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse400,
        401: ApiModel.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse401,
        403: ApiModel.getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse403,
      },
      detail: {
        tags: ['Users Engagement'],
        summary: 'Get User By Time of the Day',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve users by hours at a particular time of the day in a week.\n\nPermission required: `view-engagement-dashboard`  \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
        operationId: 'get-api-v1-engagement-dashboard-users-users-by-time-of-the-day-in-a-week',
      },
    },
  )
  .get('/api/v1/engagement-dashboard/users/chat-busier/hourly-data', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardUsersChatBusierHourlyDataQuery,
    headers: ApiModel.getApiV1EngagementDashboardUsersChatBusierHourlyDataHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse200,
      400: ApiModel.getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse400,
      401: ApiModel.getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse401,
      403: ApiModel.getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse403,
    },
    detail: {
      tags: ['Users Engagement'],
      summary: 'Get Hourly Data When Chat is Busier',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve hourly data when chat is busier.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-chat-busier-hourly-data',
    },
  })
  .get('/api/v1/engagement-dashboard/users/chat-busier/weekly-data', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardUsersChatBusierWeeklyDataQuery,
    headers: ApiModel.getApiV1EngagementDashboardUsersChatBusierWeeklyDataHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse200,
      400: ApiModel.getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse400,
      401: ApiModel.getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse401,
      403: ApiModel.getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse403,
    },
    detail: {
      tags: ['Users Engagement'],
      summary: 'Get Weekly Data When Chat is Busier',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves weekly data when chat is busier. \n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-chat-busier-weekly-data',
    },
  })
  .get('/api/v1/engagement-dashboard/messages/messages-sent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardMessagesMessagesSentQuery,
    headers: ApiModel.getApiV1EngagementDashboardMessagesMessagesSentHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardMessagesMessagesSentResponse200,
      400: ApiModel.getApiV1EngagementDashboardMessagesMessagesSentResponse400,
      401: ApiModel.getApiV1EngagementDashboardMessagesMessagesSentResponse401,
      403: ApiModel.getApiV1EngagementDashboardMessagesMessagesSentResponse403,
    },
    detail: {
      tags: ['Messages Engagement'],
      summary: 'Get Number of Sent Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the number of messages sent daily during a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-messages-messages-sent',
    },
  })
  .get('/api/v1/engagement-dashboard/messages/origin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardMessagesOriginQuery,
    headers: ApiModel.getApiV1EngagementDashboardMessagesOriginHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardMessagesOriginResponse200,
      400: ApiModel.getApiV1EngagementDashboardMessagesOriginResponse400,
      401: ApiModel.getApiV1EngagementDashboardMessagesOriginResponse401,
      403: ApiModel.getApiV1EngagementDashboardMessagesOriginResponse403,
    },
    detail: {
      tags: ['Messages Engagement'],
      summary: 'Get Origin of Message Sent',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the origin of messages sent during a specific period. It highlights the number of messages sent in private channels, private chats, and public channels.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-messages-origin',
    },
  })
  .get(
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ApiModel.getApiV1EngagementDashboardMessagesTopFivePopularChannelsQuery,
      headers: ApiModel.getApiV1EngagementDashboardMessagesTopFivePopularChannelsHeaders,
      response: {
        200: ApiModel.getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse200,
        400: ApiModel.getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse400,
        401: ApiModel.getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse401,
        403: ApiModel.getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse403,
      },
      detail: {
        tags: ['Messages Engagement'],
        summary: 'Get the Most Popular Channels',
        description:
          '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves the top 5 popular channels in your workspace by the number of messages sent. It highlights the number of messages sent in private channels, private chats, and public channels. \n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
        operationId: 'get-api-v1-engagement-dashboard-messages-top-five-popular-channels',
      },
    },
  )
  .get('/api/v1/engagement-dashboard/channels/list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1EngagementDashboardChannelsListQuery,
    headers: ApiModel.getApiV1EngagementDashboardChannelsListHeaders,
    response: {
      200: ApiModel.getApiV1EngagementDashboardChannelsListResponse200,
      400: ApiModel.getApiV1EngagementDashboardChannelsListResponse400,
      401: ApiModel.getApiV1EngagementDashboardChannelsListResponse401,
      403: ApiModel.getApiV1EngagementDashboardChannelsListResponse403,
    },
    detail: {
      tags: ['Channels Engagement'],
      summary: 'Get Channels Engagement',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve all active channels and the number of messages in each channel within a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-channels-list',
    },
  })
