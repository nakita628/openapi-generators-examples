import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
        unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
        ending_at: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2018-06-28T23:59:59-5:00'] }),
        ),
        app_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{app_identifier}}'] }),
        ),
        segment_id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
