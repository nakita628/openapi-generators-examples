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
      toStandardSchemaV1(
        Type.Object({
          segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
          length: Type.Optional(Type.String({ examples: ['14'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-06-27T23:59:59-5:00'] })),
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
      toStandardSchemaV1(
        Type.Object({
          segment_id: Type.Optional(Type.String({ examples: ['{{segment_identifier}}'] })),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ examples: ['1'] })),
          sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
