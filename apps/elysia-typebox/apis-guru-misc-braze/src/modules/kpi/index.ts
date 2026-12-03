import { Elysia, t } from 'elysia'
import { KpiModel } from './model'

export const kpi = new Elysia()
  .get('/kpi/dau/data_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: KpiModel.dailyActiveUsersByDateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Export', 'KPI'],
      summary: 'Daily Active Users by Date',
      description:
        'This endpoint allows you to retrieve a daily series of the total number of unique active users on each date.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "dau" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'dailyActiveUsersByDate',
    },
  })
  .get('/kpi/mau/data_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: KpiModel.monthlyActiveUsersForLast30DaysQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Export', 'KPI'],
      summary: 'Monthly Active Users for Last 30 Days',
      description:
        'This endpoint allows you to retrieve a daily series of the total number of unique active users over a 30-day rolling window.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "mau" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'monthlyActiveUsersForLast30Days',
    },
  })
  .get('/kpi/new_users/data_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: KpiModel.dailyNewUsersByDateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Export', 'KPI'],
      summary: 'Daily New Users by Date',
      description:
        'This endpoint allows you to retrieve a daily series of the total number of new users on each date.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "new_users" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'dailyNewUsersByDate',
    },
  })
  .get('/kpi/uninstalls/data_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: KpiModel.kpIsForDailyAppUninstallsByDateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Export', 'KPI'],
      summary: 'KPIs for Daily App Uninstalls by Date',
      description:
        'This endpoint allows you to retrieve a daily series of the total number of uninstalls on each date.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "uninstalls" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'kpIsForDailyAppUninstallsByDate',
    },
  })
