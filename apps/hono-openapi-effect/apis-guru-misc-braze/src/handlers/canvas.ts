import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_id}}'] }),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-30T23:59:59-5:00'] }),
          ),
          starting_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-28T23:59:59-5:00'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10'] })),
          include_variant_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_step_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_deleted_step_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_id}}'] }),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-30T23:59:59-5:00'] }),
          ),
          starting_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-05-28T23:59:59-5:00'] }),
          ),
          length: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5'] })),
          include_variant_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_step_breakdown: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          include_deleted_step_data: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{{canvas_identifier}}'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          include_archived: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['desc'] }),
          ),
          'last_edit.time[gt]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-06-28T23:59:59-5:00'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          audience: Schema.optionalKey(
            Schema.Struct({
              AND: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    custom_attribute: Schema.optionalKey(
                      Schema.Struct({
                        comparison: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['equals'] }),
                        ),
                        custom_attribute_name: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['eye_color'] }),
                        ),
                        value: Schema.optionalKey(
                          Schema.String.annotate({ jsonSchemaExamples: ['blue'] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          broadcast: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          canvas_entry_properties: Schema.optionalKey(Schema.Struct({})),
          canvas_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['canvas_identifier'] }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                canvas_entry_properties: Schema.optionalKey(Schema.Struct({})),
                external_user_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['external_user_identifier'] }),
                ),
                trigger_properties: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [''] }),
                ),
                user_alias: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['example_alias'] }),
                ),
              }),
            ),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              at_optimal_time: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              in_local_time: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              time: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
