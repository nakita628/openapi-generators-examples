import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const segmentsHandler = new Hono()
  .get(
    '/segments/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of the size of a segment over time for a segment.\n\n### Request Components\n- [Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "size" : (int) size of the segment on that date\n        },\n        ...\n    ]\n}\n```',
      operationId: 'segmentAnalytics',
      responses: { '200': { description: '' } },
      summary: 'Segment Analytics',
      tags: ['Export', 'Segment'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14'] })),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-06-27T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/details',
    describeRoute({
      description:
        'This endpoint allows you to retrieve relevant information on the segment, which can be identified by the `segment_id`.\n\n### Request Components\n- [Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n      "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n      "created_at" : (string) date created as ISO 8601 date,\n      "updated_at" : (string) date last updated as ISO 8601 date,\n      "name" : (string) segment name,\n      "description" : (string) human-readable description of filters,\n      "text_description" : (string) segment description, \n      "tags" : (array) tag names associated with the segment\n}\n```',
      operationId: 'segmentDetails',
      responses: { '200': { description: '' } },
      summary: 'Segment Details',
      tags: ['Export', 'Segment'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{segment_identifier}}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/segments/list',
    describeRoute({
      description:
        'This endpoint allows you to export a list of segments, each of which will include its name, Segment API Identifier, and whether it has analytics tracking enabled. The segments are returned in groups of 100 sorted by time of creation (oldest to newest by default). Archived segments are not included.\n\n### Request Components\n- [Segment Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "segments" : [\n        {\n            "id" : (string) Segment API Identifier,\n            "name" : (string) segment name,\n            "analytics_tracking_enabled" : (boolean) whether the segment has analytics tracking enabled,\n            "tags" : (array) tag names associated with the segment\n        },\n        ...\n    ]\n}\n```',
      operationId: 'segmentList',
      responses: { '200': { description: '' } },
      summary: 'Segment List',
      tags: ['Export', 'Segment'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
