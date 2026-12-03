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

export const canvasHandler = new Hono()
  .get(
    '/canvas/data_series',
    describeRoute({
      description:
        'This endpoint allows you to export time series data for a Canvas.\n\n### Components Used\n- [Canvas Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "data": {\n    "name": (string) Canvas name,\n    "stats": [\n      {\n        "time": (string) date as ISO 8601 date,\n        "total_stats": {\n          "revenue": (float),\n          "conversions": (int),\n          "conversions_by_entry_time": (int),\n          "entries": (int)\n        },\n        "variant_stats": (optional) {\n          "00000000-0000-0000-0000-0000000000000": (API identifier for variant) {\n            "name": (string) name of variant,\n            "revenue": (int),\n            "conversions": (int),\n            "conversions_by_entry_time": (int),\n            "entries": (int)\n          },\n          ... (more variants)\n        },\n        "step_stats": (optional) {\n          "00000000-0000-0000-0000-0000000000000": (API identifier for step) {\n            "name": (string) name of step,\n            "revenue": (float),\n            "conversions": (int),\n            "conversions_by_entry_time": (int),\n            "messages": {\n              "email": [\n                {\n                  "sent": (int),\n                  "opens": (int),\n                  "unique_opens": (int),\n                  "clicks": (int),\n                  ... (more stats)\n                }\n              ],\n              ... (more channels)\n            }\n          },\n          ... (more steps)\n        }\n      },\n      ... (more stats by time)\n    ]\n  },\n  "message": (required, string) the status of the export, returns \'success\' when completed without errors\n}\n```',
      operationId: 'canvasDataSeriesAnalytics',
      responses: { '200': { description: '' } },
      summary: 'Canvas Data Series Analytics',
      tags: ['Export', 'Canvas'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          canvas_id: Type.Optional(Type.String({ examples: ['{{canvas_id}}'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-05-30T23:59:59-5:00'] })),
          starting_at: Type.Optional(Type.String({ examples: ['2018-05-28T23:59:59-5:00'] })),
          length: Type.Optional(Type.String({ examples: ['10'] })),
          include_variant_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
          include_step_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
          include_deleted_step_data: Type.Optional(Type.String({ examples: ['true'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/data_summary',
    describeRoute({
      description:
        'This endpoint allows you to export rollups of time series data for a Canvas, providing a concise summary of a Canvas\' results.\n\n### Components Used\n- [Canvas Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "data": {\n    "name": (string) Canvas name,\n    "total_stats": {\n      "revenue": (float),\n      "conversions": (int),\n      "conversions_by_entry_time": (int),\n      "entries": (int)\n    },\n    "variant_stats": (optional) {\n      "00000000-0000-0000-0000-0000000000000": (API identifier for variant) {\n        "name": (string) name of variant,\n        "revenue": (float),\n        "conversions": (int),\n        "entries": (int)\n      },\n      ... (more variants)\n    },\n    "step_stats": (optional) {\n      "00000000-0000-0000-0000-0000000000000": (API identifier for step) {\n        "name": (string) name of step,\n        "revenue": (float),\n        "conversions": (int),\n        "conversions_by_entry_time": (int),\n        "messages": {\n          "android_push": (name of channel) [\n            {\n              "sent": (int),\n              "opens": (int),\n              "influenced_opens": (int),\n              "bounces": (int)\n              ... (more stats for channel)\n            }\n          ],\n          ... (more channels)\n        }\n      },\n      ... (more steps)\n    }\n  },\n  "message": (required, string) the status of the export, returns \'success\' when completed without errors\n}\n```',
      operationId: 'canvasDataAnalyticsSummary',
      responses: { '200': { description: '' } },
      summary: 'Canvas Data Analytics Summary',
      tags: ['Export', 'Canvas'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          canvas_id: Type.Optional(Type.String({ examples: ['{{canvas_id}}'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2018-05-30T23:59:59-5:00'] })),
          starting_at: Type.Optional(Type.String({ examples: ['2018-05-28T23:59:59-5:00'] })),
          length: Type.Optional(Type.String({ examples: ['5'] })),
          include_variant_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
          include_step_breakdown: Type.Optional(Type.String({ examples: ['true'] })),
          include_deleted_step_data: Type.Optional(Type.String({ examples: ['true'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/details',
    describeRoute({
      description:
        'This endpoint allows you to export metadata about a Canvas, such as its name, when it was created, its current status, and more.\n\n### Components Used\n- [Canvas Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "created_at": (string) date created as ISO 8601 date,\n  "updated_at": (string) date updated as ISO 8601 date,\n  "name": (string) Canvas name,\n  "description": (string) Canvas description,\n  "archived": (boolean) whether this Canvas is archived,\n  "draft": (boolean) whether this Canvas is a draft,\n  "schedule_type": (string) type of scheduling action,\n  "first_entry": (string) date of first entry as ISO 8601 date,\n  "last_entry": (string) date of last entry as ISO 8601 date,\n  "channels": (array of strings) step channels used with Canvas,\n  "variants": [\n    {\n      "name": (string) name of variant,\n      "id": (string) API identifier of the variant,\n      "first_step_ids": (array of strings) API identifiers for first steps in variant,\n      "first_step_id": (string) API identifier of first step in variant (deprecated in November 2017, only included if the variant has only one first step)\n    },\n    ... (more variations)\n  ],\n  "tags": (array of strings) tag names associated with the Canvas,\n  "steps": [\n    {\n      "name": (string) name of step,\n      "id": (string) API identifier of the step,\n      "next_step_ids": (array of strings) API identifiers of steps following step,\n      "channels": (array of strings) channels used in step,\n      "messages": {\n          "message_variation_id": (string) {  // <=This is the actual id\n              "channel": (string) channel type of the message (eg., "email"),\n              ... channel-specific fields for this message, see Campaign Details Endpoint API Response for example message responses ...\n          }\n      }\n    },\n    ... (more steps)\n  ],\n  "message": (required, string) the status of the export, returns \'success\' when completed without errors\n}\n```',
      operationId: 'canvasDetails',
      responses: { '200': { description: '' } },
      summary: 'Canvas Details',
      tags: ['Export', 'Canvas'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          canvas_id: Type.Optional(Type.String({ examples: ['{{canvas_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/canvas/list',
    describeRoute({
      description:
        'This endpoint allows you to export a list of Canvases, including the name, Canvas API Identifier and associated Tags. The Canvases are returned in groups of 100 sorted by time of creation (oldest to newest by default).\n\n> Archived Canvases will not be included in the API response unless the `include_archived` field is specified. Canvases that are stopped but not archived, however, will be returned by default.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n  "canvases" : [\n  \t{\n  \t\t"id" : (string) Canvas API Identifier,\n  \t\t"last_edited": (ISO 8601 string) the last edited time for the message,\n  \t\t"name" : (string) Canvas name,\n  \t\t"tags" : (array) tag names associated with the Canvas,\n  \t},\n    ... (more Canvases)\n  ],\n  "message": (required, string) the status of the export, returns \'success\' when completed without errors\n}\n```',
      operationId: 'canvasList',
      responses: { '200': { description: '' } },
      summary: 'Canvas List',
      tags: ['Export', 'Canvas'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ examples: ['1'] })),
          include_archived: Type.Optional(Type.String({ examples: ['false'] })),
          sort_direction: Type.Optional(Type.String({ examples: ['desc'] })),
          'last_edit.time[gt]': Type.Optional(
            Type.String({ examples: ['2020-06-28T23:59:59-5:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/canvas/trigger/schedule/create',
    describeRoute({
      description:
        'Use this endpoint to trigger API Triggered Canvases, which are created on the Dashboard and initiated via the API. You can pass in `canvas_entry_properties` that will be templated into the messages sent by the first steps of the Canvas.\n\nThis endpoint allows you to schedule Canvas messages (up to 90 days in advance) via API Triggered delivery, allowing you to decide what action should trigger the message to be sent. Please note that to send messages with this endpoint, you must have a Canvas ID, created when you build a Canvas.\n\n### Request Parameters\n\n| Parameter | Required | Data Type | Description |\n| --------- | ---------| --------- | ----------- |\n|`canvas_id`|Required|String| See canvas identifier|\n|`send_id` | Optional | String | See send identifier |\n|`recipients` | Optional | Array of recipient objects | See recipients object |\n|`audience` | Optional | Connected audience object | See connected audience |\n|`broadcast` | Optional | Boolean | See broadcast -- defaults to false on 8/31/17, must be set to true if "recipients" object is omitted |\n| `trigger_properties` | Optional | Object | Personalization key value pairs for all users in this send; see trigger properties |\n| `schedule` | Required | Schedule object | See schedule object |\n\n## Request Components\n- [Canvas Identifier](https://www.braze.com/docs/api/identifier_types/)\n- [Recipients](https://www.braze.com/docs/api/objects_filters/recipient_object/)\n- [Connected Audience](https://www.braze.com/docs/api/objects_filters/connected_audience/)\n- [Broadcast](https://www.braze.com/docs/api/parameters/#broadcast)\n- [Trigger Properties](https://www.braze.com/docs/api/objects_filters/trigger_properties_object/)\n- [Schedule Object](https://www.braze.com/docs/api/objects_filters/schedule_object/)',
      operationId: 'scheduleApiTriggeredCanvases',
      responses: { '200': { description: '' } },
      summary: 'Schedule API Triggered Canvases',
      tags: ['Messaging', 'Schedule Mesages'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          audience: Type.Optional(
            Type.Object({
              AND: Type.Optional(
                Type.Array(
                  Type.Object({
                    custom_attribute: Type.Optional(
                      Type.Object({
                        comparison: Type.Optional(Type.String({ examples: ['equals'] })),
                        custom_attribute_name: Type.Optional(
                          Type.String({ examples: ['eye_color'] }),
                        ),
                        value: Type.Optional(Type.String({ examples: ['blue'] })),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          broadcast: Type.Optional(Type.Boolean({ examples: [false] })),
          canvas_entry_properties: Type.Optional(Type.Object({})),
          canvas_id: Type.Optional(Type.String({ examples: ['canvas_identifier'] })),
          recipients: Type.Optional(
            Type.Array(
              Type.Object({
                canvas_entry_properties: Type.Optional(Type.Object({})),
                external_user_id: Type.Optional(
                  Type.String({ examples: ['external_user_identifier'] }),
                ),
                trigger_properties: Type.Optional(Type.String({ examples: [''] })),
                user_alias: Type.Optional(Type.String({ examples: ['example_alias'] })),
              }),
            ),
          ),
          schedule: Type.Optional(
            Type.Object({
              at_optimal_time: Type.Optional(Type.Boolean({ examples: [false] })),
              in_local_time: Type.Optional(Type.Boolean({ examples: [false] })),
              time: Type.Optional(Type.String({ examples: [''] })),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
