import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreateShipmentFromQuoteRequestSchema, ShipmentSchema } from '../components'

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

export const shipmentHandler = new Hono()
  .post(
    '/shipment/create_from_shipping_quote',
    describeRoute({
      description:
        'This method creates a "shipment" based on the <b>shippingQuoteId</b> and <b>rateId</b> values supplied in the request. The rate identified by the <b>rateId</b> value specifies the carrier and service for the package shipment, and the rate ID must be contained in the shipping quote identified by the <b>shippingQuoteId</b> value. Call <b>createShippingQuote</b> to retrieve a set of live shipping rates.  <br><br>When you create a shipment, eBay generates a shipping label that you can download and use to ship your package.  <br><br>In a <b>createFromShippingQuote</b> request, sellers can include a list of shipping options they want to add to the base service quoted in the selected rate. The list of available shipping options is specific to each quoted rate and if available, the options are listed in the rate container of the of the shipping quote.  <br><br>In addition to a configurable return-to location and other details about the shipment, the response to this method includes:  <ul><li>The shipping carrier and service to be used for the package shipment</li> <li>A list of selected shipping options, if any</li> <li>The shipment tracking number</li> <li>The total shipping cost (the sum cost of the base shipping service and any added options)</li></ul> When you create a shipment, your billing agreement account is charged the sum of the <b>baseShippingCost</b> and the total cost of any additional shipping options you might have selected. Use the URL returned in <b>labelDownloadUrl</b> field, or call <b>downloadLabelFile</b> with the <b>shipmentId</b> value from the response, to download a shipping label for your package. <p class="tablenote"><b>Important!</b> Sellers must set up their payment method with eBay before they can use this method to create a shipment and the associated shipping label.</p>',
      operationId: 'createFromShippingQuote',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShipmentSchema)) } },
          description: 'Created',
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
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '90030': {
                category: 'REQUEST',
                description: 'Payment could not be completed.',
                domain: 'API_LOGISTICS',
              },
              '90200': {
                category: 'REQUEST',
                description: 'The quote has expired. Please request a new quote.',
                domain: 'API_LOGISTICS',
              },
              '90210': {
                category: 'REQUEST',
                description: 'The quote has already been purchased. Please request a new quote.',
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
      tags: ['shipment'],
    }),
    validator('json', toStandardSchemaV1(CreateShipmentFromQuoteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId',
    describeRoute({
      description:
        'This method retrieves the shipment details for the specified shipment ID. Call <b>createFromShippingQuote</b> to generate a shipment ID.',
      operationId: 'getShipment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShipmentSchema)) } },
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
      tags: ['shipment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shipmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shipment/:shipmentId/cancel',
    describeRoute({
      description:
        "This method cancels the shipment associated with the specified shipment ID and the associated shipping label is deleted. When you cancel a shipment, the <b>totalShippingCost</b> of the canceled shipment is refunded to the account established by the user's billing agreement.  <br><br>Note that you cannot cancel a shipment if you have used the associated shipping label.",
      operationId: 'cancelShipment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ShipmentSchema)) } },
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
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '90260': {
                category: 'REQUEST',
                description: 'Cannot cancel shipment {shipmentId}',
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
      tags: ['shipment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shipmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipment/:shipmentId/download_label_file',
    describeRoute({
      description:
        'This method returns the shipping label file that was generated for the <b>shipmentId</b> value specified in the request. Call <b>createFromShippingQuote</b> to generate a shipment ID.  <br><br>Use the <code>Accept</code> HTTP header to specify the format of the returned file. The default file format is a PDF file. <!-- Are other options available? -->',
      operationId: 'downloadLabelFile',
      responses: {
        '200': {
          content: {
            'application/pdf': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
      tags: ['shipment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shipmentId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
