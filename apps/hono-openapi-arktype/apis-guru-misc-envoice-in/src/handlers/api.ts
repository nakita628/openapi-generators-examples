import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AdditionalClientEmailApiModelSchema,
  ChangeOrderStatusApiModelSchema,
  ChangeStatusApiModelSchema,
  ClientCreateApiModelSchema,
  ClientDeleteApiModelSchema,
  ClientDetailsApiModelSchema,
  ClientUpdateApiModelSchema,
  CountryDetailsApiModelSchema,
  CurrencyDetailsApiModelSchema,
  EstimationChangeStatusApiModelSchema,
  EstimationCreateApiModelSchema,
  EstimationDeleteApiModelSchema,
  EstimationFullDetailsApiModelSchema,
  EstimationGatewayApiModelSchema,
  EstimationUpdateApiModelSchema,
  EstimationUriApiModelSchema,
  InvoiceSchema,
  InvoiceCategoryApiModelSchema,
  InvoiceCategoryCreateApiModelSchema,
  InvoiceCategoryDeleteApiModelSchema,
  InvoiceCategoryUpdateApiModelSchema,
  InvoiceCreateApiModelSchema,
  InvoiceDeleteApiModelSchema,
  InvoiceFullDetailsApiModelSchema,
  InvoiceGatewayApiModelSchema,
  InvoiceUpdateApiModelSchema,
  InvoiceUriApiModelSchema,
  ListResultEstimationDetailsApiModelSchema,
  ListResultInvoiceCategoryApiModelSchema,
  ListResultInvoiceDetailsApiModelSchema,
  ListResultOrderDetailsApiModelSchema,
  ListResultPaymentLinkSchema,
  ListResultProductDetailsApiModelSchema,
  OrderCreateApiModelSchema,
  OrderDeleteApiModelSchema,
  OrderFullDetailsApiModelSchema,
  OrderShippingDetailsApiModelSchema,
  PaymentGatewayDetailsApiModelSchema,
  PaymentLinkSchema,
  PaymentLinkUriApiModelSchema,
  ProductCreateApiModelSchema,
  ProductDeleteApiModelSchema,
  ProductFullDetailsApiModelSchema,
  ProductGatewayApiModelSchema,
  ProductUpdateApiModelSchema,
  SendEstimationToClientApiModelSchema,
  SendInvoiceToAccountantApiModelSchema,
  SendInvoiceToClientApiModelSchema,
  TaxCreateApiModelSchema,
  TaxDeleteApiModelSchema,
  TaxDetailsApiModelSchema,
  TaxUpdateApiModelSchema,
  UILanguageDetailsApiModelSchema,
  WorkTypeCreateApiModelSchema,
  WorkTypeDeleteApiModelSchema,
  WorkTypeDetailsApiModelSchema,
  WorkTypeUpdateApiModelSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/client/all',
    describeRoute({
      operationId: 'ClientApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ClientDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(ClientDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(ClientDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(ClientDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(ClientDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all clients for the account',
      tags: ['Client'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/candelete',
    describeRoute({
      operationId: 'ClientApi_CanDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/html': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
          },
          description: 'OK',
        },
      },
      summary: 'Check if the provided client can be deleted',
      tags: ['Client'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/delete',
    describeRoute({
      operationId: 'ClientApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing client',
      tags: ['Client'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ClientDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of client to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/details',
    describeRoute({
      operationId: 'ClientApi_Details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ClientDetailsApiModelSchema) },
            'application/xml': { schema: resolver(ClientDetailsApiModelSchema) },
            'text/html': { schema: resolver(ClientDetailsApiModelSchema) },
            'text/json': { schema: resolver(ClientDetailsApiModelSchema) },
            'text/xml': { schema: resolver(ClientDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return client details. Activities and invoices included.',
      tags: ['Client'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/new',
    describeRoute({
      operationId: 'ClientApi_New',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a client',
      tags: ['Client'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ClientCreateApiModelSchema),
    validator(
      'form',
      type({
        'AdditionalEmails?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AdditionalClientEmailApiModelSchema).array(),
          )
          .describe('Client additional emails contact for CC'),
        'Address?': type('string').describe('Client business address'),
        'ClientCountryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicates the country where the clients is from'),
        'ClientCurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicates the default system currency used by the user for the client'),
        'CompanyRegistrationNumber?': type('string').describe(
          "Client's Company Registration Number",
        ),
        'DefaultDueDateInDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Client custom payment terms'),
        'Email?': type('string').describe('Client email'),
        'Name?': type('string').describe('Name of the client'),
        'PhoneNumber?': type('string').describe('Client phone numer'),
        'UiLanguageId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Hold a value of the language in which the invoice will be sent'),
        'Vat?': type('string').describe("Client's VAT number"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/update',
    describeRoute({
      operationId: 'ClientApi_Update',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update an existing client',
      tags: ['Client'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ClientUpdateApiModelSchema),
    validator(
      'form',
      type({
        'AdditionalEmails?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(AdditionalClientEmailApiModelSchema).array(),
          )
          .describe('Client additional emails contact for CC'),
        'Address?': type('string').describe('Client business address'),
        'ClientCountryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicates the country where the clients is from'),
        'ClientCurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicates the default system currency used by the user for the client'),
        'CompanyRegistrationNumber?': type('string').describe(
          "Client's Company Registration Number",
        ),
        'DefaultDueDateInDays?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Client custom payment terms'),
        'Email?': type('string').describe('Client email'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Entity id'),
        'Name?': type('string').describe('Name of the client'),
        'PhoneNumber?': type('string').describe('Client phone numer'),
        'UiLanguageId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Hold a value of the language in which the invoice will be sent'),
        'Vat?': type('string').describe("Client's VAT number"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/all',
    describeRoute({
      operationId: 'EstimationApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListResultEstimationDetailsApiModelSchema) },
            'application/xml': { schema: resolver(ListResultEstimationDetailsApiModelSchema) },
            'text/html': { schema: resolver(ListResultEstimationDetailsApiModelSchema) },
            'text/json': { schema: resolver(ListResultEstimationDetailsApiModelSchema) },
            'text/xml': { schema: resolver(ListResultEstimationDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all estimation for the account',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/changestatus',
    describeRoute({
      operationId: 'EstimationApi_ChangeStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/html': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
          },
          description: 'OK',
        },
      },
      summary: 'Change estimation status',
      tags: ['Estimation'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', EstimationChangeStatusApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Estimation Id'),
        'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
          'New status of the estimation',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/convert',
    describeRoute({
      operationId: 'EstimationApi_Convert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Convert the estimation to an invoice',
      tags: ['Estimation'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', type('number.integer >= -2147483648 & number.integer <= 2147483647')),
    validator(
      'form',
      type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/delete',
    describeRoute({
      operationId: 'EstimationApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing estimation',
      tags: ['Estimation'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', EstimationDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of estimation to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/details',
    describeRoute({
      operationId: 'EstimationApi_Details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(EstimationFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return estimation data',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/new',
    describeRoute({
      operationId: 'EstimationApi_New',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(EstimationFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an estimation',
      tags: ['Estimation'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', EstimationCreateApiModelSchema),
    validator(
      'form',
      type({
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of estimation attachments'),
        'ClientId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The client to whom this estimation is assigned'),
        'ClonedFromId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicate from which estimation this estimation has been cloned from'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the currency for the estimation amounts'),
        'ExpiresOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the estimation will be proclamed as due'),
        'IssuedOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the estimation was issued'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Amount per unit'),
                'Description?': type('string').describe(
                  'Additional description attached to the estimation item',
                ),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage for the overall amount'),
                'Quantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Quantity in total used for the work type'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Tax applied on the item'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Task percentage. Ex: 18%'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Work type (Name of the service)'),
              }),
            ).array(),
          )
          .describe('List of estimation items'),
        'Notes?': type('string').describe('Internal note regarding the estimation'),
        'Number?': type('string').describe('Unique estimation number'),
        'PaymentGateways?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EstimationGatewayApiModelSchema).array(),
          )
          .describe('List of enabled payment gateways for this estimation'),
        'PoNumber?': type('string').describe('Unique number generated by the buyer'),
        'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
          'Indicate the status of the estimation (paid/unpaid/overdue)',
        ),
        'Terms?': type('string').describe('Terms of agreement'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/sendtoclient',
    describeRoute({
      operationId: 'EstimationApi_SendToClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided estimation to the client',
      tags: ['Estimation'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', SendEstimationToClientApiModelSchema),
    validator(
      'form',
      type({
        'AttachPdf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should attach pdf file'),
        'EstimationId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the estimation'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the estimation'),
        'Message?': type('string').describe('Message to be embedded in the email'),
        'SendToSelf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should email copy be send to self'),
        'Subject?': type('string').describe('Subject for the email'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/status',
    describeRoute({
      operationId: 'EstimationApi_Status',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type("'Draft' | 'Accepted' | 'Rejected'")) },
            'application/xml': { schema: resolver(type("'Draft' | 'Accepted' | 'Rejected'")) },
            'text/html': { schema: resolver(type("'Draft' | 'Accepted' | 'Rejected'")) },
            'text/json': { schema: resolver(type("'Draft' | 'Accepted' | 'Rejected'")) },
            'text/xml': { schema: resolver(type("'Draft' | 'Accepted' | 'Rejected'")) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve the status of the estimation',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/update',
    describeRoute({
      operationId: 'EstimationApi_Update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(EstimationFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(EstimationFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing estimation',
      tags: ['Estimation'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', EstimationUpdateApiModelSchema),
    validator(
      'form',
      type({
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Id of estimation attachment'),
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of estimation attachments'),
        'ClientId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The client to whom this estimation is assigned'),
        'ClonedFromId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicate from which estimation this estimation has been cloned from'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the currency for the estimation amounts'),
        'ExpiresOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the estimation will be proclamed as due'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('estimation id'),
        'IssuedOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the estimation was issued'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Amount per unit'),
                'Description?': type('string').describe(
                  'Additional description attached to the estimation item',
                ),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage for the overall amount'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Id of estimation item'),
                'Quantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Quantity in total used for the work type'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Tax applied on the item'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Task percentage. Ex: 18%'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Work type (Name of the service)'),
              }),
            ).array(),
          )
          .describe('List of estimation items'),
        'Notes?': type('string').describe('Internal note regarding the estimation'),
        'Number?': type('string').describe('Unique estimation number'),
        'PaymentGateways?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(EstimationGatewayApiModelSchema).array(),
          )
          .describe('List of enabled payment gateways for this estimation'),
        'PoNumber?': type('string').describe('Unique number generated by the buyer'),
        'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
          'Indicate the status of the estimation (paid/unpaid/overdue)',
        ),
        'Terms?': type('string').describe('Terms of agreement'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/estimation/uri',
    describeRoute({
      operationId: 'EstimationApi_Uri',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(EstimationUriApiModelSchema) },
            'application/xml': { schema: resolver(EstimationUriApiModelSchema) },
            'text/html': { schema: resolver(EstimationUriApiModelSchema) },
            'text/json': { schema: resolver(EstimationUriApiModelSchema) },
            'text/xml': { schema: resolver(EstimationUriApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's invoice",
      tags: ['Estimation'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/countries',
    describeRoute({
      operationId: 'GeneralApi_Countries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CountryDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(CountryDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(CountryDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(CountryDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(CountryDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported countries',
      tags: ['General'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/currencies',
    describeRoute({
      operationId: 'GeneralApi_Currencies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(CurrencyDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(CurrencyDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(CurrencyDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(CurrencyDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(CurrencyDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported currencies',
      tags: ['General'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/dateformats',
    describeRoute({
      operationId: 'GeneralApi_DateFormats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/html': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported Date Formats',
      tags: ['General'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/uilanguages',
    describeRoute({
      operationId: 'GeneralApi_UiLanguages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(UILanguageDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(UILanguageDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(UILanguageDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(UILanguageDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(UILanguageDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported UI languages',
      tags: ['General'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/all',
    describeRoute({
      operationId: 'InvoiceApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListResultInvoiceDetailsApiModelSchema) },
            'application/xml': { schema: resolver(ListResultInvoiceDetailsApiModelSchema) },
            'text/html': { schema: resolver(ListResultInvoiceDetailsApiModelSchema) },
            'text/json': { schema: resolver(ListResultInvoiceDetailsApiModelSchema) },
            'text/xml': { schema: resolver(ListResultInvoiceDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all invoices for the account',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/allcategories',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListResultInvoiceCategoryApiModelSchema) },
            'application/xml': { schema: resolver(ListResultInvoiceCategoryApiModelSchema) },
            'text/html': { schema: resolver(ListResultInvoiceCategoryApiModelSchema) },
            'text/json': { schema: resolver(ListResultInvoiceCategoryApiModelSchema) },
            'text/xml': { schema: resolver(ListResultInvoiceCategoryApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all invoice categories for the account',
      tags: ['Invoice'],
    }),
    validator('query', type({ 'query?': 'string' })),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/changestatus',
    describeRoute({
      operationId: 'InvoiceApi_ChangeStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('boolean')) },
            'application/xml': { schema: resolver(type('boolean')) },
            'text/html': { schema: resolver(type('boolean')) },
            'text/json': { schema: resolver(type('boolean')) },
            'text/xml': { schema: resolver(type('boolean')) },
          },
          description: 'OK',
        },
      },
      summary: 'Change invoice status',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ChangeStatusApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Invoice Id'),
        'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
          'New status of the invoice',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/delete',
    describeRoute({
      operationId: 'InvoiceApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', InvoiceDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of invoice to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/deletecategory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice category',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', InvoiceCategoryDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/details',
    describeRoute({
      operationId: 'InvoiceApi_Details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return invoice data',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/new',
    describeRoute({
      operationId: 'InvoiceApi_New',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an invoice',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', InvoiceCreateApiModelSchema),
    validator(
      'form',
      type({
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of invoice attachments'),
        'ClientId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The client to whom this invoice is assigned'),
        'ClonedFromId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicate from which invoice this invoice has been cloned from'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the currency for the invoice amounts'),
        'Duedate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the invoice will be proclamed as due'),
        'InvoiceCategoryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Hold the id of the invoice category'),
        'IssuedOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the invoice was issued'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Amount per unit'),
                'Description?': type('string').describe(
                  'Additional description attached to the invoice item',
                ),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage for the overall amount'),
                'Quantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Quantity in total used for the work type'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Tax applied on the item'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Task percentage. Ex: 18%'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Work type (Name of the service)'),
              }),
            ).array(),
          )
          .describe('List of invoice items'),
        'Notes?': type('string').describe('Internal note regarding the invoice'),
        'Number?': type('string').describe('Unique invoice number'),
        'PaymentGateways?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(InvoiceGatewayApiModelSchema).array(),
          )
          .describe('List of enabled payment gateways for this invoice'),
        'PoNumber?': type('string').describe('Unique number generated by the buyer'),
        'RecurringProfile?': type({
          'DayOfMonth?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Day of month when the recurrance should happen'),
          'DayOfWeek?': type(
            "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
          ).describe('Day when the recurrance should happen'),
          'DueDateInDays?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Total number of days for the client to pay the invoice after issuing it'),
          'EndOfRecurrance?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Indcate the date when the recurrance should stop'),
          'Month?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Month when the recurrance should happen'),
          'RecurrancePattern?': type("'Daily' | 'Weekly' | 'Monthly' | 'Yearly'").describe(
            'How often the recurrance occurs',
          ),
          'RecurranceValue?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week'),
          'StartOfRecurrance?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Indcate the date when the recurrance has started'),
          'Status?': type("'Pending' | 'Active' | 'Cancelled' | 'Finished'").describe(
            'The status of the recurrance',
          ),
          'Title?': type('string').describe(
            'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
          ),
        }).describe('Definition of invoice recurring profile'),
        'RecurringProfileId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Hold the id of the recurring profile'),
        'ShouldSendReminders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should send email reminders to client?'),
        'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
          'Indicate the status of the invoice (paid/unpaid/overdue)',
        ),
        'Terms?': type('string').describe('Terms of agreement'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/newcategory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'text/html': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'text/json': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceCategoryApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an invoice category',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', InvoiceCategoryCreateApiModelSchema),
    validator('form', InvoiceCategoryCreateApiModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/pdf',
    describeRoute({
      operationId: 'InvoiceApi_Pdf',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceUriApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceUriApiModelSchema) },
            'text/html': { schema: resolver(InvoiceUriApiModelSchema) },
            'text/json': { schema: resolver(InvoiceUriApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceUriApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return the PDF for the invoice',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'signedVersion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoaccountant',
    describeRoute({
      operationId: 'InvoiceApi_SendToAccountant',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the accountant',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', SendInvoiceToAccountantApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the invoice'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoclient',
    describeRoute({
      operationId: 'InvoiceApi_SendToClient',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the client',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', SendInvoiceToClientApiModelSchema),
    validator(
      'form',
      type({
        'AttachPdf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should attach pdf file'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the invoice'),
        'InvoiceId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the invoice'),
        'Message?': type('string').describe('Message to be embedded in the email'),
        'SendToSelf?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should email copy be send to self'),
        'Subject?': type('string').describe('Subject for the email'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/status',
    describeRoute({
      operationId: 'InvoiceApi_Status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'")),
            },
            'application/xml': {
              schema: resolver(type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'")),
            },
            'text/html': {
              schema: resolver(type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'")),
            },
            'text/json': {
              schema: resolver(type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'")),
            },
            'text/xml': {
              schema: resolver(type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'")),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve the status of the invoice',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/update',
    describeRoute({
      operationId: 'InvoiceApi_Update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing invoice',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', InvoiceUpdateApiModelSchema),
    validator(
      'form',
      type({
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Id of invoice attachment'),
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of invoice attachments'),
        'ClientId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The client to whom this invoice is assigned'),
        'ClonedFromId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Indicate from which invoice this invoice has been cloned from'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the currency for the invoice amounts'),
        'Duedate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the invoice will be proclamed as due'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Invoice id'),
        'InvoiceCategoryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Hold the id of the invoice category'),
        'IssuedOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Indicates when the invoice was issued'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Amount per unit'),
                'Description?': type('string').describe(
                  'Additional description attached to the invoice item',
                ),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage for the overall amount'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Id of invoice item'),
                'Quantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Quantity in total used for the work type'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Tax applied on the item'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Task percentage. Ex: 18%'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Work type (Name of the service)'),
              }),
            ).array(),
          )
          .describe('List of invoice items'),
        'Notes?': type('string').describe('Internal note regarding the invoice'),
        'Number?': type('string').describe('Unique invoice number'),
        'PaymentGateways?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(InvoiceGatewayApiModelSchema).array(),
          )
          .describe('List of enabled payment gateways for this invoice'),
        'PoNumber?': type('string').describe('Unique number generated by the buyer'),
        'RecurringProfile?': type({
          'DayOfMonth?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Day of month when the recurrance should happen'),
          'DayOfWeek?': type(
            "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
          ).describe('Day when the recurrance should happen'),
          'DueDateInDays?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Total number of days for the client to pay the invoice after issuing it'),
          'EndOfRecurrance?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Indcate the date when the recurrance should stop'),
          'Month?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Month when the recurrance should happen'),
          'RecurrancePattern?': type("'Daily' | 'Weekly' | 'Monthly' | 'Yearly'").describe(
            'How often the recurrance occurs',
          ),
          'RecurranceValue?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week'),
          'StartOfRecurrance?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Indcate the date when the recurrance has started'),
          'Status?': type("'Pending' | 'Active' | 'Cancelled' | 'Finished'").describe(
            'The status of the recurrance',
          ),
          'Title?': type('string').describe(
            'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
          ),
        }).describe('Definition of invoice recurring profile'),
        'RecurringProfileId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Hold the id of the recurring profile'),
        'ShouldSendReminders?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Should send email reminders to client?'),
        'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
          'Indicate the status of the invoice (paid/unpaid/overdue)',
        ),
        'Terms?': type('string').describe('Terms of agreement'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/updatecategory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'text/html': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'text/json': { schema: resolver(InvoiceCategoryApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceCategoryApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing invoice category',
      tags: ['Invoice'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', InvoiceCategoryUpdateApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Entity id'),
        'Name?': type('string').describe('Category name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/uri',
    describeRoute({
      operationId: 'InvoiceApi_Uri',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvoiceUriApiModelSchema) },
            'application/xml': { schema: resolver(InvoiceUriApiModelSchema) },
            'text/html': { schema: resolver(InvoiceUriApiModelSchema) },
            'text/json': { schema: resolver(InvoiceUriApiModelSchema) },
            'text/xml': { schema: resolver(InvoiceUriApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's invoice",
      tags: ['Invoice'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/order/all',
    describeRoute({
      operationId: 'OrderApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListResultOrderDetailsApiModelSchema) },
            'application/xml': { schema: resolver(ListResultOrderDetailsApiModelSchema) },
            'text/html': { schema: resolver(ListResultOrderDetailsApiModelSchema) },
            'text/json': { schema: resolver(ListResultOrderDetailsApiModelSchema) },
            'text/xml': { schema: resolver(ListResultOrderDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all orders for the account',
      tags: ['Order'],
    }),
    validator(
      'query',
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/changeshippingdetails',
    describeRoute({
      operationId: 'OrderApi_ChangeShippingDetails',
      responses: { '204': { description: 'No Content' } },
      summary: 'Change order shipping details',
      tags: ['Order'],
    }),
    validator(
      'query',
      type({
        orderId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', OrderShippingDetailsApiModelSchema),
    validator(
      'form',
      type({
        'Address?': type('string').describe('Client street and number'),
        'CountryId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Client country id'),
        'Email?': type('string').describe('Client email'),
        'Name?': type('string').describe('Client name'),
        'PhoneNumber?': type('string').describe('Client phone number'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/changestatus',
    describeRoute({
      operationId: 'OrderApi_ChangeStatus',
      responses: { '204': { description: 'No Content' } },
      summary: 'Change order status',
      tags: ['Order'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ChangeOrderStatusApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Order Id'),
        'Reason?': type('string').describe('Reason for status change'),
        'Status?': type(
          "'PendingPayment' | 'Processing' | 'Shipped' | 'Completed' | 'OnHold' | 'Cancelled' | 'Refunded' | 'Failed'",
        ).describe('New status of the order'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/delete',
    describeRoute({
      operationId: 'OrderApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing order',
      tags: ['Order'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', OrderDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of order to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/order/details',
    describeRoute({
      operationId: 'OrderApi_Details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OrderFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(OrderFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(OrderFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(OrderFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(OrderFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return order details',
      tags: ['Order'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/new',
    describeRoute({
      operationId: 'OrderApi_New',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an order',
      tags: ['Order'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', OrderCreateApiModelSchema),
    validator(
      'form',
      type({
        'AfterPaymentDescription?': type('string').describe('After payment description'),
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of Order attachments'),
        'CouponCode?': type('string').describe('Coupon to apply in order to get the discount'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Foreign key Currency'),
        'Description?': type('string').describe('Product description'),
        'DiscountAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Discount amount'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Work item cost'),
                'Description?': type('string').describe('General description'),
                'ProductItemId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key product item id'),
                'Quantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Work item quantity'),
                'ReferenceId?': type('string').describe('Order SKU'),
                'SubTotalAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Subtotal amount of product'),
                'TaxAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Tax amount'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key Tax id'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Tax percentage'),
                'TotalAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Total amount of product'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key work type id'),
              }),
            ).array(),
          )
          .describe('List of Order items'),
        'Name?': type('string').describe('Product alias'),
        'Note?': type('string').describe('Customer note to seller'),
        'OrderBillingDetails?': type({
          'Address?': type('string').describe('Client street and number'),
          'CountryId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Client country id'),
          'Email?': type('string').describe('Client email'),
          'Name?': type('string').describe('Client name'),
          'PhoneNumber?': type('string').describe('Client phone number'),
        }),
        'OrderShippingDetails?': type({
          'Address?': type('string').describe('Client street and number'),
          'CountryId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe('Client country id'),
          'Email?': type('string').describe('Client email'),
          'Name?': type('string').describe('Client name'),
          'PhoneNumber?': type('string').describe('Client phone number'),
        }),
        'ProductId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Product id'),
        'Referral?': type('string').describe('Represent the referral for this order'),
        'ShippingAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Cost for shipping the product'),
        'ShippingDescription?': type('string').describe('Client instructions for shipping'),
        'Status?': type(
          "'PendingPayment' | 'Processing' | 'Shipped' | 'Completed' | 'OnHold' | 'Cancelled' | 'Refunded' | 'Failed'",
        ).describe('Order status'),
        'SubTotalAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Sub total amount'),
        'TaxAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Tax amount'),
        'TotalAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Total amount'),
        'WhatHappensNextDescription?': type('string').describe('What happens next description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment/supported',
    describeRoute({
      operationId: 'PaymentApi_Supported',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(PaymentGatewayDetailsApiModelSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(PaymentGatewayDetailsApiModelSchema).array()),
            },
            'text/html': { schema: resolver(type(PaymentGatewayDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(PaymentGatewayDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(PaymentGatewayDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all supported payment gateways (no currencies means all are supported)',
      tags: ['Payment'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/paymentlink/all',
    describeRoute({
      operationId: 'PaymentLinkApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListResultPaymentLinkSchema) },
            'application/xml': { schema: resolver(ListResultPaymentLinkSchema) },
            'text/html': { schema: resolver(ListResultPaymentLinkSchema) },
            'text/json': { schema: resolver(ListResultPaymentLinkSchema) },
            'text/xml': { schema: resolver(ListResultPaymentLinkSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'query',
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/delete',
    describeRoute({
      operationId: 'PaymentLinkApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing payment link',
      tags: ['PaymentLink'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', PaymentLinkSchema),
    validator(
      'form',
      type({
        'AccessToken?': 'string',
        'Client?': type({
          'Address?': 'string',
          'ClientCountryId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ClientCurrencyId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'CompanyRegistrationNumber?': 'string',
          'DefaultDueDateInDays?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Email?': 'string',
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Name?': 'string',
          'PhoneNumber?': 'string',
          'UiLanguageId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'UserId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Vat?': 'string',
        }),
        'ClientId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Currency?': type({
          'Code?': 'string',
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Name?': 'string',
          'Symbol?': 'string',
          'Value?': 'string',
        }),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'DiscountAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Invoice?': type({
          'AccessToken?': 'string',
          'Activities?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'EstimationId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'EstimationNumber?': 'string',
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceNumber?': 'string',
                'Link?': 'string',
                'Message?': 'string',
                'OrderId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'OrderNumber?': 'string',
                'Type?': type.enumerated(
                  'Created',
                  'Draft',
                  'Cloned',
                  'SentViaEmail',
                  'SentViaSms',
                  'SentReminderViaEmail',
                  'SentReminderViaSms',
                  'Opened',
                  'Viewed',
                  'Rejected',
                  'Updated',
                  'Paid',
                  'Unpaid',
                  'Overdue',
                  'NewManualPayment',
                  'NewPaymentWithPaypal',
                  'NewPaymentWithStripe',
                  'NewPaymentWithPayoneer',
                  'SentToAccountant',
                  'DownloadedAsPdf',
                  'MarkAsPaidByTheClient',
                  'OpenedAttachment',
                  'NewPaymentWithSquare',
                  'NewPaymentWithKlikAndPay',
                  'NewPaymentWithRazorpay',
                  'NewPaymentWithWepay',
                  'NewPaymentWithHalkbank',
                  'ChangeStatus',
                  'OrderUpdated',
                  'OrderCreated',
                  'NewPaymentWithTwoCheckout',
                  'NewPaymentWithPaymentWall',
                  'NewPaymentWithBamboraEU',
                  'NewPaymentWithBamboraNA',
                  'Void',
                  'NewPaymentWithNlb',
                  'NewPaymentWithAuthorizeNet',
                  'NewPaymentWithBraintree',
                  'EstimationCreated',
                  'EstimationDraft',
                  'EstimationCloned',
                  'EstimationSentViaEmail',
                  'EstimationOpened',
                  'EstimationViewed',
                  'EstimationAccepted',
                  'EstimationRejected',
                  'EstimationUpdated',
                  'EstimationDownloadedAsPdf',
                  'InvoiceDigitallySigned',
                ),
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
          'Attachments?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Link?': 'string',
                'ObfuscatedFileName?': 'string',
                'OriginalFileName?': 'string',
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'Type?': "'External' | 'Uploaded'",
              }),
            ).array(),
          ),
          'ClientId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ClonedFromId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'CurrencyId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'DiscountAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Duedate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'EnablePartialPayments?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'EstimationId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'InvoiceCategoryId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'IsDigitallySigned?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'IssuedOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Items?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'Description?': 'string',
                'DiscountAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'DiscountPercentage?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Quantity?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'SubTotalAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'TaxAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'TaxPercentage?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'TotalAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
          'Notes?': 'string',
          'Number?': 'string',
          'OrderId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'PaymentGateways?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Name?': 'string',
              }),
            ).array(),
          ),
          'PaymentLinkId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Payments?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Amount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Invoice?': InvoiceSchema,
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'IsAutomatic?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'Note?': 'string',
                'PaidOn?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'ReferenceId?': 'string',
                'Type?': type.enumerated(
                  'Other',
                  'Paypal',
                  'Stripe',
                  'Payoneer',
                  'Bank',
                  'Cash',
                  'Cheque',
                  'Ach',
                  'Sepa',
                  'Square',
                  'KlikAndPay',
                  'Razorpay',
                  'Wepay',
                  'Halkbank',
                  'TwoCheckout',
                  'PaymentWall',
                  'BamboraEU',
                  'BamboraNA',
                  'Nlb',
                  'AuthorizeNet',
                  'Braintree',
                ),
              }),
            ).array(),
          ),
          'PoNumber?': 'string',
          'RecurringProfileId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ShouldSendReminders?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'Status?': "'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'",
          'SubTotalAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TaxAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Terms?': 'string',
          'TotalAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'UserId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        }),
        'Items?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'Cost?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'DiscountAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'DiscountPercentage?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'PaymentLinkId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Quantity?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'SubTotalAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'Tax?': type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Name?': 'string',
                'Percentage?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
              'TaxAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'TaxId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'TaxPercentage?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'TotalAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'WorkType?': type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Title?': 'string',
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
              'WorkTypeId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            }),
          ).array(),
        ),
        'Number?': 'string',
        'SubTotalAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'TaxAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'TotalAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'User?': type({
          'ActionNotificationsLastReadOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Email?': 'string',
          'ExternalConnections?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'AccessToken?': 'string',
                'AccessTokenSecret?': 'string',
                'Data?': 'string',
                'ExpiresOn?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'ExternalUserId?': 'string',
                'ExternalUsername?': 'string',
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Provider?': 'string',
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
          'HasBeenOnboarded?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'IsLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'IsVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'KnowledgeNotificationsLastReadOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'LastSeenOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Name?': 'string',
          'Password?': 'string',
          'PasswordSalt?': 'string',
          'ReferralPath?': 'string',
          'ReferredUsers?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ReferrerKey?': 'string',
          'Settings?': type({
            'AccountantEmail?': 'string',
            'Address?': 'string',
            'ApiKey?': 'string',
            'ApiSecret?': 'string',
            'BackgroundImage?': 'string',
            'Bank?': 'string',
            'BankAccount?': 'string',
            'Cname?': 'string',
            'CompanyRegistrationNumber?': 'string',
            'Country?': type({
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'Value?': 'string',
            }),
            'CountryId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Currency?': type({
              'Code?': 'string',
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'Symbol?': 'string',
              'Value?': 'string',
            }),
            'CurrencyId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'CurrencySymbol?': 'string',
            'DefaultDateFormat?': 'string',
            'DefaultDueDateInDays?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'DoNotTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'EnableClientPortal?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'EnablePredictiveInvoicing?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'EnableRecurringInvoicing?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'HasInvoiceLogo?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'Iban?': 'string',
            'Id?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'InvoiceTemplate?': "'Default' | 'Template1' | 'Template2'",
            'InvoiceTemplateColorHex?': 'string',
            'PhoneNumber?': 'string',
            'Profession?':
              "'Other' | 'DesignAndCreative' | 'SoftwareDevelopment' | 'ContentWritingAndMarketing' | 'Freelancers' | 'Consultants' | 'Smes' | 'Enterprise' | 'ECommerce' | 'Individual'",
            'ReceiveSmsNotifications?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'ReferralProgram?': "'Enabled' | 'Disabled'",
            'StoreCheckoutFields?': "'ShowMinimumRequiredFields' | 'ShowAllFields'",
            'StoreColorHex?': 'string',
            'StoreCurrency?': type({
              'Code?': 'string',
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'Symbol?': 'string',
              'Value?': 'string',
            }),
            'StoreCurrencyId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'StoreCustomJavaScript?': 'string',
            'StoreDescription?': 'string',
            'StoreEmail?': 'string',
            'StoreLanguage?': type({
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'UiCulture?': 'string',
            }),
            'StoreLanguageId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'StoreName?': 'string',
            'StorePurchaseEmailMessage?': 'string',
            'StorePurchaseThankYouMessage?': 'string',
            'StoreTextColorHex?': 'string',
            'StoreUrl?': 'string',
            'SubscribeToProductEmails?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'Swift?': 'string',
            'Terms?': 'string',
            'UserId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'UserSignature?': 'string',
            'VatNumber?': 'string',
            'YearsOfExperience?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          }),
          'Status?': "'Normal' | 'Fraudlent' | 'Locked'",
          'SubscriptionPlan?': type({
            'CancellatedOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'CouponCode?': 'string',
            'CurrencyCode?': 'string',
            'ExternalIdentifier?': 'string',
            'Features?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'Api' | 'Teams' | 'Clients' | 'Shop' | 'PaymentLinks' | 'Cname'").array(),
            ),
            'HasDuePayment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'HasDuePaymentSince?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'Id?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Identifier?': 'string',
            'IsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'IsLifetime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'LastPaymentOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'MaxClients?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Name?': 'string',
            'OnHold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'OrderIdentifier?': 'string',
            'Price?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            'Recurrence?': "'Monthly' | 'Yearly'",
            'SaleId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'Status?': "'ActiveTrial' | 'ExpiredTrial' | 'Active' | 'Canceled' | 'Fraudlent'",
            'SystemCancelationReason?': "'FailToCaptureFee' | 'Fraud'",
            'TrialEndsOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'TrialNumberOfDays?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'TrialStartsOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'UserId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Version?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          }),
          'Type?': "'Anonymous' | 'Customer' | 'SystemAdministrator' | 'Collaborator'",
          'Username?': 'string',
          'VerifiedOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'YearsOfExperience?': "'One' | 'OneToThree' | 'ThreeToFive' | 'SixPlus'",
        }),
        'UserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/new',
    describeRoute({
      operationId: 'PaymentLinkApi_New',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', PaymentLinkSchema),
    validator(
      'form',
      type({
        'AccessToken?': 'string',
        'Client?': type({
          'Address?': 'string',
          'ClientCountryId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ClientCurrencyId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'CompanyRegistrationNumber?': 'string',
          'DefaultDueDateInDays?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Email?': 'string',
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Name?': 'string',
          'PhoneNumber?': 'string',
          'UiLanguageId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'UserId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Vat?': 'string',
        }),
        'ClientId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Currency?': type({
          'Code?': 'string',
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Name?': 'string',
          'Symbol?': 'string',
          'Value?': 'string',
        }),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'DiscountAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'Invoice?': type({
          'AccessToken?': 'string',
          'Activities?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'EstimationId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'EstimationNumber?': 'string',
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceNumber?': 'string',
                'Link?': 'string',
                'Message?': 'string',
                'OrderId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'OrderNumber?': 'string',
                'Type?': type.enumerated(
                  'Created',
                  'Draft',
                  'Cloned',
                  'SentViaEmail',
                  'SentViaSms',
                  'SentReminderViaEmail',
                  'SentReminderViaSms',
                  'Opened',
                  'Viewed',
                  'Rejected',
                  'Updated',
                  'Paid',
                  'Unpaid',
                  'Overdue',
                  'NewManualPayment',
                  'NewPaymentWithPaypal',
                  'NewPaymentWithStripe',
                  'NewPaymentWithPayoneer',
                  'SentToAccountant',
                  'DownloadedAsPdf',
                  'MarkAsPaidByTheClient',
                  'OpenedAttachment',
                  'NewPaymentWithSquare',
                  'NewPaymentWithKlikAndPay',
                  'NewPaymentWithRazorpay',
                  'NewPaymentWithWepay',
                  'NewPaymentWithHalkbank',
                  'ChangeStatus',
                  'OrderUpdated',
                  'OrderCreated',
                  'NewPaymentWithTwoCheckout',
                  'NewPaymentWithPaymentWall',
                  'NewPaymentWithBamboraEU',
                  'NewPaymentWithBamboraNA',
                  'Void',
                  'NewPaymentWithNlb',
                  'NewPaymentWithAuthorizeNet',
                  'NewPaymentWithBraintree',
                  'EstimationCreated',
                  'EstimationDraft',
                  'EstimationCloned',
                  'EstimationSentViaEmail',
                  'EstimationOpened',
                  'EstimationViewed',
                  'EstimationAccepted',
                  'EstimationRejected',
                  'EstimationUpdated',
                  'EstimationDownloadedAsPdf',
                  'InvoiceDigitallySigned',
                ),
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
          'Attachments?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Link?': 'string',
                'ObfuscatedFileName?': 'string',
                'OriginalFileName?': 'string',
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
                'Type?': "'External' | 'Uploaded'",
              }),
            ).array(),
          ),
          'ClientId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ClonedFromId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'CurrencyId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'DiscountAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Duedate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'EnablePartialPayments?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'EstimationId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'InvoiceCategoryId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'IsDigitallySigned?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'IssuedOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Items?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'Description?': 'string',
                'DiscountAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'DiscountPercentage?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Quantity?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'SubTotalAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'TaxAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'TaxPercentage?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'TotalAmount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
          'Notes?': 'string',
          'Number?': 'string',
          'OrderId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'PaymentGateways?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Name?': 'string',
              }),
            ).array(),
          ),
          'PaymentLinkId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'Payments?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Amount?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Invoice?': InvoiceSchema,
                'InvoiceId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'IsAutomatic?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'Note?': 'string',
                'PaidOn?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'ReferenceId?': 'string',
                'Type?': type.enumerated(
                  'Other',
                  'Paypal',
                  'Stripe',
                  'Payoneer',
                  'Bank',
                  'Cash',
                  'Cheque',
                  'Ach',
                  'Sepa',
                  'Square',
                  'KlikAndPay',
                  'Razorpay',
                  'Wepay',
                  'Halkbank',
                  'TwoCheckout',
                  'PaymentWall',
                  'BamboraEU',
                  'BamboraNA',
                  'Nlb',
                  'AuthorizeNet',
                  'Braintree',
                ),
              }),
            ).array(),
          ),
          'PoNumber?': 'string',
          'RecurringProfileId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ShouldSendReminders?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'Status?': "'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'",
          'SubTotalAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'TaxAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'Terms?': 'string',
          'TotalAmount?': type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
          'UserId?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        }),
        'Items?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'Cost?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'DiscountAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'DiscountPercentage?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'PaymentLinkId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Quantity?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'SubTotalAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'Tax?': type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Name?': 'string',
                'Percentage?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
              'TaxAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'TaxId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'TaxPercentage?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'TotalAmount?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'WorkType?': type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Title?': 'string',
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
              'WorkTypeId?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            }),
          ).array(),
        ),
        'Number?': 'string',
        'SubTotalAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'TaxAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'TotalAmount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'User?': type({
          'ActionNotificationsLastReadOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Email?': 'string',
          'ExternalConnections?': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'AccessToken?': 'string',
                'AccessTokenSecret?': 'string',
                'Data?': 'string',
                'ExpiresOn?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                'ExternalUserId?': 'string',
                'ExternalUsername?': 'string',
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'Provider?': 'string',
                'UserId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              }),
            ).array(),
          ),
          'HasBeenOnboarded?': type(
            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
          'Id?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'IsLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'IsVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'KnowledgeNotificationsLastReadOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'LastSeenOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'Name?': 'string',
          'Password?': 'string',
          'PasswordSalt?': 'string',
          'ReferralPath?': 'string',
          'ReferredUsers?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          'ReferrerKey?': 'string',
          'Settings?': type({
            'AccountantEmail?': 'string',
            'Address?': 'string',
            'ApiKey?': 'string',
            'ApiSecret?': 'string',
            'BackgroundImage?': 'string',
            'Bank?': 'string',
            'BankAccount?': 'string',
            'Cname?': 'string',
            'CompanyRegistrationNumber?': 'string',
            'Country?': type({
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'Value?': 'string',
            }),
            'CountryId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Currency?': type({
              'Code?': 'string',
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'Symbol?': 'string',
              'Value?': 'string',
            }),
            'CurrencyId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'CurrencySymbol?': 'string',
            'DefaultDateFormat?': 'string',
            'DefaultDueDateInDays?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'DoNotTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'EnableClientPortal?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'EnablePredictiveInvoicing?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'EnableRecurringInvoicing?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'HasInvoiceLogo?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'Iban?': 'string',
            'Id?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'InvoiceTemplate?': "'Default' | 'Template1' | 'Template2'",
            'InvoiceTemplateColorHex?': 'string',
            'PhoneNumber?': 'string',
            'Profession?':
              "'Other' | 'DesignAndCreative' | 'SoftwareDevelopment' | 'ContentWritingAndMarketing' | 'Freelancers' | 'Consultants' | 'Smes' | 'Enterprise' | 'ECommerce' | 'Individual'",
            'ReceiveSmsNotifications?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'ReferralProgram?': "'Enabled' | 'Disabled'",
            'StoreCheckoutFields?': "'ShowMinimumRequiredFields' | 'ShowAllFields'",
            'StoreColorHex?': 'string',
            'StoreCurrency?': type({
              'Code?': 'string',
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'Symbol?': 'string',
              'Value?': 'string',
            }),
            'StoreCurrencyId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'StoreCustomJavaScript?': 'string',
            'StoreDescription?': 'string',
            'StoreEmail?': 'string',
            'StoreLanguage?': type({
              'Id?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
              'Name?': 'string',
              'UiCulture?': 'string',
            }),
            'StoreLanguageId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'StoreName?': 'string',
            'StorePurchaseEmailMessage?': 'string',
            'StorePurchaseThankYouMessage?': 'string',
            'StoreTextColorHex?': 'string',
            'StoreUrl?': 'string',
            'SubscribeToProductEmails?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'Swift?': 'string',
            'Terms?': 'string',
            'UserId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'UserSignature?': 'string',
            'VatNumber?': 'string',
            'YearsOfExperience?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          }),
          'Status?': "'Normal' | 'Fraudlent' | 'Locked'",
          'SubscriptionPlan?': type({
            'CancellatedOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'CouponCode?': 'string',
            'CurrencyCode?': 'string',
            'ExternalIdentifier?': 'string',
            'Features?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'Api' | 'Teams' | 'Clients' | 'Shop' | 'PaymentLinks' | 'Cname'").array(),
            ),
            'HasDuePayment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'HasDuePaymentSince?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'Id?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Identifier?': 'string',
            'IsActive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'IsLifetime?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'LastPaymentOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'MaxClients?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Name?': 'string',
            'OnHold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
              (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
            'OrderIdentifier?': 'string',
            'Price?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            'Recurrence?': "'Monthly' | 'Yearly'",
            'SaleId?': type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'Status?': "'ActiveTrial' | 'ExpiredTrial' | 'Active' | 'Canceled' | 'Fraudlent'",
            'SystemCancelationReason?': "'FailToCaptureFee' | 'Fraud'",
            'TrialEndsOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'TrialNumberOfDays?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'TrialStartsOn?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'UserId?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
            'Version?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          }),
          'Type?': "'Anonymous' | 'Customer' | 'SystemAdministrator' | 'Collaborator'",
          'Username?': 'string',
          'VerifiedOn?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'YearsOfExperience?': "'One' | 'OneToThree' | 'ThreeToFive' | 'SixPlus'",
        }),
        'UserId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/paymentlink/uri',
    describeRoute({
      operationId: 'PaymentLinkApi_Uri',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaymentLinkUriApiModelSchema) },
            'application/xml': { schema: resolver(PaymentLinkUriApiModelSchema) },
            'text/html': { schema: resolver(PaymentLinkUriApiModelSchema) },
            'text/json': { schema: resolver(PaymentLinkUriApiModelSchema) },
            'text/xml': { schema: resolver(PaymentLinkUriApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's payment link",
      tags: ['PaymentLink'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/product/all',
    describeRoute({
      operationId: 'ProductApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListResultProductDetailsApiModelSchema) },
            'application/xml': { schema: resolver(ListResultProductDetailsApiModelSchema) },
            'text/html': { schema: resolver(ListResultProductDetailsApiModelSchema) },
            'text/json': { schema: resolver(ListResultProductDetailsApiModelSchema) },
            'text/xml': { schema: resolver(ListResultProductDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all products for the account',
      tags: ['Product'],
    }),
    validator(
      'query',
      type({
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/delete',
    describeRoute({
      operationId: 'ProductApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing product',
      tags: ['Product'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ProductDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of product to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/product/details',
    describeRoute({
      operationId: 'ProductApi_Details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ProductFullDetailsApiModelSchema) },
            'application/xml': { schema: resolver(ProductFullDetailsApiModelSchema) },
            'text/html': { schema: resolver(ProductFullDetailsApiModelSchema) },
            'text/json': { schema: resolver(ProductFullDetailsApiModelSchema) },
            'text/xml': { schema: resolver(ProductFullDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return product details',
      tags: ['Product'],
    }),
    validator(
      'query',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/new',
    describeRoute({
      operationId: 'ProductApi_New',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a product',
      tags: ['Product'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ProductCreateApiModelSchema),
    validator(
      'form',
      type({
        'AfterPaymentDescription?': type('string').describe('After payment description'),
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product attachment id'),
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of product attachments'),
        'ButtonCallToAction?': type('string').describe(
          'Default button call to action\r\nEx: Buy now, subscribe, ...',
        ),
        'Coupons?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Code?': type('string').describe('Coupon to apply in order to get the discount'),
                'DiscountAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount amount'),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product coupon id'),
                'ValidUntil?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Coupon expiration date'),
              }),
            ).array(),
          )
          .describe('List of product coupons'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Foreign key Currency'),
        'Description?': type('string').describe('Product description'),
        'Discounts?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'DiscountAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount amount'),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product discount id'),
                'Name?': type('string').describe('Name'),
                'ValidFrom?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Discount start date'),
                'ValidTo?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Discount expiration date'),
              }),
            ).array(),
          )
          .describe('List of product discounts'),
        'IsFeatured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicate that the product is set as featured'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Work item cost'),
                'Description?': type('string').describe('General description'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product item id'),
                'MinimumQuantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Minimum required quantity in order to buy a work item'),
                'ReferenceId?': type('string').describe('Product SKU'),
                'SubTotalAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Subtotal amount of product'),
                'TaxAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Tax amount'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key Tax id'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Tax percentage'),
                'TotalAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Total amount of product'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key work type id'),
              }),
            ).array(),
          )
          .describe('List of product items'),
        'Name?': type('string').describe('Product alias'),
        'PaymentGateways?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ProductGatewayApiModelSchema).array(),
          )
          .describe('List of enabled payment gateways for this product'),
        'ShippingAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Cost for shipping the product'),
        'ShippingDescription?': type('string').describe('Client instructions for shipping'),
        'Status?': type("'Active' | 'NotAvailable' | 'Inactive'").describe(
          'Product availability status',
        ),
        'WhatHappensNextDescription?': type('string').describe('What happens next description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/update',
    describeRoute({
      operationId: 'ProductApi_Update',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update an existing product',
      tags: ['Product'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', ProductUpdateApiModelSchema),
    validator(
      'form',
      type({
        'AfterPaymentDescription?': type('string').describe('After payment description'),
        'Attachments?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product attachment id'),
                'Link?': type('string').describe('Link to the file'),
                'ObfuscatedFileName?': type('string').describe(
                  'Hashed file name to avoid url wildguessing',
                ),
                'OriginalFileName?': type('string').describe('Name of the file'),
                'Size?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('File size number in bytes'),
                'Type?': type("'External' | 'Uploaded'").describe(
                  'Type of the link (Attached or external)',
                ),
              }),
            ).array(),
          )
          .describe('List of product attachments'),
        'ButtonCallToAction?': type('string').describe(
          'Default button call to action\r\nEx: Buy now, subscribe, ...',
        ),
        'Coupons?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Code?': type('string').describe('Coupon to apply in order to get the discount'),
                'DiscountAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount amount'),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product coupon id'),
                'ValidUntil?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Coupon expiration date'),
              }),
            ).array(),
          )
          .describe('List of product coupons'),
        'CurrencyId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Foreign key Currency'),
        'Description?': type('string').describe('Product description'),
        'Discounts?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'DiscountAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount amount'),
                'DiscountPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Discount percentage'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product discount id'),
                'Name?': type('string').describe('Name'),
                'ValidFrom?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Discount start date'),
                'ValidTo?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Discount expiration date'),
              }),
            ).array(),
          )
          .describe('List of product discounts'),
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Product id'),
        'IsFeatured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicate that the product is set as featured'),
        'Items?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'Cost?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Work item cost'),
                'Description?': type('string').describe('General description'),
                'Id?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Product item id'),
                'MinimumQuantity?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Minimum required quantity in order to buy a work item'),
                'ReferenceId?': type('string').describe('Product SKU'),
                'SubTotalAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Subtotal amount of product'),
                'TaxAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Tax amount'),
                'TaxId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key Tax id'),
                'TaxPercentage?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Tax percentage'),
                'TotalAmount?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  })
                  .describe('Total amount of product'),
                'WorkTypeId?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('Foreign key work type id'),
              }),
            ).array(),
          )
          .describe('List of product items'),
        'Name?': type('string').describe('Product alias'),
        'PaymentGateways?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ProductGatewayApiModelSchema).array(),
          )
          .describe('List of enabled payment gateways for this product'),
        'ShippingAmount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Cost for shipping the product'),
        'ShippingDescription?': type('string').describe('Client instructions for shipping'),
        'Status?': type("'Active' | 'NotAvailable' | 'Inactive'").describe(
          'Product availability status',
        ),
        'WhatHappensNextDescription?': type('string').describe('What happens next description'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tax/all',
    describeRoute({
      operationId: 'TaxApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(TaxDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(TaxDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(TaxDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(TaxDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(TaxDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all taxes for the account',
      tags: ['Tax'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/delete',
    describeRoute({
      operationId: 'TaxApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing tax',
      tags: ['Tax'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', TaxDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of tax to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/new',
    describeRoute({
      operationId: 'TaxApi_New',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a tax',
      tags: ['Tax'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', TaxCreateApiModelSchema),
    validator(
      'form',
      type({
        'Name?': type('string').describe('Name of the task'),
        'Percentage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Task percentage. Ex: 18%'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/update',
    describeRoute({
      operationId: 'TaxApi_Update',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update an existing tax',
      tags: ['Tax'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', TaxUpdateApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Entity id'),
        'Name?': type('string').describe('Name of the task'),
        'Percentage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Task percentage. Ex: 18%'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/all',
    describeRoute({
      operationId: 'WorkTypeApi_All',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all work types for the account',
      tags: ['WorkType'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/delete',
    describeRoute({
      operationId: 'WorkTypeApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing work type',
      tags: ['WorkType'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', WorkTypeDeleteApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of work type to be deleted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/details',
    describeRoute({
      operationId: 'WorkTypeApi_Details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(WorkTypeDetailsApiModelSchema) },
            'application/xml': { schema: resolver(WorkTypeDetailsApiModelSchema) },
            'text/html': { schema: resolver(WorkTypeDetailsApiModelSchema) },
            'text/json': { schema: resolver(WorkTypeDetailsApiModelSchema) },
            'text/xml': { schema: resolver(WorkTypeDetailsApiModelSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Return work type details',
      tags: ['WorkType'],
    }),
    validator(
      'query',
      type({
        workTypeId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/new',
    describeRoute({
      operationId: 'WorkTypeApi_New',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/html': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/json': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
            'text/xml': {
              schema: resolver(
                type('number.integer >= -2147483648 & number.integer <= 2147483647'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a work type',
      tags: ['WorkType'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', WorkTypeCreateApiModelSchema),
    validator('form', WorkTypeCreateApiModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/search',
    describeRoute({
      operationId: 'WorkTypeApi_Search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'application/xml': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'text/html': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'text/json': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
            'text/xml': { schema: resolver(type(WorkTypeDetailsApiModelSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all work types for the account that match the query param',
      tags: ['WorkType'],
    }),
    validator(
      'query',
      type({
        'queryOptions.query?': 'string',
        'queryOptions.orderBy?': 'string',
        'queryOptions.order?': "'None' | 'Asc' | 'Desc'",
        'queryOptions.page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'queryOptions.pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/update',
    describeRoute({
      operationId: 'WorkTypeApi_Update',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update an existing work type',
      tags: ['WorkType'],
    }),
    validator('header', type({ 'x-auth-key': 'string', 'x-auth-secret': 'string' })),
    validator('json', WorkTypeUpdateApiModelSchema),
    validator(
      'form',
      type({
        'Id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Entity id'),
        'Title?': type('string').describe(
          'Indicates the title of of the work type (Logo design, development...)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
