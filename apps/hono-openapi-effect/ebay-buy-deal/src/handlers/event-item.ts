import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EventItemSearchResponseSchema } from '../components'

export const eventItemHandler = new Hono().get(
  '/event_item',
  describeRoute({
    description:
      'This method returns a paginated set of event items. The result set contains all event items associated with the specified search criteria and marketplace ID. Request headers This method uses the X-EBAY-C-ENDUSERCTX request header to support revenue sharing for eBay Partner Networks and to improve the accuracy of shipping and delivery time estimations. For details see, Request headers in the Buying Integration Guide. Restrictions This method can return a maximum of 10,000 items. For a list of supported sites and other restrictions, see API Restrictions. eBay Partner Network: In order to receive a commission for your sales, you must use the URL returned in the itemAffiliateWebUrl field to forward your buyer to the ebay.com site.',
    operationId: 'getEventItems',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EventItemSearchResponseSchema)),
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
            '180004': {
              category: 'REQUEST',
              description: 'The event Id is invalid.',
              domain: 'API_DEAL',
            },
            '180005': {
              category: 'REQUEST',
              description:
                'category_ids length exceeded. Please check documentation for maximum values supported.',
              domain: 'API_DEAL',
            },
            '180006': {
              category: 'REQUEST',
              description: 'event_ids length exceeded. Maximum supported is one.',
              domain: 'API_DEAL',
            },
            '180008': {
              category: 'REQUEST',
              description: 'Missing eventId. Please provide a valid event Id for the marketplace.',
              domain: 'API_DEAL',
            },
            '180010': {
              category: 'REQUEST',
              description:
                "Invalid filter for 'delivery_country'. Please refer to the documentation for supported values.",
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
    tags: ['event_item'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        category_ids: Schema.optionalKey(Schema.String),
        delivery_country: Schema.optionalKey(Schema.String),
        event_ids: Schema.String,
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
