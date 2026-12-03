import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  describeRoute({
    description:
      'This endpoint allows you to retrieve a series of the number of sessions for your app over a designated time period.\n\n### Components Used\n- [Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day",\n            "sessions" : (int)\n        },\n        ...\n    ]\n}\n```',
    operationId: 'appSessionsByTime',
    responses: { '200': { description: '' } },
    summary: 'App Sessions by Time',
    tags: ['Export', 'Session Analytics'],
  }),
  validator(
    'query',
    type({
      'length?': 'string',
      'unit?': 'string',
      'ending_at?': 'string',
      'app_id?': 'string',
      'segment_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
