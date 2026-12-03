import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const eventsHandler = new Hono()
  .get(
    '/events/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a series of the number of occurrences of a custom event in your app over a designated time period.\n\n### Components Used\n-[Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) point in time - as ISO 8601 extended when unit is "hour" and as ISO 8601 date when unit is "day",\n            "count" : (int)\n        },\n        ...\n    ]\n}\n```\n\n### Fatal Error Response Codes\nThe following status codes and associated error messages will be returned if your request encounters a fatal error. Any of these error codes indicate that no data will be processed.\n\n| Error Code       | Reason / Cause                                                   |\n| ---------------- | ---------------------------------------------------------------- |\n| 400 Bad Request  | Bad Syntax                                                       |\n| 401 Unauthorized | Unknown or missing REST API Key                                  |\n| 429 Rate Limited | Over rate limit                                                  |\n| 5XX              | Internal server error, you should retry with exponential backoff |',
      operationId: 'customEventsAnalytics',
      responses: { '200': { description: '' } },
      summary: 'Custom Events Analytics',
      tags: ['Export', 'Custom Events'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          event: v.pipe(v.string(), v.metadata({ examples: ['event_name'] })),
          length: v.pipe(v.string(), v.metadata({ examples: ['24'] })),
          unit: v.pipe(v.string(), v.metadata({ examples: ['hour'] })),
          ending_at: v.pipe(v.string(), v.metadata({ examples: ['2014-12-10T23:59:59-05:00'] })),
          app_id: v.pipe(v.string(), v.metadata({ examples: ['{{app_identifier}}'] })),
          segment_id: v.pipe(v.string(), v.metadata({ examples: ['{{segment_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/list',
    describeRoute({
      description:
        'This endpoint allows you to export a list of custom events that have been recorded for your app. The event names are returned in groups of 250, sorted alphabetically.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "events" : [\n        "Event A",\n        "Event B",\n        "Event C",\n        ...\n    ]\n}\n```\n\n### Fatal Error Response Codes\n\nThe following status codes and associated error messages will be returned if your request encounters a fatal error. Any of these error codes indicate that no data will be processed.\n\n| Error Code       | Reason / Cause                                                   |\n| ---------------- | ---------------------------------------------------------------- |\n| 400 Bad Request  | Bad Syntax                                                       |\n| 401 Unauthorized | Unknown or missing REST API Key                                  |\n| 429 Rate Limited | Over rate limit                                                  |\n| 5XX              | Internal server error, you should retry with exponential backoff |',
      operationId: 'customEventsList',
      responses: { '200': { description: '' } },
      summary: 'Custom Events List',
      tags: ['Export', 'Custom Events'],
    }),
    validator(
      'query',
      v.partial(v.object({ page: v.pipe(v.string(), v.metadata({ examples: ['3'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
