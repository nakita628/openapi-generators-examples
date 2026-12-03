import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateUserScheduleRequestSchema,
  StreamingOutputSchema,
  UpdateUserScheduleRequestSchema,
  UserScheduleCollectionSchema,
  UserScheduleResponseSchema,
} from '../components'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    describeRoute({
      description:
        'This method retrieves an array containing the details and status of all schedules based on the specified <strong>feed_type</strong>. Use this method to find a schedule if you do not know the <strong>schedule_id</strong>.',
      operationId: 'getSchedules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserScheduleCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160012': {
                category: 'REQUEST',
                description:
                  "The 'limit' value must be greater than zero and less than or equal to 500.",
                domain: 'API_FEED',
              },
              '160013': {
                category: 'REQUEST',
                description: "The 'offset' value cannot be less than zero.",
                domain: 'API_FEED',
              },
              '160017': {
                category: 'REQUEST',
                description: "The 'feedType' is missing or invalid.",
                domain: 'API_FEED',
              },
              '160029': {
                category: 'REQUEST',
                description: "The 'offset' value must be a multiple of the 'limit' value.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['schedule'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feed_type: Schema.String,
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/schedule',
    describeRoute({
      description:
        'This method creates a schedule, which is a subscription to the specified schedule template. A schedule periodically generates a report for the <strong>feedType</strong> specified by the template. Specify the same <strong>feedType</strong> as the <strong>feedType</strong> of the associated schedule template. When creating the schedule, if available from the template, you can specify a preferred trigger hour, day of the week, or day of the month. These and other fields are conditionally available as specified by the template.<p> <span class="tablenote"><strong>Note:</strong> Make sure to include all fields required by the schedule template (<strong>scheduleTemplateId</strong>). Call the <strong>getScheduleTemplate</strong> method (or the <strong>getScheduleTemplates</strong> method), to find out which fields are required or optional. If a field is optional and a default value is provided by the template, the default value will be used if omitted from the payload.</span></p>A successful call returns the location response header containing the <strong>getSchedule</strong> call URI to retrieve the schedule you just created. The URL includes the eBay-assigned schedule ID, which you can use to reference the schedule task. <br /><br />To retrieve the details of the create schedule task, use the <strong>getSchedule</strong> method for a single schedule ID or the <strong>getSchedules</strong> method to retrieve all schedule details for the specified <strong>feed_type</strong>. The number of schedules for each feedType is limited. Error code 160031 is returned when you have reached this maximum.<p> <span class="tablenote"><strong>Note:</strong> Except for schedules with a HALF-HOUR frequency, all schedules will ideally run at the start of each hour (\'00\' minutes). Actual start time may vary time may vary due to load and other factors.</span></p>',
      operationId: 'createSchedule',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description: 'The URL of the schedule, which includes the id.',
                type: 'string',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160017': {
                category: 'REQUEST',
                description: "The 'feedType' is missing or invalid.",
                domain: 'API_FEED',
              },
              '160032': {
                category: 'REQUEST',
                description:
                  "The 'scheduleTemplateId' is invalid. Call the getScheduleTemplates method to get the available schedule templates.",
                domain: 'API_FEED',
              },
              '160033': {
                category: 'REQUEST',
                description:
                  "The 'feedType' is not associated with the 'scheduleTemplateId'. Please provide a 'feedType' that matches the 'scheduleTemplateId'. Call the getScheduleTemplates method to get the available schedule templates.",
                domain: 'API_FEED',
              },
              '160034': {
                category: 'REQUEST',
                description: "The '{fieldName}' is invalid, missing, or not allowed.",
                domain: 'API_FEED',
              },
              '160036': {
                category: 'REQUEST',
                description: "The '{fieldName}' is in the past.",
                domain: 'API_FEED',
              },
              '160037': {
                category: 'REQUEST',
                description: "The 'scheduleEndDate' is before 'scheduleStartDate'.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
              '160022': {
                category: 'REQUEST',
                description:
                  'You are not allowed to access this resource. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '160031': {
                category: 'BUSINESS',
                description:
                  "You have reached the maximum number of subscribed schedules for the 'feedType' {feedType}. To subscribe to another schedule, you must delete one.",
                domain: 'API_FEED',
              },
              '160035': {
                category: 'BUSINESS',
                description:
                  'Duplicate schedule (a matching schedule already exists). Use the getSchedules method to see the existing schedules.',
                domain: 'API_FEED',
              },
              '160040': {
                category: 'BUSINESS',
                description:
                  "The 'scheduleTemplateId' is inactive. You cannot create or modify a schedule with an inactive 'scheduleTemplateId'.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['schedule'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        CreateUserScheduleRequestSchema.annotate({
          description:
            'In the request payload: <strong>feedType</strong> and <strong>scheduleTemplateId</strong> are required; <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id',
    describeRoute({
      description:
        'This method retrieves schedule details and status of the specified schedule. Specify the schedule to retrieve using the <strong>schedule_id</strong>. Use the <strong>getSchedules</strong> method to find a schedule if you do not know the <strong>schedule_id</strong>.',
      operationId: 'getSchedule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserScheduleResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160038': {
                category: 'REQUEST',
                description: 'The schedule id {schedule_id} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['schedule'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/schedule/:schedule_id',
    describeRoute({
      description:
        'This method updates an existing schedule. Specify the schedule to update using the <strong>schedule_id</strong> path parameter. If the schedule template has changed after the schedule was created or updated, the input will be validated using the changed template.<p> <span class="tablenote"><strong>Note:</strong> Make sure to include all fields required by the schedule template (<strong>scheduleTemplateId</strong>). Call the <strong>getScheduleTemplate</strong> method (or the <strong>getScheduleTemplates</strong> method), to find out which fields are required or optional. If you do not know the <strong>scheduleTemplateId</strong>, call the <strong>getSchedule</strong> method to find out.</span></p>',
      operationId: 'updateSchedule',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160034': {
                category: 'REQUEST',
                description: "The '{fieldName}' is invalid, missing, or not allowed.",
                domain: 'API_FEED',
              },
              '160036': {
                category: 'REQUEST',
                description: "The '{fieldName}' is in past.",
                domain: 'API_FEED',
              },
              '160037': {
                category: 'REQUEST',
                description: "The 'scheduleEndDate' is before 'scheduleStartDate'.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160038': {
                category: 'REQUEST',
                description: 'The schedule id {schedule_id} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '160040': {
                category: 'BUSINESS',
                description:
                  "The 'scheduleTemplateId' is inactive. You cannot create or modify a schedule with an inactive 'scheduleTemplateId'.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['schedule'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateUserScheduleRequestSchema.annotate({
          description:
            'In the request payload: <strong>scheduleName</strong> is optional; <strong>preferredTriggerHour</strong>, <strong>preferredTriggerDayOfWeek</strong>, <strong>preferredTriggerDayOfMonth</strong>, <strong>scheduleStartDate</strong>, <strong>scheduleEndDate</strong>, and <strong>schemaVersion</strong> are conditional.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/schedule/:schedule_id',
    describeRoute({
      description:
        'This method deletes an existing schedule. Specify the schedule to delete using the <strong>schedule_id</strong> path parameter.',
      operationId: 'deleteSchedule',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160038': {
                category: 'REQUEST',
                description: 'The schedule id {schedule_id} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['schedule'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schedule/:schedule_id/download_result_file',
    describeRoute({
      description:
        'This method downloads the latest result file generated by the schedule. The response of this call is a compressed or uncompressed CSV, XML, or JSON file, with the applicable file extension (for example: csv.gz). Specify the <strong>schedule_id</strong> path parameter to download its last generated file.',
      operationId: 'getLatestResultFile',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(StreamingOutputSchema)),
            },
          },
          description: 'Success',
          headers: {
            'content-disposition': {
              schema: {
                description: 'It contains the file metadata like file name.',
                type: 'string',
              },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160021': {
                category: 'REQUEST',
                description: "No file found for 'schedule_id' {scheduleID}.",
                domain: 'API_FEED',
              },
              '160038': {
                category: 'REQUEST',
                description: 'The schedule id {schedule_id} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.inventory',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
            'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.analytics.readonly',
          ],
        },
      ],
      tags: ['schedule'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
