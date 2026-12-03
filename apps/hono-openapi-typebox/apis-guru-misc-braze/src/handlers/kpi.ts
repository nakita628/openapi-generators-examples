import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const kpiHandler = new Hono()
  .get(
    '/kpi/dau/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of the total number of unique active users on each date.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "dau" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'dailyActiveUsersByDate',
      responses: { '200': { description: '' } },
      summary: 'Daily Active Users by Date',
      tags: ['Export', 'KPI'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(Type.String({ examples: ['10'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/mau/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of the total number of unique active users over a 30-day rolling window.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "mau" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'monthlyActiveUsersForLast30Days',
      responses: { '200': { description: '' } },
      summary: 'Monthly Active Users for Last 30 Days',
      tags: ['Export', 'KPI'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(Type.String({ examples: ['7'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-05:00'] })),
          app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/new_users/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of the total number of new users on each date.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "new_users" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'dailyNewUsersByDate',
      responses: { '200': { description: '' } },
      summary: 'Daily New Users by Date',
      tags: ['Export', 'KPI'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(Type.String({ examples: ['14'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kpi/uninstalls/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of the total number of uninstalls on each date.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "uninstalls" : (int)\n        },\n        ...\n    ]\n}\n```',
      operationId: 'kpIsForDailyAppUninstallsByDate',
      responses: { '200': { description: '' } },
      summary: 'KPIs for Daily App Uninstalls by Date',
      tags: ['Export', 'KPI'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          length: Type.Optional(Type.String({ examples: ['14'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-06-28T23:59:59-5:00'] })),
          app_id: Type.Optional(Type.String({ examples: ['{{app_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
