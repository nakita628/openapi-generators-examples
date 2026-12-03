import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ScheduleTemplateCollectionSchema, ScheduleTemplateResponseSchema } from '../components'

export const scheduleTemplateHandler = new Hono()
  .get(
    '/schedule_template',
    describeRoute({
      description:
        'This method retrieves an array containing the details and status of all schedule templates based on the specified <strong>feed_type</strong>. Use this method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
      operationId: 'getScheduleTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduleTemplateCollectionSchema)),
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
  .get(
    '/schedule_template/:schedule_template_id',
    describeRoute({
      description:
        'This method retrieves the details of the specified template. Specify the template to retrieve using the <strong>schedule_template_id</strong> path parameter. Use the <strong>getScheduleTemplates</strong> method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
      operationId: 'getScheduleTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScheduleTemplateResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160039': {
                category: 'REQUEST',
                description:
                  'The schedule template id {schedule_template_id} does not exist. Please provide a valid schedule template id as contained in the documentation or by calling the getScheduleTemplates method.',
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ schedule_template_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
