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

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    describeRoute({
      description:
        'This endpoint allows you to retrieve a daily series of various stats for a campaign over time. Data returned includes how many messages were sent, opened, clicked, converted, etc., broken down by message channel. \n\n### Components Used\n-[Campaign Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n\n### Responses\n\n#### Multi-Channel Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "messages" : {\n                "ios_push" : [\n                    {\n                      "variation_name": "iOS_Push",\n                      "sent" : (int),\n                      "direct_opens" : (int),\n                      "total_opens" : (int),\n                      "bounces" : (int),\n                      "body_clicks" : (int)\n                      "revenue": 0,\n                      "unique_recipients": 1,\n                      "conversions": 0,\n                      "conversions_by_send_time": 0,\n                      "conversions1": 0,\n                      "conversions1_by_send_time": 0,\n                      "conversions2": 0,\n                      "conversions2_by_send_time": 0,\n                      "conversions3": 0,\n                      "conversions3_by_send_time": 0,\n                      "carousel_slide_[NUM]_[TITLE]_click": (optional, int),\n                      "notif_button_[NUM]_[TITLE]_click": (optional, int)\n                    }\n                ],\n                "android_push" : [\n                    {\n                      "sent" : (int),\n                      "direct_opens" : (int),\n                      "total_opens" : (int),\n                      "bounces" : (int),\n                      "body_clicks" : (int)\n                    }\n                ],\n                "webhook": [\n                    {\n                      "sent": (int),\n                      "errors": (int)\n                    }\n                ],\n                "email" : [\n                    {\n                      "sent": (int),\n                      "opens": (int),\n                      "unique_opens": (int),\n                      "clicks": (int),\n                      "unique_clicks": (int),\n                      "unsubscribes": (int),\n                      "bounces": (int),\n                      "delivered": (int),\n                      "reported_spam": (int)\n                    }\n                ],\n                "sms" : [\n                  {\n                    "sent": (int),\n                    "delivered": (int),\n                    "undelivered": (int),\n                    "delivery_failed": (int)\n                  }\n                ]\n              },\n           "conversions_by_send_time": (optional, int),\n           "conversions1_by_send_time": (optional, int),\n           "conversions2_by_send_time": (optional, int),\n           "conversions3_by_send_time": (optional, int),\n           "conversions": (int),\n           "conversions1": (optional, int),\n           "conversions2": (optional, int),\n           "conversions3": (optional, int),\n           "unique_recipients": (int),\n           "revenue": (optional, float)\n        },\n        ...\n    ],\n    ...\n}\n```\n\n#### Multivariate Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "conversions" : (int),\n            "revenue": (float),\n            "conversions_by_send_time": (int),\n            "messages" : {\n               "trigger_in_app_message": [{\n      \t\t\t\t"variation_name": (optional, string),\n      \t\t\t\t"impressions": (int),\n      \t\t\t\t"clicks": (int),\n      \t\t\t\t"first_button_clicks": (int),\n      \t\t\t\t"second_button_clicks": (int),\n      \t\t\t\t"revenue": (optional, float),,\n      \t\t\t\t"unique_recipients": (int),\n      \t\t\t\t"conversions": (optional, int),\n      \t\t\t\t"conversions_by_send_time": (optional, int),\n      \t\t\t\t"conversions1": (optional, int),\n      \t\t\t\t"conversions1_by_send_time": (optional, int),\n      \t\t\t\t"conversions2": (optional, int),\n      \t\t\t\t"conversions2_by_send_time": (optional, int),\n      \t\t\t\t"conversions3": (optional, int),\n      \t\t\t\t"conversions3_by_send_time": (optional, int)\n      \t\t\t}, {\n      \t\t\t\t"variation_name": (optional, string),\n      \t\t\t\t"impressions": (int),\n      \t\t\t\t"clicks": (int),\n      \t\t\t\t"first_button_clicks": (int),\n      \t\t\t\t"second_button_clicks": (int),\n      \t\t\t\t"revenue": (optional, float),,\n      \t\t\t\t"unique_recipients": (int),\n      \t\t\t\t"conversions": (optional, int),\n      \t\t\t\t"conversions_by_send_time": (optional, int),\n      \t\t\t\t"conversions1": (optional, int),\n      \t\t\t\t"conversions1_by_send_time": (optional, int),\n      \t\t\t\t"conversions2": (optional, int),\n      \t\t\t\t"conversions2_by_send_time": (optional, int),\n      \t\t\t\t"conversions3": (optional, int).\n      \t\t\t\t"conversions3_by_send_time": (optional, int)\n      \t\t\t}, {\n      \t\t\t\t"variation_name": (optional, string),\n      \t\t\t\t"revenue": (optional, float),,\n      \t\t\t\t"unique_recipients": (int),\n      \t\t\t\t"conversions": (optional, int),\n      \t\t\t\t"conversions_by_send_time": (optional, int),\n      \t\t\t\t"conversions1": (optional, int),\n      \t\t\t\t"conversions1_by_send_time": (optional, int),\n      \t\t\t\t"conversions2": (optional, int),\n      \t\t\t\t"conversions2_by_send_time": (optional, int),\n      \t\t\t\t"conversions3": (optional, int),\n      \t\t\t\t"conversions3_by_send_time": (optional, int),\n      \t\t\t\t"enrolled": (optional, int)\n      \t\t\t}]\n      \t\t},\n      \t\t"conversions_by_send_time": (optional, int),\n      \t\t"conversions1_by_send_time": (optional, int),\n      \t\t"conversions2_by_send_time": (optional, int),\n      \t\t"conversions3_by_send_time": (optional, int),\n      \t\t"conversions": (optional, int,\n      \t\t"conversions1": (optional, int),\n      \t\t"conversions2": (optional, int),\n      \t\t"conversions3": (optional, int),\n      \t\t"unique_recipients": (int),\n      \t\t"revenue": (optional, float)\n         }],\n         ...\n}\n```\n\nPossible message types are `email`, `in_app_message`, `webhook`, `android_push`, `apple_push`, `kindle_push`, `web_push`, `windows_phone8_push`, and `windows_universal_push`. All push message types will have the same statistics shown for `android_push` above.',
      operationId: 'campaignAnalytics',
      responses: { '200': { description: '' } },
      summary: 'Campaign Analytics',
      tags: ['Export', 'Campaign'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          campaign_id: Type.Optional(Type.String({ examples: ['{{campaign_identifier}}'] })),
          length: Type.Optional(Type.String({ examples: ['7'] })),
          ending_at: Type.Optional(Type.String({ examples: ['2020-06-28T23:59:59-5:00'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/details',
    describeRoute({
      description:
        'This endpoint allows you to retrieve relevant information on a specified campaign, which can be identified by the `campaign_id`. \n\n> The campaign_id for API campaigns can be found on the Developer Console page and the campaign details page within your dashboard or you can use the Campaign List Endpoint.\n\n### Components Used\n- [Campaign Identifier](https://www.braze.com/docs/api/identifier_types/)\n\n\n### Campaign Details Endpoint API Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "created_at" : (string) date created as ISO 8601 date,\n    "updated_at" : (string) date last updated as ISO 8601 date,\n    "archived": (boolean) whether this Campaign is archived,\n    "draft": (boolean) whether this Campaign is a draft,\n    "name" : (string) campaign name,\n    "description" : (string) campaign description,\n    "schedule_type" : (string) type of scheduling action,\n    "channels" : (array) list of channels to send via,\n    "first_sent" : (string) date and hour of first sent as ISO 8601 date,\n    "last_sent" : (string) date and hour of last sent as ISO 8601 date,\n    "tags" : (array) tag names associated with the campaign,\n    "messages": {\n        "message_variation_id": (string) { // <=This is the actual id\n            "channel": (string) channel type of the message (as in, "email", "ios_push", "webhook", "content_card", "in-app_message", "sms"),\n            "name": (string) name of the message in the Dashboard (eg., "Variation 1")\n            ... channel-specific fields for this message, see below ...\n        }\n    },\n    "conversion_behaviors": (array) conversion event behaviors assigned to the campaign (see below)\n}\n```\n\n#### Messages\n\nThe `messages` response will contain information about each message. Example message responses for channels are below:\n\n##### Push Channels\n\n```json\n{\n    "channel": (string) description of the channel, such as "ios_push" or "android_push"\n    "alert": (string) alert body text,\n    "extras": (hash) any key value pairs provided\n}\n```\n\n##### Email Channel\n\n```json\n{\n    "channel": "email",\n    "subject": (string) subject,\n    "body": (string) HTML body,\n    "from": (string) from address and display name,\n    "reply_to": (string) reply-to for message, if different than "from" address,\n    "title": (string) name of the email,\n    "extras": (hash) any key value pairs provided\n}\n```\n\n##### Content Card Channel\n\n```json\n{\n    "channel": "content_cards",\n    "name": (string) name of variant,\n    "extras": (hash) any key value pairs provided; only present if at least one key-value pair has been set\n}\n```\n\n##### Webhook Channel\n\n```json\n{\n    "channel": "webhook",\n    "url": (string) url for webhook,\n    "body": (string) payload body,\n    "type": (string) body content type,\n    "headers": (hash) specified request headers,\n    "method": (string) HTTP method (e.g., "POST" or "GET"),\n}\n```\n\n##### SMS Channel\n\n```json\n{\n  "channel": "sms",\n  "body": (string) payload body,\n  "from": (string) list of numbers associated with the subscription group,\n  "subscription_group_id": (string) API id of the subscription group targeted in the SMS message\n}\n```\n\n##### Control Messages\n\n```json\n{\n    "channel": (string) description of the channel that the control is for,\n    "type": "control"\n}\n```\n\n#### Conversion Behaviors\n\nThe `conversion_behaviors` array will contain information about each conversion event behavior set for the campaign. These behaviors are in order as set by the campaign. For example, Conversion Event A will be the first item in the array, Conversion Event B will be second, etc. Example conversion event behavior responses for are below:\n\n##### Clicks Email\n\n```json\n{\n    "type": "Clicks Email",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours\n}\n```\n\n##### Opens Email\n\n```json\n{\n    "type": "Opens Email",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours\n}\n```\n\n##### Makes Purchase (any purchase)\n\n```json\n{\n    "type": "Makes Any Purchase",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours\n}\n```\n\n##### Makes Purchase (specific product)\n\n```json\n{\n    "type": "Makes Specific Purchase",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours,\n    "product": (string) name of the product, i.e. - "Feline Body Armor"\n}\n```\n\n##### Performs Custom Event\n\n```json\n{\n    "type": "Performs Custom Event",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours,\n    "custom_event_name": (string) name of the event, i.e. - "Used Feline Body Armor"\n}\n```\n\n##### Upgrades App\n\n```json\n{\n    "type": "Upgrades App",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours,\n    "app_ids": (array|null) array of app ids, i.e. - ["12345", "67890"], or `null` if "Track sessions for any app" is selected in the UI\n}\n```\n\n##### Uses App\n\n```json\n{\n    "type": "Starts Session",\n    "window": (integer) number of seconds during which the user can convert on this event, i.e. - 86400, which is 24 hours,\n    "app_ids": (array|null) array of app ids, i.e. - ["12345", "67890"], or `null` if "Track sessions for any app" is selected in the UI\n}\n```',
      operationId: 'campaignDetails',
      responses: { '200': { description: '' } },
      summary: 'Campaign Details',
      tags: ['Export', 'Campaign'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          campaign_id: Type.Optional(Type.String({ examples: ['{{campaign_identifier}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/list',
    describeRoute({
      description:
        'This endpoint allows you to export a list of campaigns, each of which will include its name, Campaign API Identifier, whether it is an API Campaign, and Tags associated with the campaign. The campaigns are returned in groups of 100 sorted by time of creation (oldest to newest by default).\n\n## Campaign List Endpoint API Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "campaigns" : [\n        {\n            "id" : (string) Campaign API Identifier,\n            "last_edited": (ISO 8601 string) the last edited time for the message \n            "name" : (string) campaign name,\n            "is_api_campaign" : (boolean) whether the campaign is an API Campaign,\n            "tags" : (array) tag names associated with the campaign\n        },\n        ...\n    ]\n}\n```',
      operationId: 'campaignList',
      responses: { '200': { description: '' } },
      summary: 'Campaign List',
      tags: ['Export', 'Campaign'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(Type.String({ examples: ['0'] })),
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
