import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ShippingQuoteSchema, ShippingQuoteRequestSchema } from '../components'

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

export const shippingQuoteHandler = new Hono()
  .post(
    '/shipping_quote',
    describeRoute({
      description:
        'The <b>createShippingQuote</b> method returns a <i>shipping quote </i> that contains a list of live "rates."  <br><br>Each rate represents an offer made by a shipping carrier for a specific service and each offer has a live quote for the base service cost. Rates have a time window in which they are "live," and rates expire when their purchase window ends. If offered by the carrier, rates can include shipping options (and their associated prices), and users can add any offered shipping option to the base service should they desire.  Also, depending on the services required, rates can also include pickup and delivery windows.  <br><br>Each rate is for a single package and is based on the following information: <ul><li>The shipping origin</li> <li>The shipping destination</li> <li>The package size (weight and dimensions)</li></ul>  Rates are identified by a unique eBay-assigned <b>rateId</b> and rates are based on price points, pickup and delivery time frames, and other user requirements. Because each rate offered must be compliant with the eBay shipping program, all rates reflect eBay-negotiated prices.  <br><br>The various rates returned in a shipping quote offer the user a choice from which they can choose a shipping service that best fits their needs. Select the rate for your shipment and using the associated <b>rateId</b>, call <b>createFromShippingQuote</b> to create a shipment and generate a shipping label that you can use to ship the package.',
      operationId: 'createShippingQuote',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShippingQuoteSchema)) },
          },
          description: 'Created',
          'x-response-codes': {
            errors: {
              '90135': {
                category: 'REQUEST',
                description:
                  'The provided shipTo address does not match the destination address of the order(s).',
                domain: 'API_LOGISTICS',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '90010': {
                category: 'REQUEST',
                description: 'Missing field {fieldName}.',
                domain: 'API_LOGISTICS',
              },
              '90020': {
                category: 'REQUEST',
                description: 'Invalid field {fieldName}.',
                domain: 'API_LOGISTICS',
              },
              '90110': {
                category: 'REQUEST',
                description: 'The order {orderId} was not found on the platform.',
                domain: 'API_LOGISTICS',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '90100': {
                category: 'REQUEST',
                description: 'No shipping services available for the provided addresses.',
                domain: 'API_LOGISTICS',
              },
              '90120': {
                category: 'REQUEST',
                description: 'The package specification is incompatible with the destination.',
                domain: 'API_LOGISTICS',
              },
              '90130': {
                category: 'REQUEST',
                description: 'Order {orderId} is incompatible with our services.',
                domain: 'API_LOGISTICS',
              },
              '90133': {
                category: 'REQUEST',
                description: 'Maximum number of orders exceeded. Current limitation is 10.',
                domain: 'API_LOGISTICS',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '90000': {
                category: 'APPLICATION',
                description: 'A system error has occurred.',
                domain: 'API_LOGISTICS',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.logistics'] }],
      tags: ['shipping_quote'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ShippingQuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping_quote/:shippingQuoteId',
    describeRoute({
      description:
        'This method retrieves the complete details of the shipping quote associated with the specified <b>shippingQuoteId</b> value.  <br><br>A "shipping quote" pertains to a single specific package and contains a set of shipping "rates" that quote the cost to ship the package by different shipping carriers and services. The quotes are based on the package\'s origin, destination, and size.  <br><br>Call <b>createShippingQuote</b> to create a <b>shippingQuoteId</b>.',
      operationId: 'getShippingQuote',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShippingQuoteSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '90005': {
                category: 'REQUEST',
                description: 'The resource could not be found.',
                domain: 'API_LOGISTICS',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '90000': {
                category: 'APPLICATION',
                description: 'A system error has occurred.',
                domain: 'API_LOGISTICS',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.logistics'] }],
      tags: ['shipping_quote'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shippingQuoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
