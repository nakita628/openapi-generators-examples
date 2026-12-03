import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(ClientDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(ClientDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(ClientDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(ClientDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(ClientDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all clients for the account',
      tags: ['Client'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client/candelete',
    describeRoute({
      operationId: 'ClientApi_CanDelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/html': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
          },
          description: 'OK',
        },
      },
      summary: 'Check if the provided client can be deleted',
      tags: ['Client'],
    }),
    validator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/delete',
    describeRoute({
      operationId: 'ClientApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing client',
      tags: ['Client'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ClientDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of client to be deleted' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client/new',
    describeRoute({
      operationId: 'ClientApi_New',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a client',
      tags: ['Client'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ClientCreateApiModelSchema),
    validator(
      'form',
      z.object({
        AdditionalEmails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdditionalClientEmailApiModelSchema),
          )
          .meta({ description: 'Client additional emails contact for CC' })
          .exactOptional(),
        Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
        ClientCountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicates the country where the clients is from' })
          .exactOptional(),
        ClientCurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicates the default system currency used by the user for the client',
          })
          .exactOptional(),
        CompanyRegistrationNumber: z
          .string()
          .meta({ description: "Client's Company Registration Number" })
          .exactOptional(),
        DefaultDueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client custom payment terms' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
        UiLanguageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
          .exactOptional(),
        Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ClientUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        AdditionalEmails: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdditionalClientEmailApiModelSchema),
          )
          .meta({ description: 'Client additional emails contact for CC' })
          .exactOptional(),
        Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
        ClientCountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicates the country where the clients is from' })
          .exactOptional(),
        ClientCurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicates the default system currency used by the user for the client',
          })
          .exactOptional(),
        CompanyRegistrationNumber: z
          .string()
          .meta({ description: "Client's Company Registration Number" })
          .exactOptional(),
        DefaultDueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client custom payment terms' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
        UiLanguageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
          .exactOptional(),
        Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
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
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/estimation/changestatus',
    describeRoute({
      operationId: 'EstimationApi_ChangeStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/html': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
          },
          description: 'OK',
        },
      },
      summary: 'Change estimation status',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', EstimationChangeStatusApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Estimation Id' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Accepted', 'Rejected'])
          .meta({ description: 'New status of the estimation' })
          .exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', z.int32()),
    validator(
      'form',
      z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing estimation',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', EstimationDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of estimation to be deleted' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', EstimationCreateApiModelSchema),
    validator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this estimation is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicate from which estimation this estimation has been cloned from',
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the estimation amounts' })
          .exactOptional(),
        ExpiresOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation will be proclamed as due' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the estimation item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the estimation' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EstimationGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this estimation' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Accepted', 'Rejected'])
          .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided estimation to the client',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', SendEstimationToClientApiModelSchema),
    validator(
      'form',
      z.object({
        AttachPdf: z.stringbool().meta({ description: 'Should attach pdf file' }).exactOptional(),
        EstimationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the estimation' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the estimation' })
          .exactOptional(),
        Message: z
          .string()
          .meta({ description: 'Message to be embedded in the email' })
          .exactOptional(),
        SendToSelf: z
          .stringbool()
          .meta({ description: 'Should email copy be send to self' })
          .exactOptional(),
        Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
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
            'application/json': { schema: resolver(z.enum(['Draft', 'Accepted', 'Rejected'])) },
            'application/xml': { schema: resolver(z.enum(['Draft', 'Accepted', 'Rejected'])) },
            'text/html': { schema: resolver(z.enum(['Draft', 'Accepted', 'Rejected'])) },
            'text/json': { schema: resolver(z.enum(['Draft', 'Accepted', 'Rejected'])) },
            'text/xml': { schema: resolver(z.enum(['Draft', 'Accepted', 'Rejected'])) },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve the status of the estimation',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', EstimationUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of estimation attachment' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this estimation is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Indicate from which estimation this estimation has been cloned from',
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the estimation amounts' })
          .exactOptional(),
        ExpiresOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation will be proclamed as due' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'estimation id' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the estimation was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the estimation item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of estimation item' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of estimation items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the estimation' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EstimationGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this estimation' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Accepted', 'Rejected'])
          .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/countries',
    describeRoute({
      operationId: 'GeneralApi_Countries',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(CountryDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(CountryDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(CountryDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(CountryDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(CountryDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported countries',
      tags: ['General'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/currencies',
    describeRoute({
      operationId: 'GeneralApi_Currencies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(CurrencyDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(CurrencyDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(CurrencyDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(CurrencyDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(CurrencyDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported currencies',
      tags: ['General'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/dateformats',
    describeRoute({
      operationId: 'GeneralApi_DateFormats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/html': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported Date Formats',
      tags: ['General'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/general/uilanguages',
    describeRoute({
      operationId: 'GeneralApi_UiLanguages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(UILanguageDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(UILanguageDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(UILanguageDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(UILanguageDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(UILanguageDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported UI languages',
      tags: ['General'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
    validator('query', z.object({ query: z.string().exactOptional() })),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/changestatus',
    describeRoute({
      operationId: 'InvoiceApi_ChangeStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.boolean()) },
            'application/xml': { schema: resolver(z.boolean()) },
            'text/html': { schema: resolver(z.boolean()) },
            'text/json': { schema: resolver(z.boolean()) },
            'text/xml': { schema: resolver(z.boolean()) },
          },
          description: 'OK',
        },
      },
      summary: 'Change invoice status',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ChangeStatusApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Invoice Id' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
          .meta({ description: 'New status of the invoice' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', InvoiceDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of invoice to be deleted' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', InvoiceCategoryDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', InvoiceCreateApiModelSchema),
    validator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this invoice is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the invoice amounts' })
          .exactOptional(),
        Duedate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice will be proclamed as due' })
          .exactOptional(),
        InvoiceCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the invoice category' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the invoice item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the invoice' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this invoice' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        RecurringProfile: z
          .object({
            DayOfMonth: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Day of month when the recurrance should happen' })
              .exactOptional(),
            DayOfWeek: z
              .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
              .meta({ description: 'Day when the recurrance should happen' })
              .exactOptional(),
            DueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description:
                  'Total number of days for the client to pay the invoice after issuing it',
              })
              .exactOptional(),
            EndOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance should stop' })
              .exactOptional(),
            Month: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Month when the recurrance should happen' })
              .exactOptional(),
            RecurrancePattern: z
              .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
              .meta({ description: 'How often the recurrance occurs' })
              .exactOptional(),
            RecurranceValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
              })
              .exactOptional(),
            StartOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance has started' })
              .exactOptional(),
            Status: z
              .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
              .meta({ description: 'The status of the recurrance' })
              .exactOptional(),
            Title: z
              .string()
              .meta({
                description:
                  'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
              })
              .exactOptional(),
          })
          .meta({ description: 'Definition of invoice recurring profile' })
          .exactOptional(),
        RecurringProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the recurring profile' })
          .exactOptional(),
        ShouldSendReminders: z
          .stringbool()
          .meta({ description: 'Should send email reminders to client?' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
          .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        signedVersion: z.stringbool().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/sendtoaccountant',
    describeRoute({
      operationId: 'InvoiceApi_SendToAccountant',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the accountant',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', SendInvoiceToAccountantApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the invoice' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the client',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', SendInvoiceToClientApiModelSchema),
    validator(
      'form',
      z.object({
        AttachPdf: z.stringbool().meta({ description: 'Should attach pdf file' }).exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the invoice' })
          .exactOptional(),
        InvoiceId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the invoice' })
          .exactOptional(),
        Message: z
          .string()
          .meta({ description: 'Message to be embedded in the email' })
          .exactOptional(),
        SendToSelf: z
          .stringbool()
          .meta({ description: 'Should email copy be send to self' })
          .exactOptional(),
        Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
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
              schema: resolver(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
            },
            'application/xml': {
              schema: resolver(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
            },
            'text/html': {
              schema: resolver(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
            },
            'text/json': {
              schema: resolver(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
            },
            'text/xml': {
              schema: resolver(z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', InvoiceUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of invoice attachment' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice attachments' })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The client to whom this invoice is assigned' })
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currency for the invoice amounts' })
          .exactOptional(),
        Duedate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice will be proclamed as due' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Invoice id' })
          .exactOptional(),
        InvoiceCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the invoice category' })
          .exactOptional(),
        IssuedOn: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indicates when the invoice was issued' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Amount per unit' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'Additional description attached to the invoice item' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage for the overall amount' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Id of invoice item' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Quantity in total used for the work type' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Tax applied on the item' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Task percentage. Ex: 18%' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Work type (Name of the service)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of invoice items' })
          .exactOptional(),
        Notes: z
          .string()
          .meta({ description: 'Internal note regarding the invoice' })
          .exactOptional(),
        Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(InvoiceGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this invoice' })
          .exactOptional(),
        PoNumber: z
          .string()
          .meta({ description: 'Unique number generated by the buyer' })
          .exactOptional(),
        RecurringProfile: z
          .object({
            DayOfMonth: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Day of month when the recurrance should happen' })
              .exactOptional(),
            DayOfWeek: z
              .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
              .meta({ description: 'Day when the recurrance should happen' })
              .exactOptional(),
            DueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description:
                  'Total number of days for the client to pay the invoice after issuing it',
              })
              .exactOptional(),
            EndOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance should stop' })
              .exactOptional(),
            Month: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Month when the recurrance should happen' })
              .exactOptional(),
            RecurrancePattern: z
              .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
              .meta({ description: 'How often the recurrance occurs' })
              .exactOptional(),
            RecurranceValue: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({
                description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
              })
              .exactOptional(),
            StartOfRecurrance: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Indcate the date when the recurrance has started' })
              .exactOptional(),
            Status: z
              .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
              .meta({ description: 'The status of the recurrance' })
              .exactOptional(),
            Title: z
              .string()
              .meta({
                description:
                  'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
              })
              .exactOptional(),
          })
          .meta({ description: 'Definition of invoice recurring profile' })
          .exactOptional(),
        RecurringProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Hold the id of the recurring profile' })
          .exactOptional(),
        ShouldSendReminders: z
          .stringbool()
          .meta({ description: 'Should send email reminders to client?' })
          .exactOptional(),
        Status: z
          .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
          .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
          .exactOptional(),
        Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', InvoiceCategoryUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Category name' }).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
      z.object({
        orderId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', OrderShippingDetailsApiModelSchema),
    validator(
      'form',
      z.object({
        Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
        CountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client country id' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Client name' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ChangeOrderStatusApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Order Id' })
          .exactOptional(),
        Reason: z.string().meta({ description: 'Reason for status change' }).exactOptional(),
        Status: z
          .enum([
            'PendingPayment',
            'Processing',
            'Shipped',
            'Completed',
            'OnHold',
            'Cancelled',
            'Refunded',
            'Failed',
          ])
          .meta({ description: 'New status of the order' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing order',
      tags: ['Order'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', OrderDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of order to be deleted' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/order/new',
    describeRoute({
      operationId: 'OrderApi_New',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an order',
      tags: ['Order'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', OrderCreateApiModelSchema),
    validator(
      'form',
      z.object({
        AfterPaymentDescription: z
          .string()
          .meta({ description: 'After payment description' })
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of Order attachments' })
          .exactOptional(),
        CouponCode: z
          .string()
          .meta({ description: 'Coupon to apply in order to get the discount' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Foreign key Currency' })
          .exactOptional(),
        Description: z.string().meta({ description: 'Product description' }).exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Discount amount' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item cost' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'General description' })
                  .exactOptional(),
                ProductItemId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key product item id' })
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item quantity' })
                  .exactOptional(),
                ReferenceId: z.string().meta({ description: 'Order SKU' }).exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Subtotal amount of product' })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax amount' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key Tax id' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax percentage' })
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Total amount of product' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key work type id' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of Order items' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
        Note: z.string().meta({ description: 'Customer note to seller' }).exactOptional(),
        OrderBillingDetails: z
          .object({
            Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
            CountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Client country id' })
              .exactOptional(),
            Email: z.string().meta({ description: 'Client email' }).exactOptional(),
            Name: z.string().meta({ description: 'Client name' }).exactOptional(),
            PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
          })
          .exactOptional(),
        OrderShippingDetails: z
          .object({
            Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
            CountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Client country id' })
              .exactOptional(),
            Email: z.string().meta({ description: 'Client email' }).exactOptional(),
            Name: z.string().meta({ description: 'Client name' }).exactOptional(),
            PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
          })
          .exactOptional(),
        ProductId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Product id' })
          .exactOptional(),
        Referral: z
          .string()
          .meta({ description: 'Represent the referral for this order' })
          .exactOptional(),
        ShippingAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Cost for shipping the product' })
          .exactOptional(),
        ShippingDescription: z
          .string()
          .meta({ description: 'Client instructions for shipping' })
          .exactOptional(),
        Status: z
          .enum([
            'PendingPayment',
            'Processing',
            'Shipped',
            'Completed',
            'OnHold',
            'Cancelled',
            'Refunded',
            'Failed',
          ])
          .meta({ description: 'Order status' })
          .exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Sub total amount' })
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Tax amount' })
          .exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Total amount' })
          .exactOptional(),
        WhatHappensNextDescription: z
          .string()
          .meta({ description: 'What happens next description' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(PaymentGatewayDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(PaymentGatewayDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(PaymentGatewayDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(PaymentGatewayDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(PaymentGatewayDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all supported payment gateways (no currencies means all are supported)',
      tags: ['Payment'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/paymentlink/delete',
    describeRoute({
      operationId: 'PaymentLinkApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', PaymentLinkSchema),
    validator(
      'form',
      z.object({
        AccessToken: z.string().exactOptional(),
        Client: z
          .object({
            Address: z.string().exactOptional(),
            ClientCountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClientCurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CompanyRegistrationNumber: z.string().exactOptional(),
            DefaultDueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Email: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
            UiLanguageId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Vat: z.string().exactOptional(),
          })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Currency: z
          .object({
            Code: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            Symbol: z.string().exactOptional(),
            Value: z.string().exactOptional(),
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Invoice: z
          .object({
            AccessToken: z.string().exactOptional(),
            Activities: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    EstimationId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    EstimationNumber: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceNumber: z.string().exactOptional(),
                    Link: z.string().exactOptional(),
                    Message: z.string().exactOptional(),
                    OrderId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    OrderNumber: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Attachments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Link: z.string().exactOptional(),
                    ObfuscatedFileName: z.string().exactOptional(),
                    OriginalFileName: z.string().exactOptional(),
                    Size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    Type: z.enum(['External', 'Uploaded']).exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            ClientId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClonedFromId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Duedate: z.iso.datetime({ offset: true }).exactOptional(),
            EnablePartialPayments: z.stringbool().exactOptional(),
            EstimationId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            InvoiceCategoryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsDigitallySigned: z.stringbool().exactOptional(),
            IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
            Items: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Cost: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Description: z.string().exactOptional(),
                    DiscountAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    DiscountPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Quantity: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    SubTotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    TaxPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    WorkTypeId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Notes: z.string().exactOptional(),
            Number: z.string().exactOptional(),
            OrderId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            PaymentGateways: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PaymentLinkId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Payments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Amount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Invoice: InvoiceSchema.exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    IsAutomatic: z.stringbool().exactOptional(),
                    Note: z.string().exactOptional(),
                    PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ReferenceId: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PoNumber: z.string().exactOptional(),
            RecurringProfileId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ShouldSendReminders: z.stringbool().exactOptional(),
            Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Terms: z.string().exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                PaymentLinkId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Tax: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Percentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                WorkType: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Title: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Number: z.string().exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        User: z
          .object({
            ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            Email: z.string().exactOptional(),
            ExternalConnections: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    AccessToken: z.string().exactOptional(),
                    AccessTokenSecret: z.string().exactOptional(),
                    Data: z.string().exactOptional(),
                    ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ExternalUserId: z.string().exactOptional(),
                    ExternalUsername: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Provider: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            HasBeenOnboarded: z.stringbool().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsLocked: z.stringbool().exactOptional(),
            IsVerified: z.stringbool().exactOptional(),
            KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
            Name: z.string().exactOptional(),
            Password: z.string().exactOptional(),
            PasswordSalt: z.string().exactOptional(),
            ReferralPath: z.string().exactOptional(),
            ReferredUsers: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ReferrerKey: z.string().exactOptional(),
            Settings: z
              .object({
                AccountantEmail: z.string().exactOptional(),
                Address: z.string().exactOptional(),
                ApiKey: z.string().exactOptional(),
                ApiSecret: z.string().exactOptional(),
                BackgroundImage: z.string().exactOptional(),
                Bank: z.string().exactOptional(),
                BankAccount: z.string().exactOptional(),
                Cname: z.string().exactOptional(),
                CompanyRegistrationNumber: z.string().exactOptional(),
                Country: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CountryId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Currency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                CurrencySymbol: z.string().exactOptional(),
                DefaultDateFormat: z.string().exactOptional(),
                DefaultDueDateInDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                DoNotTrack: z.stringbool().exactOptional(),
                EnableClientPortal: z.stringbool().exactOptional(),
                EnablePredictiveInvoicing: z.stringbool().exactOptional(),
                EnableRecurringInvoicing: z.stringbool().exactOptional(),
                HasInvoiceLogo: z.stringbool().exactOptional(),
                Iban: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
                InvoiceTemplateColorHex: z.string().exactOptional(),
                PhoneNumber: z.string().exactOptional(),
                Profession: z
                  .enum([
                    'Other',
                    'DesignAndCreative',
                    'SoftwareDevelopment',
                    'ContentWritingAndMarketing',
                    'Freelancers',
                    'Consultants',
                    'Smes',
                    'Enterprise',
                    'ECommerce',
                    'Individual',
                  ])
                  .exactOptional(),
                ReceiveSmsNotifications: z.stringbool().exactOptional(),
                ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
                StoreCheckoutFields: z
                  .enum(['ShowMinimumRequiredFields', 'ShowAllFields'])
                  .exactOptional(),
                StoreColorHex: z.string().exactOptional(),
                StoreCurrency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreCurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreCustomJavaScript: z.string().exactOptional(),
                StoreDescription: z.string().exactOptional(),
                StoreEmail: z.string().exactOptional(),
                StoreLanguage: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    UiCulture: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreLanguageId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreName: z.string().exactOptional(),
                StorePurchaseEmailMessage: z.string().exactOptional(),
                StorePurchaseThankYouMessage: z.string().exactOptional(),
                StoreTextColorHex: z.string().exactOptional(),
                StoreUrl: z.string().exactOptional(),
                SubscribeToProductEmails: z.stringbool().exactOptional(),
                Swift: z.string().exactOptional(),
                Terms: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                UserSignature: z.string().exactOptional(),
                VatNumber: z.string().exactOptional(),
                YearsOfExperience: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
            SubscriptionPlan: z
              .object({
                CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
                CouponCode: z.string().exactOptional(),
                CurrencyCode: z.string().exactOptional(),
                ExternalIdentifier: z.string().exactOptional(),
                Features: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
                  )
                  .exactOptional(),
                HasDuePayment: z.stringbool().exactOptional(),
                HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Identifier: z.string().exactOptional(),
                IsActive: z.stringbool().exactOptional(),
                IsLifetime: z.stringbool().exactOptional(),
                LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
                MaxClients: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                OnHold: z.stringbool().exactOptional(),
                OrderIdentifier: z.string().exactOptional(),
                Price: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
                SaleId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                Status: z
                  .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
                  .exactOptional(),
                SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
                TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
                TrialNumberOfDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Version: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Type: z
              .enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'])
              .exactOptional(),
            Username: z.string().exactOptional(),
            VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
            YearsOfExperience: z
              .enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus'])
              .exactOptional(),
          })
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', PaymentLinkSchema),
    validator(
      'form',
      z.object({
        AccessToken: z.string().exactOptional(),
        Client: z
          .object({
            Address: z.string().exactOptional(),
            ClientCountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClientCurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CompanyRegistrationNumber: z.string().exactOptional(),
            DefaultDueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Email: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
            UiLanguageId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Vat: z.string().exactOptional(),
          })
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Currency: z
          .object({
            Code: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            Symbol: z.string().exactOptional(),
            Value: z.string().exactOptional(),
          })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Invoice: z
          .object({
            AccessToken: z.string().exactOptional(),
            Activities: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    EstimationId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    EstimationNumber: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceNumber: z.string().exactOptional(),
                    Link: z.string().exactOptional(),
                    Message: z.string().exactOptional(),
                    OrderId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    OrderNumber: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Attachments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Link: z.string().exactOptional(),
                    ObfuscatedFileName: z.string().exactOptional(),
                    OriginalFileName: z.string().exactOptional(),
                    Size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                    Type: z.enum(['External', 'Uploaded']).exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            ClientId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ClonedFromId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Duedate: z.iso.datetime({ offset: true }).exactOptional(),
            EnablePartialPayments: z.stringbool().exactOptional(),
            EstimationId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            InvoiceCategoryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsDigitallySigned: z.stringbool().exactOptional(),
            IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
            Items: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Cost: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Description: z.string().exactOptional(),
                    DiscountAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    DiscountPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Quantity: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    SubTotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TaxId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    TaxPercentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    TotalAmount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    WorkTypeId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            Notes: z.string().exactOptional(),
            Number: z.string().exactOptional(),
            OrderId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            PaymentGateways: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PaymentLinkId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Payments: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    Amount: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Invoice: InvoiceSchema.exactOptional(),
                    InvoiceId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    IsAutomatic: z.stringbool().exactOptional(),
                    Note: z.string().exactOptional(),
                    PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ReferenceId: z.string().exactOptional(),
                    Type: z
                      .enum([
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
                      ])
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            PoNumber: z.string().exactOptional(),
            RecurringProfileId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ShouldSendReminders: z.stringbool().exactOptional(),
            Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Terms: z.string().exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                PaymentLinkId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Tax: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Percentage: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                WorkType: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Title: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Number: z.string().exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        User: z
          .object({
            ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            Email: z.string().exactOptional(),
            ExternalConnections: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.object({
                    AccessToken: z.string().exactOptional(),
                    AccessTokenSecret: z.string().exactOptional(),
                    Data: z.string().exactOptional(),
                    ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
                    ExternalUserId: z.string().exactOptional(),
                    ExternalUsername: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Provider: z.string().exactOptional(),
                    UserId: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                  }),
                ),
              )
              .exactOptional(),
            HasBeenOnboarded: z.stringbool().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            IsLocked: z.stringbool().exactOptional(),
            IsVerified: z.stringbool().exactOptional(),
            KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
            LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
            Name: z.string().exactOptional(),
            Password: z.string().exactOptional(),
            PasswordSalt: z.string().exactOptional(),
            ReferralPath: z.string().exactOptional(),
            ReferredUsers: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            ReferrerKey: z.string().exactOptional(),
            Settings: z
              .object({
                AccountantEmail: z.string().exactOptional(),
                Address: z.string().exactOptional(),
                ApiKey: z.string().exactOptional(),
                ApiSecret: z.string().exactOptional(),
                BackgroundImage: z.string().exactOptional(),
                Bank: z.string().exactOptional(),
                BankAccount: z.string().exactOptional(),
                Cname: z.string().exactOptional(),
                CompanyRegistrationNumber: z.string().exactOptional(),
                Country: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CountryId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Currency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                CurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                CurrencySymbol: z.string().exactOptional(),
                DefaultDateFormat: z.string().exactOptional(),
                DefaultDueDateInDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                DoNotTrack: z.stringbool().exactOptional(),
                EnableClientPortal: z.stringbool().exactOptional(),
                EnablePredictiveInvoicing: z.stringbool().exactOptional(),
                EnableRecurringInvoicing: z.stringbool().exactOptional(),
                HasInvoiceLogo: z.stringbool().exactOptional(),
                Iban: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
                InvoiceTemplateColorHex: z.string().exactOptional(),
                PhoneNumber: z.string().exactOptional(),
                Profession: z
                  .enum([
                    'Other',
                    'DesignAndCreative',
                    'SoftwareDevelopment',
                    'ContentWritingAndMarketing',
                    'Freelancers',
                    'Consultants',
                    'Smes',
                    'Enterprise',
                    'ECommerce',
                    'Individual',
                  ])
                  .exactOptional(),
                ReceiveSmsNotifications: z.stringbool().exactOptional(),
                ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
                StoreCheckoutFields: z
                  .enum(['ShowMinimumRequiredFields', 'ShowAllFields'])
                  .exactOptional(),
                StoreColorHex: z.string().exactOptional(),
                StoreCurrency: z
                  .object({
                    Code: z.string().exactOptional(),
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    Symbol: z.string().exactOptional(),
                    Value: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreCurrencyId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreCustomJavaScript: z.string().exactOptional(),
                StoreDescription: z.string().exactOptional(),
                StoreEmail: z.string().exactOptional(),
                StoreLanguage: z
                  .object({
                    Id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .exactOptional(),
                    Name: z.string().exactOptional(),
                    UiCulture: z.string().exactOptional(),
                  })
                  .exactOptional(),
                StoreLanguageId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                StoreName: z.string().exactOptional(),
                StorePurchaseEmailMessage: z.string().exactOptional(),
                StorePurchaseThankYouMessage: z.string().exactOptional(),
                StoreTextColorHex: z.string().exactOptional(),
                StoreUrl: z.string().exactOptional(),
                SubscribeToProductEmails: z.stringbool().exactOptional(),
                Swift: z.string().exactOptional(),
                Terms: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                UserSignature: z.string().exactOptional(),
                VatNumber: z.string().exactOptional(),
                YearsOfExperience: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
            SubscriptionPlan: z
              .object({
                CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
                CouponCode: z.string().exactOptional(),
                CurrencyCode: z.string().exactOptional(),
                ExternalIdentifier: z.string().exactOptional(),
                Features: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
                  )
                  .exactOptional(),
                HasDuePayment: z.stringbool().exactOptional(),
                HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Identifier: z.string().exactOptional(),
                IsActive: z.stringbool().exactOptional(),
                IsLifetime: z.stringbool().exactOptional(),
                LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
                MaxClients: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                OnHold: z.stringbool().exactOptional(),
                OrderIdentifier: z.string().exactOptional(),
                Price: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
                SaleId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                Status: z
                  .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
                  .exactOptional(),
                SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
                TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
                TrialNumberOfDays: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Version: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            Type: z
              .enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'])
              .exactOptional(),
            Username: z.string().exactOptional(),
            VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
            YearsOfExperience: z
              .enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus'])
              .exactOptional(),
          })
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
      z.object({
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/delete',
    describeRoute({
      operationId: 'ProductApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing product',
      tags: ['Product'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ProductDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of product to be deleted' })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/product/new',
    describeRoute({
      operationId: 'ProductApi_New',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a product',
      tags: ['Product'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ProductCreateApiModelSchema),
    validator(
      'form',
      z.object({
        AfterPaymentDescription: z
          .string()
          .meta({ description: 'After payment description' })
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product attachment id' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product attachments' })
          .exactOptional(),
        ButtonCallToAction: z
          .string()
          .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
          .exactOptional(),
        Coupons: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Code: z
                  .string()
                  .meta({ description: 'Coupon to apply in order to get the discount' })
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product coupon id' })
                  .exactOptional(),
                ValidUntil: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Coupon expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product coupons' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Foreign key Currency' })
          .exactOptional(),
        Description: z.string().meta({ description: 'Product description' }).exactOptional(),
        Discounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product discount id' })
                  .exactOptional(),
                Name: z.string().meta({ description: 'Name' }).exactOptional(),
                ValidFrom: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount start date' })
                  .exactOptional(),
                ValidTo: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product discounts' })
          .exactOptional(),
        IsFeatured: z
          .stringbool()
          .meta({ description: 'Indicate that the product is set as featured' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item cost' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'General description' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product item id' })
                  .exactOptional(),
                MinimumQuantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Minimum required quantity in order to buy a work item' })
                  .exactOptional(),
                ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Subtotal amount of product' })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax amount' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key Tax id' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax percentage' })
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Total amount of product' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key work type id' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product items' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this product' })
          .exactOptional(),
        ShippingAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Cost for shipping the product' })
          .exactOptional(),
        ShippingDescription: z
          .string()
          .meta({ description: 'Client instructions for shipping' })
          .exactOptional(),
        Status: z
          .enum(['Active', 'NotAvailable', 'Inactive'])
          .meta({ description: 'Product availability status' })
          .exactOptional(),
        WhatHappensNextDescription: z
          .string()
          .meta({ description: 'What happens next description' })
          .exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', ProductUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        AfterPaymentDescription: z
          .string()
          .meta({ description: 'After payment description' })
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product attachment id' })
                  .exactOptional(),
                Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
                ObfuscatedFileName: z
                  .string()
                  .meta({ description: 'Hashed file name to avoid url wildguessing' })
                  .exactOptional(),
                OriginalFileName: z
                  .string()
                  .meta({ description: 'Name of the file' })
                  .exactOptional(),
                Size: z.coerce
                  .bigint()
                  .pipe(z.int64())
                  .meta({ description: 'File size number in bytes' })
                  .exactOptional(),
                Type: z
                  .enum(['External', 'Uploaded'])
                  .meta({ description: 'Type of the link (Attached or external)' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product attachments' })
          .exactOptional(),
        ButtonCallToAction: z
          .string()
          .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
          .exactOptional(),
        Coupons: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Code: z
                  .string()
                  .meta({ description: 'Coupon to apply in order to get the discount' })
                  .exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product coupon id' })
                  .exactOptional(),
                ValidUntil: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Coupon expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product coupons' })
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Foreign key Currency' })
          .exactOptional(),
        Description: z.string().meta({ description: 'Product description' }).exactOptional(),
        Discounts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount amount' })
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Discount percentage' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product discount id' })
                  .exactOptional(),
                Name: z.string().meta({ description: 'Name' }).exactOptional(),
                ValidFrom: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount start date' })
                  .exactOptional(),
                ValidTo: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Discount expiration date' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product discounts' })
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Product id' })
          .exactOptional(),
        IsFeatured: z
          .stringbool()
          .meta({ description: 'Indicate that the product is set as featured' })
          .exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Work item cost' })
                  .exactOptional(),
                Description: z
                  .string()
                  .meta({ description: 'General description' })
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Product item id' })
                  .exactOptional(),
                MinimumQuantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Minimum required quantity in order to buy a work item' })
                  .exactOptional(),
                ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Subtotal amount of product' })
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax amount' })
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key Tax id' })
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Tax percentage' })
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .meta({ description: 'Total amount of product' })
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .meta({ description: 'Foreign key work type id' })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of product items' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProductGatewayApiModelSchema),
          )
          .meta({ description: 'List of enabled payment gateways for this product' })
          .exactOptional(),
        ShippingAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Cost for shipping the product' })
          .exactOptional(),
        ShippingDescription: z
          .string()
          .meta({ description: 'Client instructions for shipping' })
          .exactOptional(),
        Status: z
          .enum(['Active', 'NotAvailable', 'Inactive'])
          .meta({ description: 'Product availability status' })
          .exactOptional(),
        WhatHappensNextDescription: z
          .string()
          .meta({ description: 'What happens next description' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(TaxDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(TaxDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(TaxDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(TaxDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(TaxDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all taxes for the account',
      tags: ['Tax'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tax/delete',
    describeRoute({
      operationId: 'TaxApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing tax',
      tags: ['Tax'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', TaxDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of tax to be deleted' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a tax',
      tags: ['Tax'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', TaxCreateApiModelSchema),
    validator(
      'form',
      z.object({
        Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
        Percentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Task percentage. Ex: 18%' })
          .exactOptional(),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', TaxUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
        Percentage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Task percentage. Ex: 18%' })
          .exactOptional(),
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
            'application/json': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all work types for the account',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/delete',
    describeRoute({
      operationId: 'WorkTypeApi_Delete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing work type',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', WorkTypeDeleteApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of work type to be deleted' })
          .exactOptional(),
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
      z.object({
        workTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/worktype/new',
    describeRoute({
      operationId: 'WorkTypeApi_New',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.int32()) },
            'application/xml': { schema: resolver(z.int32()) },
            'text/html': { schema: resolver(z.int32()) },
            'text/json': { schema: resolver(z.int32()) },
            'text/xml': { schema: resolver(z.int32()) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a work type',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
            'application/json': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'application/xml': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'text/html': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'text/json': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(z.array(WorkTypeDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all work types for the account that match the query param',
      tags: ['WorkType'],
    }),
    validator(
      'query',
      z.object({
        'queryOptions.query': z.string().exactOptional(),
        'queryOptions.orderBy': z.string().exactOptional(),
        'queryOptions.order': z.enum(['None', 'Asc', 'Desc']).exactOptional(),
        'queryOptions.page': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'queryOptions.pageSize': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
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
    validator(
      'header',
      z.object({
        'x-auth-key': z.string().default('[authentication key]'),
        'x-auth-secret': z.string().default('[authentication secret]'),
      }),
    ),
    validator('json', WorkTypeUpdateApiModelSchema),
    validator(
      'form',
      z.object({
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Entity id' })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description: 'Indicates the title of of the work type (Logo design, development...)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
