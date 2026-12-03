import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventItemSearchResponseSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(EventItemSearchResponseSchema)),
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
    toStandardSchemaV1(
      Type.Object({
        category_ids: Type.Optional(Type.String()),
        delivery_country: Type.Optional(Type.String()),
        event_ids: Type.String(),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
