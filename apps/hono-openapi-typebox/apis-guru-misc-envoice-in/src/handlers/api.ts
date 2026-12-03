import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const apiHandler = new Hono()
  .get(
    '/api/client/all',
    describeRoute({
      operationId: 'ClientApi_All',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ClientDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ClientDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(ClientDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ClientDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(ClientDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all clients for the account',
      tags: ['Client'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
      },
      summary: 'Check if the provided client can be deleted',
      tags: ['Client'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing client',
      tags: ['Client'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClientDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(ClientDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ClientDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ClientDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return client details. Activities and invoices included.',
      tags: ['Client'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a client',
      tags: ['Client'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClientCreateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AdditionalEmails: Type.Optional(
            Type.Array(AdditionalClientEmailApiModelSchema, {
              description: 'Client additional emails contact for CC',
            }),
          ),
          Address: Type.Optional(Type.String({ description: 'Client business address' })),
          ClientCountryId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClientCurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          CompanyRegistrationNumber: Type.Optional(
            Type.String({ description: "Client's Company Registration Number" }),
          ),
          DefaultDueDateInDays: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Email: Type.Optional(Type.String({ description: 'Client email' })),
          Name: Type.Optional(Type.String({ description: 'Name of the client' })),
          PhoneNumber: Type.Optional(Type.String({ description: 'Client phone numer' })),
          UiLanguageId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Vat: Type.Optional(Type.String({ description: "Client's VAT number" })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClientUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AdditionalEmails: Type.Optional(
            Type.Array(AdditionalClientEmailApiModelSchema, {
              description: 'Client additional emails contact for CC',
            }),
          ),
          Address: Type.Optional(Type.String({ description: 'Client business address' })),
          ClientCountryId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClientCurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          CompanyRegistrationNumber: Type.Optional(
            Type.String({ description: "Client's Company Registration Number" }),
          ),
          DefaultDueDateInDays: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Email: Type.Optional(Type.String({ description: 'Client email' })),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Name: Type.Optional(Type.String({ description: 'Name of the client' })),
          PhoneNumber: Type.Optional(Type.String({ description: 'Client phone numer' })),
          UiLanguageId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Vat: Type.Optional(Type.String({ description: "Client's VAT number" })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all estimation for the account',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'queryOptions.page': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'queryOptions.pageSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
      },
      summary: 'Change estimation status',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EstimationChangeStatusApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Status: Type.Optional(
            Type.Union(
              [Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')],
              { description: 'New status of the estimation' },
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Convert the estimation to an invoice',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Integer())),
    validator(
      'form',
      toStandardSchemaV1(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing estimation',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EstimationDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return estimation data',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an estimation',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EstimationCreateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of estimation attachments' },
            ),
          ),
          ClientId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClonedFromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ExpiresOn: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the estimation will be proclamed as due',
            }),
          ),
          IssuedOn: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the estimation was issued',
            }),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(
                  Type.String({
                    description: 'Additional description attached to the estimation item',
                  }),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of estimation items' },
            ),
          ),
          Notes: Type.Optional(
            Type.String({ description: 'Internal note regarding the estimation' }),
          ),
          Number: Type.Optional(Type.String({ description: 'Unique estimation number' })),
          PaymentGateways: Type.Optional(
            Type.Array(EstimationGatewayApiModelSchema, {
              description: 'List of enabled payment gateways for this estimation',
            }),
          ),
          PoNumber: Type.Optional(
            Type.String({ description: 'Unique number generated by the buyer' }),
          ),
          Status: Type.Optional(
            Type.Union(
              [Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')],
              { description: 'Indicate the status of the estimation (paid/unpaid/overdue)' },
            ),
          ),
          Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided estimation to the client',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SendEstimationToClientApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AttachPdf: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          EstimationId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Message: Type.Optional(
            Type.String({ description: 'Message to be embedded in the email' }),
          ),
          SendToSelf: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Subject: Type.Optional(Type.String({ description: 'Subject for the email' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Accepted'),
                    Type.Literal('Rejected'),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Accepted'),
                    Type.Literal('Rejected'),
                  ]),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Accepted'),
                    Type.Literal('Rejected'),
                  ]),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Accepted'),
                    Type.Literal('Rejected'),
                  ]),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Accepted'),
                    Type.Literal('Rejected'),
                  ]),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve the status of the estimation',
      tags: ['Estimation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing estimation',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EstimationUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of estimation attachments' },
            ),
          ),
          ClientId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClonedFromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ExpiresOn: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the estimation will be proclamed as due',
            }),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          IssuedOn: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the estimation was issued',
            }),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(
                  Type.String({
                    description: 'Additional description attached to the estimation item',
                  }),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of estimation items' },
            ),
          ),
          Notes: Type.Optional(
            Type.String({ description: 'Internal note regarding the estimation' }),
          ),
          Number: Type.Optional(Type.String({ description: 'Unique estimation number' })),
          PaymentGateways: Type.Optional(
            Type.Array(EstimationGatewayApiModelSchema, {
              description: 'List of enabled payment gateways for this estimation',
            }),
          ),
          PoNumber: Type.Optional(
            Type.String({ description: 'Unique number generated by the buyer' }),
          ),
          Status: Type.Optional(
            Type.Union(
              [Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')],
              { description: 'Indicate the status of the estimation (paid/unpaid/overdue)' },
            ),
          ),
          Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(EstimationUriApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(EstimationUriApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(EstimationUriApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's invoice",
      tags: ['Estimation'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CountryDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(CountryDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(CountryDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CountryDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(CountryDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported countries',
      tags: ['General'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencyDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencyDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencyDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencyDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurrencyDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported currencies',
      tags: ['General'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported Date Formats',
      tags: ['General'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UILanguageDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(UILanguageDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(UILanguageDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UILanguageDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(UILanguageDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported UI languages',
      tags: ['General'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all invoices for the account',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'queryOptions.page': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'queryOptions.pageSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/allcategories',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all invoice categories for the account',
      tags: ['Invoice'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Boolean())) },
          },
          description: 'OK',
        },
      },
      summary: 'Change invoice status',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChangeStatusApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Status: Type.Optional(
            Type.Union(
              [
                Type.Literal('Draft'),
                Type.Literal('Paid'),
                Type.Literal('Unpaid'),
                Type.Literal('Overdue'),
                Type.Literal('Void'),
              ],
              { description: 'New status of the invoice' },
            ),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/deletecategory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceCategoryDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return invoice data',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceCreateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of invoice attachments' },
            ),
          ),
          ClientId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClonedFromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Duedate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the invoice will be proclamed as due',
            }),
          ),
          InvoiceCategoryId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          IssuedOn: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the invoice was issued',
            }),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(
                  Type.String({
                    description: 'Additional description attached to the invoice item',
                  }),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of invoice items' },
            ),
          ),
          Notes: Type.Optional(Type.String({ description: 'Internal note regarding the invoice' })),
          Number: Type.Optional(Type.String({ description: 'Unique invoice number' })),
          PaymentGateways: Type.Optional(
            Type.Array(InvoiceGatewayApiModelSchema, {
              description: 'List of enabled payment gateways for this invoice',
            }),
          ),
          PoNumber: Type.Optional(
            Type.String({ description: 'Unique number generated by the buyer' }),
          ),
          RecurringProfile: Type.Optional(
            Type.Object(
              {
                DayOfMonth: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DayOfWeek: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Sunday'),
                      Type.Literal('Monday'),
                      Type.Literal('Tuesday'),
                      Type.Literal('Wednesday'),
                      Type.Literal('Thursday'),
                      Type.Literal('Friday'),
                      Type.Literal('Saturday'),
                    ],
                    { description: 'Day when the recurrance should happen' },
                  ),
                ),
                DueDateInDays: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                EndOfRecurrance: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Indcate the date when the recurrance should stop',
                  }),
                ),
                Month: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                RecurrancePattern: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Daily'),
                      Type.Literal('Weekly'),
                      Type.Literal('Monthly'),
                      Type.Literal('Yearly'),
                    ],
                    { description: 'How often the recurrance occurs' },
                  ),
                ),
                RecurranceValue: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                StartOfRecurrance: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Indcate the date when the recurrance has started',
                  }),
                ),
                Status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Pending'),
                      Type.Literal('Active'),
                      Type.Literal('Cancelled'),
                      Type.Literal('Finished'),
                    ],
                    { description: 'The status of the recurrance' },
                  ),
                ),
                Title: Type.Optional(
                  Type.String({
                    description:
                      'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
                  }),
                ),
              },
              { description: 'Definition of invoice recurring profile' },
            ),
          ),
          RecurringProfileId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ShouldSendReminders: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Status: Type.Optional(
            Type.Union(
              [
                Type.Literal('Draft'),
                Type.Literal('Paid'),
                Type.Literal('Unpaid'),
                Type.Literal('Overdue'),
                Type.Literal('Void'),
              ],
              { description: 'Indicate the status of the invoice (paid/unpaid/overdue)' },
            ),
          ),
          Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/newcategory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceCategoryCreateApiModelSchema)),
    validator('form', toStandardSchemaV1(InvoiceCategoryCreateApiModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/pdf',
    describeRoute({
      operationId: 'InvoiceApi_Pdf',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return the PDF for the invoice',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signedVersion: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the accountant',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SendInvoiceToAccountantApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the client',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SendInvoiceToClientApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AttachPdf: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          InvoiceId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Message: Type.Optional(
            Type.String({ description: 'Message to be embedded in the email' }),
          ),
          SendToSelf: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Subject: Type.Optional(Type.String({ description: 'Subject for the email' })),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Paid'),
                    Type.Literal('Unpaid'),
                    Type.Literal('Overdue'),
                    Type.Literal('Void'),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Paid'),
                    Type.Literal('Unpaid'),
                    Type.Literal('Overdue'),
                    Type.Literal('Void'),
                  ]),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Paid'),
                    Type.Literal('Unpaid'),
                    Type.Literal('Overdue'),
                    Type.Literal('Void'),
                  ]),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Paid'),
                    Type.Literal('Unpaid'),
                    Type.Literal('Overdue'),
                    Type.Literal('Void'),
                  ]),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('Draft'),
                    Type.Literal('Paid'),
                    Type.Literal('Unpaid'),
                    Type.Literal('Overdue'),
                    Type.Literal('Void'),
                  ]),
                ),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of invoice attachments' },
            ),
          ),
          ClientId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ClonedFromId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Duedate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the invoice will be proclamed as due',
            }),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          InvoiceCategoryId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          IssuedOn: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Indicates when the invoice was issued',
            }),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(
                  Type.String({
                    description: 'Additional description attached to the invoice item',
                  }),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of invoice items' },
            ),
          ),
          Notes: Type.Optional(Type.String({ description: 'Internal note regarding the invoice' })),
          Number: Type.Optional(Type.String({ description: 'Unique invoice number' })),
          PaymentGateways: Type.Optional(
            Type.Array(InvoiceGatewayApiModelSchema, {
              description: 'List of enabled payment gateways for this invoice',
            }),
          ),
          PoNumber: Type.Optional(
            Type.String({ description: 'Unique number generated by the buyer' }),
          ),
          RecurringProfile: Type.Optional(
            Type.Object(
              {
                DayOfMonth: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DayOfWeek: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Sunday'),
                      Type.Literal('Monday'),
                      Type.Literal('Tuesday'),
                      Type.Literal('Wednesday'),
                      Type.Literal('Thursday'),
                      Type.Literal('Friday'),
                      Type.Literal('Saturday'),
                    ],
                    { description: 'Day when the recurrance should happen' },
                  ),
                ),
                DueDateInDays: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                EndOfRecurrance: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Indcate the date when the recurrance should stop',
                  }),
                ),
                Month: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                RecurrancePattern: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Daily'),
                      Type.Literal('Weekly'),
                      Type.Literal('Monthly'),
                      Type.Literal('Yearly'),
                    ],
                    { description: 'How often the recurrance occurs' },
                  ),
                ),
                RecurranceValue: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                StartOfRecurrance: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'Indcate the date when the recurrance has started',
                  }),
                ),
                Status: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('Pending'),
                      Type.Literal('Active'),
                      Type.Literal('Cancelled'),
                      Type.Literal('Finished'),
                    ],
                    { description: 'The status of the recurrance' },
                  ),
                ),
                Title: Type.Optional(
                  Type.String({
                    description:
                      'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
                  }),
                ),
              },
              { description: 'Definition of invoice recurring profile' },
            ),
          ),
          RecurringProfileId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ShouldSendReminders: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Status: Type.Optional(
            Type.Union(
              [
                Type.Literal('Draft'),
                Type.Literal('Paid'),
                Type.Literal('Unpaid'),
                Type.Literal('Overdue'),
                Type.Literal('Void'),
              ],
              { description: 'Indicate the status of the invoice (paid/unpaid/overdue)' },
            ),
          ),
          Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invoice/updatecategory',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceCategoryApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvoiceCategoryUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Name: Type.Optional(Type.String({ description: 'Category name' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(InvoiceUriApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's invoice",
      tags: ['Invoice'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all orders for the account',
      tags: ['Order'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'queryOptions.page': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'queryOptions.pageSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          orderId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrderShippingDetailsApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Address: Type.Optional(Type.String({ description: 'Client street and number' })),
          CountryId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Email: Type.Optional(Type.String({ description: 'Client email' })),
          Name: Type.Optional(Type.String({ description: 'Client name' })),
          PhoneNumber: Type.Optional(Type.String({ description: 'Client phone number' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ChangeOrderStatusApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Reason: Type.Optional(Type.String({ description: 'Reason for status change' })),
          Status: Type.Optional(
            Type.Union(
              [
                Type.Literal('PendingPayment'),
                Type.Literal('Processing'),
                Type.Literal('Shipped'),
                Type.Literal('Completed'),
                Type.Literal('OnHold'),
                Type.Literal('Cancelled'),
                Type.Literal('Refunded'),
                Type.Literal('Failed'),
              ],
              { description: 'New status of the order' },
            ),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing order',
      tags: ['Order'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrderDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(OrderFullDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(OrderFullDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(OrderFullDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return order details',
      tags: ['Order'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create an order',
      tags: ['Order'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OrderCreateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AfterPaymentDescription: Type.Optional(
            Type.String({ description: 'After payment description' }),
          ),
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of Order attachments' },
            ),
          ),
          CouponCode: Type.Optional(
            Type.String({ description: 'Coupon to apply in order to get the discount' }),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Description: Type.Optional(Type.String({ description: 'Product description' })),
          DiscountAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(Type.String({ description: 'General description' })),
                ProductItemId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                ReferenceId: Type.Optional(Type.String({ description: 'Order SKU' })),
                SubTotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of Order items' },
            ),
          ),
          Name: Type.Optional(Type.String({ description: 'Product alias' })),
          Note: Type.Optional(Type.String({ description: 'Customer note to seller' })),
          OrderBillingDetails: Type.Optional(
            Type.Object({
              Address: Type.Optional(Type.String({ description: 'Client street and number' })),
              CountryId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Email: Type.Optional(Type.String({ description: 'Client email' })),
              Name: Type.Optional(Type.String({ description: 'Client name' })),
              PhoneNumber: Type.Optional(Type.String({ description: 'Client phone number' })),
            }),
          ),
          OrderShippingDetails: Type.Optional(
            Type.Object({
              Address: Type.Optional(Type.String({ description: 'Client street and number' })),
              CountryId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Email: Type.Optional(Type.String({ description: 'Client email' })),
              Name: Type.Optional(Type.String({ description: 'Client name' })),
              PhoneNumber: Type.Optional(Type.String({ description: 'Client phone number' })),
            }),
          ),
          ProductId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Referral: Type.Optional(
            Type.String({ description: 'Represent the referral for this order' }),
          ),
          ShippingAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ShippingDescription: Type.Optional(
            Type.String({ description: 'Client instructions for shipping' }),
          ),
          Status: Type.Optional(
            Type.Union(
              [
                Type.Literal('PendingPayment'),
                Type.Literal('Processing'),
                Type.Literal('Shipped'),
                Type.Literal('Completed'),
                Type.Literal('OnHold'),
                Type.Literal('Cancelled'),
                Type.Literal('Refunded'),
                Type.Literal('Failed'),
              ],
              { description: 'Order status' },
            ),
          ),
          SubTotalAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TaxAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TotalAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          WhatHappensNextDescription: Type.Optional(
            Type.String({ description: 'What happens next description' }),
          ),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentGatewayDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentGatewayDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentGatewayDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentGatewayDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentGatewayDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all supported payment gateways (no currencies means all are supported)',
      tags: ['Payment'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(ListResultPaymentLinkSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ListResultPaymentLinkSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ListResultPaymentLinkSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'queryOptions.page': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'queryOptions.pageSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PaymentLinkSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AccessToken: Type.Optional(Type.String()),
          Client: Type.Optional(
            Type.Object({
              Address: Type.Optional(Type.String()),
              ClientCountryId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ClientCurrencyId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              CompanyRegistrationNumber: Type.Optional(Type.String()),
              DefaultDueDateInDays: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Email: Type.Optional(Type.String()),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.Optional(Type.String()),
              PhoneNumber: Type.Optional(Type.String()),
              UiLanguageId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              UserId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Vat: Type.Optional(Type.String()),
            }),
          ),
          ClientId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Currency: Type.Optional(
            Type.Object({
              Code: Type.Optional(Type.String()),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.Optional(Type.String()),
              Symbol: Type.Optional(Type.String()),
              Value: Type.Optional(Type.String()),
            }),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          DiscountAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Invoice: Type.Optional(
            Type.Object({
              AccessToken: Type.Optional(Type.String()),
              Activities: Type.Optional(
                Type.Array(
                  Type.Object({
                    EstimationId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    EstimationNumber: Type.Optional(Type.String()),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceNumber: Type.Optional(Type.String()),
                    Link: Type.Optional(Type.String()),
                    Message: Type.Optional(Type.String()),
                    OrderId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    OrderNumber: Type.Optional(Type.String()),
                    Type: Type.Optional(
                      Type.Union([
                        Type.Literal('Created'),
                        Type.Literal('Draft'),
                        Type.Literal('Cloned'),
                        Type.Literal('SentViaEmail'),
                        Type.Literal('SentViaSms'),
                        Type.Literal('SentReminderViaEmail'),
                        Type.Literal('SentReminderViaSms'),
                        Type.Literal('Opened'),
                        Type.Literal('Viewed'),
                        Type.Literal('Rejected'),
                        Type.Literal('Updated'),
                        Type.Literal('Paid'),
                        Type.Literal('Unpaid'),
                        Type.Literal('Overdue'),
                        Type.Literal('NewManualPayment'),
                        Type.Literal('NewPaymentWithPaypal'),
                        Type.Literal('NewPaymentWithStripe'),
                        Type.Literal('NewPaymentWithPayoneer'),
                        Type.Literal('SentToAccountant'),
                        Type.Literal('DownloadedAsPdf'),
                        Type.Literal('MarkAsPaidByTheClient'),
                        Type.Literal('OpenedAttachment'),
                        Type.Literal('NewPaymentWithSquare'),
                        Type.Literal('NewPaymentWithKlikAndPay'),
                        Type.Literal('NewPaymentWithRazorpay'),
                        Type.Literal('NewPaymentWithWepay'),
                        Type.Literal('NewPaymentWithHalkbank'),
                        Type.Literal('ChangeStatus'),
                        Type.Literal('OrderUpdated'),
                        Type.Literal('OrderCreated'),
                        Type.Literal('NewPaymentWithTwoCheckout'),
                        Type.Literal('NewPaymentWithPaymentWall'),
                        Type.Literal('NewPaymentWithBamboraEU'),
                        Type.Literal('NewPaymentWithBamboraNA'),
                        Type.Literal('Void'),
                        Type.Literal('NewPaymentWithNlb'),
                        Type.Literal('NewPaymentWithAuthorizeNet'),
                        Type.Literal('NewPaymentWithBraintree'),
                        Type.Literal('EstimationCreated'),
                        Type.Literal('EstimationDraft'),
                        Type.Literal('EstimationCloned'),
                        Type.Literal('EstimationSentViaEmail'),
                        Type.Literal('EstimationOpened'),
                        Type.Literal('EstimationViewed'),
                        Type.Literal('EstimationAccepted'),
                        Type.Literal('EstimationRejected'),
                        Type.Literal('EstimationUpdated'),
                        Type.Literal('EstimationDownloadedAsPdf'),
                        Type.Literal('InvoiceDigitallySigned'),
                      ]),
                    ),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
              ),
              Attachments: Type.Optional(
                Type.Array(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Link: Type.Optional(Type.String()),
                    ObfuscatedFileName: Type.Optional(Type.String()),
                    OriginalFileName: Type.Optional(Type.String()),
                    Size: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Type: Type.Optional(
                      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')]),
                    ),
                  }),
                ),
              ),
              ClientId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ClonedFromId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              CurrencyId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              DiscountAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Duedate: Type.Optional(Type.String({ format: 'date-time' })),
              EnablePartialPayments: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              EstimationId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              InvoiceCategoryId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              IsDigitallySigned: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              IssuedOn: Type.Optional(Type.String({ format: 'date-time' })),
              Items: Type.Optional(
                Type.Array(
                  Type.Object({
                    Cost: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Description: Type.Optional(Type.String()),
                    DiscountAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    DiscountPercentage: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Quantity: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    SubTotalAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TaxAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TaxId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TaxPercentage: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TotalAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    WorkTypeId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
              ),
              Notes: Type.Optional(Type.String()),
              Number: Type.Optional(Type.String()),
              OrderId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              PaymentGateways: Type.Optional(
                Type.Array(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.Optional(Type.String()),
                  }),
                ),
              ),
              PaymentLinkId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Payments: Type.Optional(
                Type.Array(
                  Type.Object({
                    Amount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Invoice: Type.Optional(InvoiceSchema),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    IsAutomatic: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    Note: Type.Optional(Type.String()),
                    PaidOn: Type.Optional(Type.String({ format: 'date-time' })),
                    ReferenceId: Type.Optional(Type.String()),
                    Type: Type.Optional(
                      Type.Union([
                        Type.Literal('Other'),
                        Type.Literal('Paypal'),
                        Type.Literal('Stripe'),
                        Type.Literal('Payoneer'),
                        Type.Literal('Bank'),
                        Type.Literal('Cash'),
                        Type.Literal('Cheque'),
                        Type.Literal('Ach'),
                        Type.Literal('Sepa'),
                        Type.Literal('Square'),
                        Type.Literal('KlikAndPay'),
                        Type.Literal('Razorpay'),
                        Type.Literal('Wepay'),
                        Type.Literal('Halkbank'),
                        Type.Literal('TwoCheckout'),
                        Type.Literal('PaymentWall'),
                        Type.Literal('BamboraEU'),
                        Type.Literal('BamboraNA'),
                        Type.Literal('Nlb'),
                        Type.Literal('AuthorizeNet'),
                        Type.Literal('Braintree'),
                      ]),
                    ),
                  }),
                ),
              ),
              PoNumber: Type.Optional(Type.String()),
              RecurringProfileId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ShouldSendReminders: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Status: Type.Optional(
                Type.Union([
                  Type.Literal('Draft'),
                  Type.Literal('Paid'),
                  Type.Literal('Unpaid'),
                  Type.Literal('Overdue'),
                  Type.Literal('Void'),
                ]),
              ),
              SubTotalAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              TaxAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Terms: Type.Optional(Type.String()),
              TotalAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              UserId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            }),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                PaymentLinkId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                SubTotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Tax: Type.Optional(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.Optional(Type.String()),
                    Percentage: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
                TaxAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkType: Type.Optional(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Title: Type.Optional(Type.String()),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
            ),
          ),
          Number: Type.Optional(Type.String()),
          SubTotalAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TaxAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TotalAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          User: Type.Optional(
            Type.Object({
              ActionNotificationsLastReadOn: Type.Optional(Type.String({ format: 'date-time' })),
              Email: Type.Optional(Type.String()),
              ExternalConnections: Type.Optional(
                Type.Array(
                  Type.Object({
                    AccessToken: Type.Optional(Type.String()),
                    AccessTokenSecret: Type.Optional(Type.String()),
                    Data: Type.Optional(Type.String()),
                    ExpiresOn: Type.Optional(Type.String({ format: 'date-time' })),
                    ExternalUserId: Type.Optional(Type.String()),
                    ExternalUsername: Type.Optional(Type.String()),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Provider: Type.Optional(Type.String()),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
              ),
              HasBeenOnboarded: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              IsLocked: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              IsVerified: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              KnowledgeNotificationsLastReadOn: Type.Optional(Type.String({ format: 'date-time' })),
              LastSeenOn: Type.Optional(Type.String({ format: 'date-time' })),
              Name: Type.Optional(Type.String()),
              Password: Type.Optional(Type.String()),
              PasswordSalt: Type.Optional(Type.String()),
              ReferralPath: Type.Optional(Type.String()),
              ReferredUsers: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ReferrerKey: Type.Optional(Type.String()),
              Settings: Type.Optional(
                Type.Object({
                  AccountantEmail: Type.Optional(Type.String()),
                  Address: Type.Optional(Type.String()),
                  ApiKey: Type.Optional(Type.String()),
                  ApiSecret: Type.Optional(Type.String()),
                  BackgroundImage: Type.Optional(Type.String()),
                  Bank: Type.Optional(Type.String()),
                  BankAccount: Type.Optional(Type.String()),
                  Cname: Type.Optional(Type.String()),
                  CompanyRegistrationNumber: Type.Optional(Type.String()),
                  Country: Type.Optional(
                    Type.Object({
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                  CountryId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Currency: Type.Optional(
                    Type.Object({
                      Code: Type.Optional(Type.String()),
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      Symbol: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                  CurrencyId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  CurrencySymbol: Type.Optional(Type.String()),
                  DefaultDateFormat: Type.Optional(Type.String()),
                  DefaultDueDateInDays: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  DoNotTrack: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  EnableClientPortal: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  EnablePredictiveInvoicing: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  EnableRecurringInvoicing: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  HasInvoiceLogo: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  Iban: Type.Optional(Type.String()),
                  Id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  InvoiceTemplate: Type.Optional(
                    Type.Union([
                      Type.Literal('Default'),
                      Type.Literal('Template1'),
                      Type.Literal('Template2'),
                    ]),
                  ),
                  InvoiceTemplateColorHex: Type.Optional(Type.String()),
                  PhoneNumber: Type.Optional(Type.String()),
                  Profession: Type.Optional(
                    Type.Union([
                      Type.Literal('Other'),
                      Type.Literal('DesignAndCreative'),
                      Type.Literal('SoftwareDevelopment'),
                      Type.Literal('ContentWritingAndMarketing'),
                      Type.Literal('Freelancers'),
                      Type.Literal('Consultants'),
                      Type.Literal('Smes'),
                      Type.Literal('Enterprise'),
                      Type.Literal('ECommerce'),
                      Type.Literal('Individual'),
                    ]),
                  ),
                  ReceiveSmsNotifications: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  ReferralProgram: Type.Optional(
                    Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')]),
                  ),
                  StoreCheckoutFields: Type.Optional(
                    Type.Union([
                      Type.Literal('ShowMinimumRequiredFields'),
                      Type.Literal('ShowAllFields'),
                    ]),
                  ),
                  StoreColorHex: Type.Optional(Type.String()),
                  StoreCurrency: Type.Optional(
                    Type.Object({
                      Code: Type.Optional(Type.String()),
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      Symbol: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                  StoreCurrencyId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  StoreCustomJavaScript: Type.Optional(Type.String()),
                  StoreDescription: Type.Optional(Type.String()),
                  StoreEmail: Type.Optional(Type.String()),
                  StoreLanguage: Type.Optional(
                    Type.Object({
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      UiCulture: Type.Optional(Type.String()),
                    }),
                  ),
                  StoreLanguageId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  StoreName: Type.Optional(Type.String()),
                  StorePurchaseEmailMessage: Type.Optional(Type.String()),
                  StorePurchaseThankYouMessage: Type.Optional(Type.String()),
                  StoreTextColorHex: Type.Optional(Type.String()),
                  StoreUrl: Type.Optional(Type.String()),
                  SubscribeToProductEmails: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  Swift: Type.Optional(Type.String()),
                  Terms: Type.Optional(Type.String()),
                  UserId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  UserSignature: Type.Optional(Type.String()),
                  VatNumber: Type.Optional(Type.String()),
                  YearsOfExperience: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
              ),
              Status: Type.Optional(
                Type.Union([
                  Type.Literal('Normal'),
                  Type.Literal('Fraudlent'),
                  Type.Literal('Locked'),
                ]),
              ),
              SubscriptionPlan: Type.Optional(
                Type.Object({
                  CancellatedOn: Type.Optional(Type.String({ format: 'date-time' })),
                  CouponCode: Type.Optional(Type.String()),
                  CurrencyCode: Type.Optional(Type.String()),
                  ExternalIdentifier: Type.Optional(Type.String()),
                  Features: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Literal('Api'),
                        Type.Literal('Teams'),
                        Type.Literal('Clients'),
                        Type.Literal('Shop'),
                        Type.Literal('PaymentLinks'),
                        Type.Literal('Cname'),
                      ]),
                    ),
                  ),
                  HasDuePayment: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  HasDuePaymentSince: Type.Optional(Type.String({ format: 'date-time' })),
                  Id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Identifier: Type.Optional(Type.String()),
                  IsActive: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  IsLifetime: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  LastPaymentOn: Type.Optional(Type.String({ format: 'date-time' })),
                  MaxClients: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Name: Type.Optional(Type.String()),
                  OnHold: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  OrderIdentifier: Type.Optional(Type.String()),
                  Price: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Recurrence: Type.Optional(
                    Type.Union([Type.Literal('Monthly'), Type.Literal('Yearly')]),
                  ),
                  SaleId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Status: Type.Optional(
                    Type.Union([
                      Type.Literal('ActiveTrial'),
                      Type.Literal('ExpiredTrial'),
                      Type.Literal('Active'),
                      Type.Literal('Canceled'),
                      Type.Literal('Fraudlent'),
                    ]),
                  ),
                  SystemCancelationReason: Type.Optional(
                    Type.Union([Type.Literal('FailToCaptureFee'), Type.Literal('Fraud')]),
                  ),
                  TrialEndsOn: Type.Optional(Type.String({ format: 'date-time' })),
                  TrialNumberOfDays: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  TrialStartsOn: Type.Optional(Type.String({ format: 'date-time' })),
                  UserId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Version: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
              ),
              Type: Type.Optional(
                Type.Union([
                  Type.Literal('Anonymous'),
                  Type.Literal('Customer'),
                  Type.Literal('SystemAdministrator'),
                  Type.Literal('Collaborator'),
                ]),
              ),
              Username: Type.Optional(Type.String()),
              VerifiedOn: Type.Optional(Type.String({ format: 'date-time' })),
              YearsOfExperience: Type.Optional(
                Type.Union([
                  Type.Literal('One'),
                  Type.Literal('OneToThree'),
                  Type.Literal('ThreeToFive'),
                  Type.Literal('SixPlus'),
                ]),
              ),
            }),
          ),
          UserId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PaymentLinkSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AccessToken: Type.Optional(Type.String()),
          Client: Type.Optional(
            Type.Object({
              Address: Type.Optional(Type.String()),
              ClientCountryId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ClientCurrencyId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              CompanyRegistrationNumber: Type.Optional(Type.String()),
              DefaultDueDateInDays: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Email: Type.Optional(Type.String()),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.Optional(Type.String()),
              PhoneNumber: Type.Optional(Type.String()),
              UiLanguageId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              UserId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Vat: Type.Optional(Type.String()),
            }),
          ),
          ClientId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Currency: Type.Optional(
            Type.Object({
              Code: Type.Optional(Type.String()),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Name: Type.Optional(Type.String()),
              Symbol: Type.Optional(Type.String()),
              Value: Type.Optional(Type.String()),
            }),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          DiscountAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Invoice: Type.Optional(
            Type.Object({
              AccessToken: Type.Optional(Type.String()),
              Activities: Type.Optional(
                Type.Array(
                  Type.Object({
                    EstimationId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    EstimationNumber: Type.Optional(Type.String()),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceNumber: Type.Optional(Type.String()),
                    Link: Type.Optional(Type.String()),
                    Message: Type.Optional(Type.String()),
                    OrderId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    OrderNumber: Type.Optional(Type.String()),
                    Type: Type.Optional(
                      Type.Union([
                        Type.Literal('Created'),
                        Type.Literal('Draft'),
                        Type.Literal('Cloned'),
                        Type.Literal('SentViaEmail'),
                        Type.Literal('SentViaSms'),
                        Type.Literal('SentReminderViaEmail'),
                        Type.Literal('SentReminderViaSms'),
                        Type.Literal('Opened'),
                        Type.Literal('Viewed'),
                        Type.Literal('Rejected'),
                        Type.Literal('Updated'),
                        Type.Literal('Paid'),
                        Type.Literal('Unpaid'),
                        Type.Literal('Overdue'),
                        Type.Literal('NewManualPayment'),
                        Type.Literal('NewPaymentWithPaypal'),
                        Type.Literal('NewPaymentWithStripe'),
                        Type.Literal('NewPaymentWithPayoneer'),
                        Type.Literal('SentToAccountant'),
                        Type.Literal('DownloadedAsPdf'),
                        Type.Literal('MarkAsPaidByTheClient'),
                        Type.Literal('OpenedAttachment'),
                        Type.Literal('NewPaymentWithSquare'),
                        Type.Literal('NewPaymentWithKlikAndPay'),
                        Type.Literal('NewPaymentWithRazorpay'),
                        Type.Literal('NewPaymentWithWepay'),
                        Type.Literal('NewPaymentWithHalkbank'),
                        Type.Literal('ChangeStatus'),
                        Type.Literal('OrderUpdated'),
                        Type.Literal('OrderCreated'),
                        Type.Literal('NewPaymentWithTwoCheckout'),
                        Type.Literal('NewPaymentWithPaymentWall'),
                        Type.Literal('NewPaymentWithBamboraEU'),
                        Type.Literal('NewPaymentWithBamboraNA'),
                        Type.Literal('Void'),
                        Type.Literal('NewPaymentWithNlb'),
                        Type.Literal('NewPaymentWithAuthorizeNet'),
                        Type.Literal('NewPaymentWithBraintree'),
                        Type.Literal('EstimationCreated'),
                        Type.Literal('EstimationDraft'),
                        Type.Literal('EstimationCloned'),
                        Type.Literal('EstimationSentViaEmail'),
                        Type.Literal('EstimationOpened'),
                        Type.Literal('EstimationViewed'),
                        Type.Literal('EstimationAccepted'),
                        Type.Literal('EstimationRejected'),
                        Type.Literal('EstimationUpdated'),
                        Type.Literal('EstimationDownloadedAsPdf'),
                        Type.Literal('InvoiceDigitallySigned'),
                      ]),
                    ),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
              ),
              Attachments: Type.Optional(
                Type.Array(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Link: Type.Optional(Type.String()),
                    ObfuscatedFileName: Type.Optional(Type.String()),
                    OriginalFileName: Type.Optional(Type.String()),
                    Size: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Type: Type.Optional(
                      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')]),
                    ),
                  }),
                ),
              ),
              ClientId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ClonedFromId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              CurrencyId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              DiscountAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Duedate: Type.Optional(Type.String({ format: 'date-time' })),
              EnablePartialPayments: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              EstimationId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              InvoiceCategoryId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              IsDigitallySigned: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              IssuedOn: Type.Optional(Type.String({ format: 'date-time' })),
              Items: Type.Optional(
                Type.Array(
                  Type.Object({
                    Cost: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Description: Type.Optional(Type.String()),
                    DiscountAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    DiscountPercentage: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Quantity: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    SubTotalAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TaxAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TaxId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TaxPercentage: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    TotalAmount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    WorkTypeId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
              ),
              Notes: Type.Optional(Type.String()),
              Number: Type.Optional(Type.String()),
              OrderId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              PaymentGateways: Type.Optional(
                Type.Array(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.Optional(Type.String()),
                  }),
                ),
              ),
              PaymentLinkId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Payments: Type.Optional(
                Type.Array(
                  Type.Object({
                    Amount: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Invoice: Type.Optional(InvoiceSchema),
                    InvoiceId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    IsAutomatic: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    Note: Type.Optional(Type.String()),
                    PaidOn: Type.Optional(Type.String({ format: 'date-time' })),
                    ReferenceId: Type.Optional(Type.String()),
                    Type: Type.Optional(
                      Type.Union([
                        Type.Literal('Other'),
                        Type.Literal('Paypal'),
                        Type.Literal('Stripe'),
                        Type.Literal('Payoneer'),
                        Type.Literal('Bank'),
                        Type.Literal('Cash'),
                        Type.Literal('Cheque'),
                        Type.Literal('Ach'),
                        Type.Literal('Sepa'),
                        Type.Literal('Square'),
                        Type.Literal('KlikAndPay'),
                        Type.Literal('Razorpay'),
                        Type.Literal('Wepay'),
                        Type.Literal('Halkbank'),
                        Type.Literal('TwoCheckout'),
                        Type.Literal('PaymentWall'),
                        Type.Literal('BamboraEU'),
                        Type.Literal('BamboraNA'),
                        Type.Literal('Nlb'),
                        Type.Literal('AuthorizeNet'),
                        Type.Literal('Braintree'),
                      ]),
                    ),
                  }),
                ),
              ),
              PoNumber: Type.Optional(Type.String()),
              RecurringProfileId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ShouldSendReminders: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Status: Type.Optional(
                Type.Union([
                  Type.Literal('Draft'),
                  Type.Literal('Paid'),
                  Type.Literal('Unpaid'),
                  Type.Literal('Overdue'),
                  Type.Literal('Void'),
                ]),
              ),
              SubTotalAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              TaxAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              Terms: Type.Optional(Type.String()),
              TotalAmount: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              UserId: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            }),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                PaymentLinkId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Quantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                SubTotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Tax: Type.Optional(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Name: Type.Optional(Type.String()),
                    Percentage: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
                TaxAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkType: Type.Optional(
                  Type.Object({
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Title: Type.Optional(Type.String()),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
            ),
          ),
          Number: Type.Optional(Type.String()),
          SubTotalAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TaxAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          TotalAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          User: Type.Optional(
            Type.Object({
              ActionNotificationsLastReadOn: Type.Optional(Type.String({ format: 'date-time' })),
              Email: Type.Optional(Type.String()),
              ExternalConnections: Type.Optional(
                Type.Array(
                  Type.Object({
                    AccessToken: Type.Optional(Type.String()),
                    AccessTokenSecret: Type.Optional(Type.String()),
                    Data: Type.Optional(Type.String()),
                    ExpiresOn: Type.Optional(Type.String({ format: 'date-time' })),
                    ExternalUserId: Type.Optional(Type.String()),
                    ExternalUsername: Type.Optional(Type.String()),
                    Id: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    Provider: Type.Optional(Type.String()),
                    UserId: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                  }),
                ),
              ),
              HasBeenOnboarded: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              Id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              IsLocked: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              IsVerified: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              KnowledgeNotificationsLastReadOn: Type.Optional(Type.String({ format: 'date-time' })),
              LastSeenOn: Type.Optional(Type.String({ format: 'date-time' })),
              Name: Type.Optional(Type.String()),
              Password: Type.Optional(Type.String()),
              PasswordSalt: Type.Optional(Type.String()),
              ReferralPath: Type.Optional(Type.String()),
              ReferredUsers: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              ReferrerKey: Type.Optional(Type.String()),
              Settings: Type.Optional(
                Type.Object({
                  AccountantEmail: Type.Optional(Type.String()),
                  Address: Type.Optional(Type.String()),
                  ApiKey: Type.Optional(Type.String()),
                  ApiSecret: Type.Optional(Type.String()),
                  BackgroundImage: Type.Optional(Type.String()),
                  Bank: Type.Optional(Type.String()),
                  BankAccount: Type.Optional(Type.String()),
                  Cname: Type.Optional(Type.String()),
                  CompanyRegistrationNumber: Type.Optional(Type.String()),
                  Country: Type.Optional(
                    Type.Object({
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                  CountryId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Currency: Type.Optional(
                    Type.Object({
                      Code: Type.Optional(Type.String()),
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      Symbol: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                  CurrencyId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  CurrencySymbol: Type.Optional(Type.String()),
                  DefaultDateFormat: Type.Optional(Type.String()),
                  DefaultDueDateInDays: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  DoNotTrack: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  EnableClientPortal: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  EnablePredictiveInvoicing: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  EnableRecurringInvoicing: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  HasInvoiceLogo: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  Iban: Type.Optional(Type.String()),
                  Id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  InvoiceTemplate: Type.Optional(
                    Type.Union([
                      Type.Literal('Default'),
                      Type.Literal('Template1'),
                      Type.Literal('Template2'),
                    ]),
                  ),
                  InvoiceTemplateColorHex: Type.Optional(Type.String()),
                  PhoneNumber: Type.Optional(Type.String()),
                  Profession: Type.Optional(
                    Type.Union([
                      Type.Literal('Other'),
                      Type.Literal('DesignAndCreative'),
                      Type.Literal('SoftwareDevelopment'),
                      Type.Literal('ContentWritingAndMarketing'),
                      Type.Literal('Freelancers'),
                      Type.Literal('Consultants'),
                      Type.Literal('Smes'),
                      Type.Literal('Enterprise'),
                      Type.Literal('ECommerce'),
                      Type.Literal('Individual'),
                    ]),
                  ),
                  ReceiveSmsNotifications: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  ReferralProgram: Type.Optional(
                    Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')]),
                  ),
                  StoreCheckoutFields: Type.Optional(
                    Type.Union([
                      Type.Literal('ShowMinimumRequiredFields'),
                      Type.Literal('ShowAllFields'),
                    ]),
                  ),
                  StoreColorHex: Type.Optional(Type.String()),
                  StoreCurrency: Type.Optional(
                    Type.Object({
                      Code: Type.Optional(Type.String()),
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      Symbol: Type.Optional(Type.String()),
                      Value: Type.Optional(Type.String()),
                    }),
                  ),
                  StoreCurrencyId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  StoreCustomJavaScript: Type.Optional(Type.String()),
                  StoreDescription: Type.Optional(Type.String()),
                  StoreEmail: Type.Optional(Type.String()),
                  StoreLanguage: Type.Optional(
                    Type.Object({
                      Id: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      Name: Type.Optional(Type.String()),
                      UiCulture: Type.Optional(Type.String()),
                    }),
                  ),
                  StoreLanguageId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  StoreName: Type.Optional(Type.String()),
                  StorePurchaseEmailMessage: Type.Optional(Type.String()),
                  StorePurchaseThankYouMessage: Type.Optional(Type.String()),
                  StoreTextColorHex: Type.Optional(Type.String()),
                  StoreUrl: Type.Optional(Type.String()),
                  SubscribeToProductEmails: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  Swift: Type.Optional(Type.String()),
                  Terms: Type.Optional(Type.String()),
                  UserId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  UserSignature: Type.Optional(Type.String()),
                  VatNumber: Type.Optional(Type.String()),
                  YearsOfExperience: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
              ),
              Status: Type.Optional(
                Type.Union([
                  Type.Literal('Normal'),
                  Type.Literal('Fraudlent'),
                  Type.Literal('Locked'),
                ]),
              ),
              SubscriptionPlan: Type.Optional(
                Type.Object({
                  CancellatedOn: Type.Optional(Type.String({ format: 'date-time' })),
                  CouponCode: Type.Optional(Type.String()),
                  CurrencyCode: Type.Optional(Type.String()),
                  ExternalIdentifier: Type.Optional(Type.String()),
                  Features: Type.Optional(
                    Type.Array(
                      Type.Union([
                        Type.Literal('Api'),
                        Type.Literal('Teams'),
                        Type.Literal('Clients'),
                        Type.Literal('Shop'),
                        Type.Literal('PaymentLinks'),
                        Type.Literal('Cname'),
                      ]),
                    ),
                  ),
                  HasDuePayment: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  HasDuePaymentSince: Type.Optional(Type.String({ format: 'date-time' })),
                  Id: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Identifier: Type.Optional(Type.String()),
                  IsActive: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  IsLifetime: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  LastPaymentOn: Type.Optional(Type.String({ format: 'date-time' })),
                  MaxClients: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Name: Type.Optional(Type.String()),
                  OnHold: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  OrderIdentifier: Type.Optional(Type.String()),
                  Price: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Recurrence: Type.Optional(
                    Type.Union([Type.Literal('Monthly'), Type.Literal('Yearly')]),
                  ),
                  SaleId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Status: Type.Optional(
                    Type.Union([
                      Type.Literal('ActiveTrial'),
                      Type.Literal('ExpiredTrial'),
                      Type.Literal('Active'),
                      Type.Literal('Canceled'),
                      Type.Literal('Fraudlent'),
                    ]),
                  ),
                  SystemCancelationReason: Type.Optional(
                    Type.Union([Type.Literal('FailToCaptureFee'), Type.Literal('Fraud')]),
                  ),
                  TrialEndsOn: Type.Optional(Type.String({ format: 'date-time' })),
                  TrialNumberOfDays: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  TrialStartsOn: Type.Optional(Type.String({ format: 'date-time' })),
                  UserId: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  Version: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
              ),
              Type: Type.Optional(
                Type.Union([
                  Type.Literal('Anonymous'),
                  Type.Literal('Customer'),
                  Type.Literal('SystemAdministrator'),
                  Type.Literal('Collaborator'),
                ]),
              ),
              Username: Type.Optional(Type.String()),
              VerifiedOn: Type.Optional(Type.String({ format: 'date-time' })),
              YearsOfExperience: Type.Optional(
                Type.Union([
                  Type.Literal('One'),
                  Type.Literal('OneToThree'),
                  Type.Literal('ThreeToFive'),
                  Type.Literal('SixPlus'),
                ]),
              ),
            }),
          ),
          UserId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(PaymentLinkUriApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(PaymentLinkUriApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(PaymentLinkUriApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's payment link",
      tags: ['PaymentLink'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all products for the account',
      tags: ['Product'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'queryOptions.page': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'queryOptions.pageSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing product',
      tags: ['Product'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProductDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(ProductFullDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ProductFullDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(ProductFullDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return product details',
      tags: ['Product'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a product',
      tags: ['Product'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProductCreateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AfterPaymentDescription: Type.Optional(
            Type.String({ description: 'After payment description' }),
          ),
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of product attachments' },
            ),
          ),
          ButtonCallToAction: Type.Optional(
            Type.String({
              description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
            }),
          ),
          Coupons: Type.Optional(
            Type.Array(
              Type.Object({
                Code: Type.Optional(
                  Type.String({ description: 'Coupon to apply in order to get the discount' }),
                ),
                DiscountAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                ValidUntil: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Coupon expiration date' }),
                ),
              }),
              { description: 'List of product coupons' },
            ),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Description: Type.Optional(Type.String({ description: 'Product description' })),
          Discounts: Type.Optional(
            Type.Array(
              Type.Object({
                DiscountAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Name: Type.Optional(Type.String({ description: 'Name' })),
                ValidFrom: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Discount start date' }),
                ),
                ValidTo: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Discount expiration date' }),
                ),
              }),
              { description: 'List of product discounts' },
            ),
          ),
          IsFeatured: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(Type.String({ description: 'General description' })),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                MinimumQuantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                ReferenceId: Type.Optional(Type.String({ description: 'Product SKU' })),
                SubTotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of product items' },
            ),
          ),
          Name: Type.Optional(Type.String({ description: 'Product alias' })),
          PaymentGateways: Type.Optional(
            Type.Array(ProductGatewayApiModelSchema, {
              description: 'List of enabled payment gateways for this product',
            }),
          ),
          ShippingAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ShippingDescription: Type.Optional(
            Type.String({ description: 'Client instructions for shipping' }),
          ),
          Status: Type.Optional(
            Type.Union(
              [Type.Literal('Active'), Type.Literal('NotAvailable'), Type.Literal('Inactive')],
              { description: 'Product availability status' },
            ),
          ),
          WhatHappensNextDescription: Type.Optional(
            Type.String({ description: 'What happens next description' }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProductUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          AfterPaymentDescription: Type.Optional(
            Type.String({ description: 'After payment description' }),
          ),
          Attachments: Type.Optional(
            Type.Array(
              Type.Object({
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Link: Type.Optional(Type.String({ description: 'Link to the file' })),
                ObfuscatedFileName: Type.Optional(
                  Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
                ),
                OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
                Size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Type: Type.Optional(
                  Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
                    description: 'Type of the link (Attached or external)',
                  }),
                ),
              }),
              { description: 'List of product attachments' },
            ),
          ),
          ButtonCallToAction: Type.Optional(
            Type.String({
              description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
            }),
          ),
          Coupons: Type.Optional(
            Type.Array(
              Type.Object({
                Code: Type.Optional(
                  Type.String({ description: 'Coupon to apply in order to get the discount' }),
                ),
                DiscountAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                ValidUntil: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Coupon expiration date' }),
                ),
              }),
              { description: 'List of product coupons' },
            ),
          ),
          CurrencyId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Description: Type.Optional(Type.String({ description: 'Product description' })),
          Discounts: Type.Optional(
            Type.Array(
              Type.Object({
                DiscountAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                DiscountPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Name: Type.Optional(Type.String({ description: 'Name' })),
                ValidFrom: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Discount start date' }),
                ),
                ValidTo: Type.Optional(
                  Type.String({ format: 'date-time', description: 'Discount expiration date' }),
                ),
              }),
              { description: 'List of product discounts' },
            ),
          ),
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          IsFeatured: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Items: Type.Optional(
            Type.Array(
              Type.Object({
                Cost: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                Description: Type.Optional(Type.String({ description: 'General description' })),
                Id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                MinimumQuantity: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                ReferenceId: Type.Optional(Type.String({ description: 'Product SKU' })),
                SubTotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TaxPercentage: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                TotalAmount: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                WorkTypeId: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              }),
              { description: 'List of product items' },
            ),
          ),
          Name: Type.Optional(Type.String({ description: 'Product alias' })),
          PaymentGateways: Type.Optional(
            Type.Array(ProductGatewayApiModelSchema, {
              description: 'List of enabled payment gateways for this product',
            }),
          ),
          ShippingAmount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ShippingDescription: Type.Optional(
            Type.String({ description: 'Client instructions for shipping' }),
          ),
          Status: Type.Optional(
            Type.Union(
              [Type.Literal('Active'), Type.Literal('NotAvailable'), Type.Literal('Inactive')],
              { description: 'Product availability status' },
            ),
          ),
          WhatHappensNextDescription: Type.Optional(
            Type.String({ description: 'What happens next description' }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TaxDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(TaxDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(TaxDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TaxDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(TaxDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all taxes for the account',
      tags: ['Tax'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing tax',
      tags: ['Tax'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaxDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a tax',
      tags: ['Tax'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaxCreateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(Type.String({ description: 'Name of the task' })),
          Percentage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TaxUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Name: Type.Optional(Type.String({ description: 'Name of the task' })),
          Percentage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all work types for the account',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing work type',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkTypeDeleteApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(WorkTypeDetailsApiModelSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(WorkTypeDetailsApiModelSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(WorkTypeDetailsApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return work type details',
      tags: ['WorkType'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          workTypeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Integer())) },
          },
          description: 'OK',
        },
      },
      summary: 'Create a work type',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkTypeCreateApiModelSchema)),
    validator('form', toStandardSchemaV1(WorkTypeCreateApiModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/worktype/search',
    describeRoute({
      operationId: 'WorkTypeApi_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkTypeDetailsApiModelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all work types for the account that match the query param',
      tags: ['WorkType'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'queryOptions.query': Type.Optional(Type.String()),
          'queryOptions.orderBy': Type.Optional(Type.String()),
          'queryOptions.order': Type.Optional(
            Type.Union([Type.Literal('None'), Type.Literal('Asc'), Type.Literal('Desc')]),
          ),
          'queryOptions.page': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'queryOptions.pageSize': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-key': Type.Optional(Type.String({ default: '[authentication key]' })),
          'x-auth-secret': Type.Optional(Type.String({ default: '[authentication secret]' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkTypeUpdateApiModelSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          Id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          Title: Type.Optional(
            Type.String({
              description: 'Indicates the title of of the work type (Logo design, development...)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
