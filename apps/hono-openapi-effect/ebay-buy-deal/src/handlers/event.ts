import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EventSchema, EventSearchResponseSchema } from '../components'

export const eventHandler = new Hono()
  .get(
    '/event',
    describeRoute({
      description:
        'This method returns paginated results containing all eBay events for the specified marketplace. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventSearchResponseSchema)),
            },
          },
          description: 'OK',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '180001': {
                category: 'REQUEST',
                description:
                  'Invalid, missing or unsupported marketplace. Please refer to documentation.',
                domain: 'API_DEAL',
              },
              '180002': {
                category: 'REQUEST',
                description: 'The specified limit is invalid. Maximum value supported is 100.',
                domain: 'API_DEAL',
              },
              '180003': {
                category: 'REQUEST',
                description: 'The specified offset is invalid.',
                domain: 'API_DEAL',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '180009': {
                category: 'REQUEST',
                description: 'Not authorized. Please contact developer support for assistance.',
                domain: 'API_DEAL',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '180000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_DEAL',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/buy.deal'] }],
      tags: ['event'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_id',
    describeRoute({
      description:
        'This method retrieves the details for an eBay event. The result set contains detailed information associated with the specified event ID, such as applicable coupons, start and end dates, and event terms. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
      operationId: 'getEvent',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EventSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '180009': {
                category: 'REQUEST',
                description: 'Not authorized. Please contact developer support for assistance.',
                domain: 'API_DEAL',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '180004': {
                category: 'REQUEST',
                description: 'The event Id is invalid for the requested marketplace.',
                domain: 'API_DEAL',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '180000': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
                domain: 'API_DEAL',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/buy.deal'] }],
      tags: ['event'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
