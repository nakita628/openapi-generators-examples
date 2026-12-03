import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ClientDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ClientDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ClientDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ClientDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(ClientDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
      },
      summary: 'Check if the provided client can be deleted',
      tags: ['Client'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing client',
      tags: ['Client'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of client to be deleted' }),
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
              schema: resolver(Schema.toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ClientDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return client details. Activities and invoices included.',
      tags: ['Client'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a client',
      tags: ['Client'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientCreateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AdditionalEmails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AdditionalClientEmailApiModelSchema)),
            ).annotate({ description: 'Client additional emails contact for CC' }),
          ),
          Address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client business address' }),
          ),
          ClientCountryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Indicates the country where the clients is from' }),
          ),
          ClientCurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Indicates the default system currency used by the user for the client',
              }),
          ),
          CompanyRegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "Client's Company Registration Number" }),
          ),
          DefaultDueDateInDays: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Client custom payment terms' }),
          ),
          Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the client' })),
          PhoneNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client phone numer' }),
          ),
          UiLanguageId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Hold a value of the language in which the invoice will be sent',
              }),
          ),
          Vat: Schema.optionalKey(Schema.String.annotate({ description: "Client's VAT number" })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClientUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AdditionalEmails: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AdditionalClientEmailApiModelSchema)),
            ).annotate({ description: 'Client additional emails contact for CC' }),
          ),
          Address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client business address' }),
          ),
          ClientCountryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Indicates the country where the clients is from' }),
          ),
          ClientCurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  'Indicates the default system currency used by the user for the client',
              }),
          ),
          CompanyRegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ description: "Client's Company Registration Number" }),
          ),
          DefaultDueDateInDays: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Client custom payment terms' }),
          ),
          Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Entity id' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the client' })),
          PhoneNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client phone numer' }),
          ),
          UiLanguageId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Hold a value of the language in which the invoice will be sent',
              }),
          ),
          Vat: Schema.optionalKey(Schema.String.annotate({ description: "Client's VAT number" })),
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
              schema: resolver(
                Schema.toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ListResultEstimationDetailsApiModelSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'queryOptions.pageSize': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
      },
      summary: 'Change estimation status',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EstimationChangeStatusApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Estimation Id' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
              description: 'New status of the estimation',
            }),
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
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Convert the estimation to an invoice',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing estimation',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EstimationDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of estimation to be deleted' }),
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
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EstimationCreateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of estimation attachments' }),
          ),
          ClientId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The client to whom this estimation is assigned' }),
          ),
          ClonedFromId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Indicate from which estimation this estimation has been cloned from',
              }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the currency for the estimation amounts' }),
          ),
          ExpiresOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the estimation will be proclamed as due' }),
          ),
          IssuedOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the estimation was issued' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Amount per unit' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Additional description attached to the estimation item',
                      }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage for the overall amount' }),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Quantity in total used for the work type' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Tax applied on the item' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Task percentage. Ex: 18%' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Work type (Name of the service)' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of estimation items' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Internal note regarding the estimation' }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique estimation number' }),
          ),
          PaymentGateways: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EstimationGatewayApiModelSchema)),
            ).annotate({ description: 'List of enabled payment gateways for this estimation' }),
          ),
          PoNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
              description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
            }),
          ),
          Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided estimation to the client',
      tags: ['Estimation'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendEstimationToClientApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttachPdf: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Should attach pdf file' }),
          ),
          EstimationId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the estimation' }),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the estimation' }),
          ),
          Message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to be embedded in the email' }),
          ),
          SendToSelf: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Should email copy be send to self' }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subject for the email' }),
          ),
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
                Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Accepted', 'Rejected'])),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Accepted', 'Rejected'])),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Accepted', 'Rejected'])),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Accepted', 'Rejected'])),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Literals(['Draft', 'Accepted', 'Rejected'])),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationFullDetailsApiModelSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EstimationUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Id of estimation attachment' }),
                    ),
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of estimation attachments' }),
          ),
          ClientId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The client to whom this estimation is assigned' }),
          ),
          ClonedFromId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Indicate from which estimation this estimation has been cloned from',
              }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the currency for the estimation amounts' }),
          ),
          ExpiresOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the estimation will be proclamed as due' }),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'estimation id' }),
          ),
          IssuedOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the estimation was issued' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Amount per unit' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Additional description attached to the estimation item',
                      }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage for the overall amount' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Id of estimation item' }),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Quantity in total used for the work type' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Tax applied on the item' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Task percentage. Ex: 18%' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Work type (Name of the service)' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of estimation items' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Internal note regarding the estimation' }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique estimation number' }),
          ),
          PaymentGateways: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(EstimationGatewayApiModelSchema)),
            ).annotate({ description: 'List of enabled payment gateways for this estimation' }),
          ),
          PoNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
              description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
            }),
          ),
          Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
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
              schema: resolver(Schema.toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(EstimationUriApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's invoice",
      tags: ['Estimation'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CountryDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CountryDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CountryDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CountryDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CountryDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CurrencyDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CurrencyDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CurrencyDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CurrencyDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CurrencyDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all of the platform supported Date Formats',
      tags: ['General'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UILanguageDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UILanguageDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UILanguageDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UILanguageDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UILanguageDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceDetailsApiModelSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'queryOptions.pageSize': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultInvoiceCategoryApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return all invoice categories for the account',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'OK',
        },
      },
      summary: 'Change invoice status',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeStatusApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Invoice Id' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
              description: 'New status of the invoice',
            }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of invoice to be deleted' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceCategoryDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return invoice data',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceCreateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of invoice attachments' }),
          ),
          ClientId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The client to whom this invoice is assigned' }),
          ),
          ClonedFromId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Indicate from which invoice this invoice has been cloned from',
              }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the currency for the invoice amounts' }),
          ),
          Duedate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the invoice will be proclamed as due' }),
          ),
          InvoiceCategoryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Hold the id of the invoice category' }),
          ),
          IssuedOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the invoice was issued' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Amount per unit' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Additional description attached to the invoice item',
                      }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage for the overall amount' }),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Quantity in total used for the work type' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Tax applied on the item' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Task percentage. Ex: 18%' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Work type (Name of the service)' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of invoice items' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Internal note regarding the invoice' }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique invoice number' }),
          ),
          PaymentGateways: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(InvoiceGatewayApiModelSchema)),
            ).annotate({ description: 'List of enabled payment gateways for this invoice' }),
          ),
          PoNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
          ),
          RecurringProfile: Schema.optionalKey(
            Schema.Struct({
              DayOfMonth: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'Day of month when the recurrance should happen' }),
              ),
              DayOfWeek: Schema.optionalKey(
                Schema.Literals([
                  'Sunday',
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday',
                ]).annotate({ description: 'Day when the recurrance should happen' }),
              ),
              DueDateInDays: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description:
                      'Total number of days for the client to pay the invoice after issuing it',
                  }),
              ),
              EndOfRecurrance: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Indcate the date when the recurrance should stop' }),
              ),
              Month: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'Month when the recurrance should happen' }),
              ),
              RecurrancePattern: Schema.optionalKey(
                Schema.Literals(['Daily', 'Weekly', 'Monthly', 'Yearly']).annotate({
                  description: 'How often the recurrance occurs',
                }),
              ),
              RecurranceValue: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description:
                      'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
                  }),
              ),
              StartOfRecurrance: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Indcate the date when the recurrance has started' }),
              ),
              Status: Schema.optionalKey(
                Schema.Literals(['Pending', 'Active', 'Cancelled', 'Finished']).annotate({
                  description: 'The status of the recurrance',
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
                }),
              ),
            }).annotate({ description: 'Definition of invoice recurring profile' }),
          ),
          RecurringProfileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Hold the id of the recurring profile' }),
          ),
          ShouldSendReminders: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Should send email reminders to client?' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
              description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
            }),
          ),
          Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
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
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceCategoryCreateApiModelSchema)),
    validator('form', Schema.toStandardSchemaV1(InvoiceCategoryCreateApiModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invoice/pdf',
    describeRoute({
      operationId: 'InvoiceApi_Pdf',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Return the PDF for the invoice',
      tags: ['Invoice'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          signedVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the accountant',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendInvoiceToAccountantApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the invoice' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send the provided invoice to the client',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SendInvoiceToClientApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AttachPdf: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Should attach pdf file' }),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the invoice' }),
          ),
          InvoiceId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the invoice' }),
          ),
          Message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to be embedded in the email' }),
          ),
          SendToSelf: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Should email copy be send to self' }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subject for the email' }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
                ),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing invoice',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Id of invoice attachment' }),
                    ),
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of invoice attachments' }),
          ),
          ClientId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'The client to whom this invoice is assigned' }),
          ),
          ClonedFromId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Indicate from which invoice this invoice has been cloned from',
              }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of the currency for the invoice amounts' }),
          ),
          Duedate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the invoice will be proclamed as due' }),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Invoice id' }),
          ),
          InvoiceCategoryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Hold the id of the invoice category' }),
          ),
          IssuedOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Indicates when the invoice was issued' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Amount per unit' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Additional description attached to the invoice item',
                      }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage for the overall amount' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Id of invoice item' }),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Quantity in total used for the work type' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Tax applied on the item' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Task percentage. Ex: 18%' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Work type (Name of the service)' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of invoice items' }),
          ),
          Notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Internal note regarding the invoice' }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique invoice number' }),
          ),
          PaymentGateways: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(InvoiceGatewayApiModelSchema)),
            ).annotate({ description: 'List of enabled payment gateways for this invoice' }),
          ),
          PoNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
          ),
          RecurringProfile: Schema.optionalKey(
            Schema.Struct({
              DayOfMonth: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'Day of month when the recurrance should happen' }),
              ),
              DayOfWeek: Schema.optionalKey(
                Schema.Literals([
                  'Sunday',
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday',
                ]).annotate({ description: 'Day when the recurrance should happen' }),
              ),
              DueDateInDays: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description:
                      'Total number of days for the client to pay the invoice after issuing it',
                  }),
              ),
              EndOfRecurrance: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Indcate the date when the recurrance should stop' }),
              ),
              Month: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'Month when the recurrance should happen' }),
              ),
              RecurrancePattern: Schema.optionalKey(
                Schema.Literals(['Daily', 'Weekly', 'Monthly', 'Yearly']).annotate({
                  description: 'How often the recurrance occurs',
                }),
              ),
              RecurranceValue: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description:
                      'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
                  }),
              ),
              StartOfRecurrance: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'Indcate the date when the recurrance has started' }),
              ),
              Status: Schema.optionalKey(
                Schema.Literals(['Pending', 'Active', 'Cancelled', 'Finished']).annotate({
                  description: 'The status of the recurrance',
                }),
              ),
              Title: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
                }),
              ),
            }).annotate({ description: 'Definition of invoice recurring profile' }),
          ),
          RecurringProfileId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Hold the id of the recurring profile' }),
          ),
          ShouldSendReminders: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Should send email reminders to client?' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
              description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
            }),
          ),
          Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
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
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceCategoryApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update an existing invoice category',
      tags: ['Invoice'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvoiceCategoryUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Entity id' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name' })),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)) },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvoiceUriApiModelSchema)) },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's invoice",
      tags: ['Invoice'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultOrderDetailsApiModelSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'queryOptions.pageSize': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderShippingDetailsApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client street and number' }),
          ),
          CountryId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Client country id' }),
          ),
          Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Client name' })),
          PhoneNumber: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client phone number' }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeOrderStatusApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Order Id' }),
          ),
          Reason: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason for status change' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals([
              'PendingPayment',
              'Processing',
              'Shipped',
              'Completed',
              'OnHold',
              'Cancelled',
              'Refunded',
              'Failed',
            ]).annotate({ description: 'New status of the order' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing order',
      tags: ['Order'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of order to be deleted' }),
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
              schema: resolver(Schema.toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(OrderFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return order details',
      tags: ['Order'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create an order',
      tags: ['Order'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderCreateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AfterPaymentDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'After payment description' }),
          ),
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of Order attachments' }),
          ),
          CouponCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'Coupon to apply in order to get the discount' }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Foreign key Currency' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product description' }),
          ),
          DiscountAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Discount amount' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Work item cost' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'General description' }),
                    ),
                    ProductItemId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key product item id' }),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Work item quantity' }),
                    ),
                    ReferenceId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Order SKU' }),
                    ),
                    SubTotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Subtotal amount of product' }),
                    ),
                    TaxAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Tax amount' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key Tax id' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Tax percentage' }),
                    ),
                    TotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Total amount of product' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key work type id' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of Order items' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
          Note: Schema.optionalKey(
            Schema.String.annotate({ description: 'Customer note to seller' }),
          ),
          OrderBillingDetails: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.String.annotate({ description: 'Client street and number' }),
              ),
              CountryId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'Client country id' }),
              ),
              Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
              Name: Schema.optionalKey(Schema.String.annotate({ description: 'Client name' })),
              PhoneNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'Client phone number' }),
              ),
            }),
          ),
          OrderShippingDetails: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(
                Schema.String.annotate({ description: 'Client street and number' }),
              ),
              CountryId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({ description: 'Client country id' }),
              ),
              Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
              Name: Schema.optionalKey(Schema.String.annotate({ description: 'Client name' })),
              PhoneNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'Client phone number' }),
              ),
            }),
          ),
          ProductId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Product id' }),
          ),
          Referral: Schema.optionalKey(
            Schema.String.annotate({ description: 'Represent the referral for this order' }),
          ),
          ShippingAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Cost for shipping the product' }),
          ),
          ShippingDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client instructions for shipping' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals([
              'PendingPayment',
              'Processing',
              'Shipped',
              'Completed',
              'OnHold',
              'Cancelled',
              'Refunded',
              'Failed',
            ]).annotate({ description: 'Order status' }),
          ),
          SubTotalAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Sub total amount' }),
          ),
          TaxAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Tax amount' }),
          ),
          TotalAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Total amount' }),
          ),
          WhatHappensNextDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'What happens next description' }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PaymentGatewayDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PaymentGatewayDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PaymentGatewayDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PaymentGatewayDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(PaymentGatewayDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultPaymentLinkSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'queryOptions.pageSize': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentLinkSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccessToken: Schema.optionalKey(Schema.String),
          Client: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(Schema.String),
              ClientCountryId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ClientCurrencyId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              CompanyRegistrationNumber: Schema.optionalKey(Schema.String),
              DefaultDueDateInDays: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Email: Schema.optionalKey(Schema.String),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Name: Schema.optionalKey(Schema.String),
              PhoneNumber: Schema.optionalKey(Schema.String),
              UiLanguageId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              UserId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Vat: Schema.optionalKey(Schema.String),
            }),
          ),
          ClientId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          Currency: Schema.optionalKey(
            Schema.Struct({
              Code: Schema.optionalKey(Schema.String),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Name: Schema.optionalKey(Schema.String),
              Symbol: Schema.optionalKey(Schema.String),
              Value: Schema.optionalKey(Schema.String),
            }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          DiscountAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          Invoice: Schema.optionalKey(
            Schema.Struct({
              AccessToken: Schema.optionalKey(Schema.String),
              Activities: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        EstimationId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        EstimationNumber: Schema.optionalKey(Schema.String),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceNumber: Schema.optionalKey(Schema.String),
                        Link: Schema.optionalKey(Schema.String),
                        Message: Schema.optionalKey(Schema.String),
                        OrderId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        OrderNumber: Schema.optionalKey(Schema.String),
                        Type: Schema.optionalKey(
                          Schema.Literals([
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
                          ]),
                        ),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              Attachments: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Link: Schema.optionalKey(Schema.String),
                        ObfuscatedFileName: Schema.optionalKey(Schema.String),
                        OriginalFileName: Schema.optionalKey(Schema.String),
                        Size: Schema.optionalKey(
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                        ),
                        Type: Schema.optionalKey(Schema.Literals(['External', 'Uploaded'])),
                      }),
                    ),
                  ),
                ),
              ),
              ClientId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ClonedFromId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              CurrencyId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              DiscountAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              Duedate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              EnablePartialPayments: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              EstimationId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              InvoiceCategoryId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              IsDigitallySigned: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              IssuedOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Items: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Cost: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        Description: Schema.optionalKey(Schema.String),
                        DiscountAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        DiscountPercentage: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Quantity: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        SubTotalAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        TaxAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        TaxId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        TaxPercentage: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        TotalAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        WorkTypeId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              Notes: Schema.optionalKey(Schema.String),
              Number: Schema.optionalKey(Schema.String),
              OrderId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              PaymentGateways: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                ),
              ),
              PaymentLinkId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Payments: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Amount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Invoice: Schema.optionalKey(InvoiceSchema),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        IsAutomatic: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        Note: Schema.optionalKey(Schema.String),
                        PaidOn: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        ReferenceId: Schema.optionalKey(Schema.String),
                        Type: Schema.optionalKey(
                          Schema.Literals([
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
                          ]),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              PoNumber: Schema.optionalKey(Schema.String),
              RecurringProfileId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ShouldSendReminders: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              Status: Schema.optionalKey(
                Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
              ),
              SubTotalAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              TaxAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              Terms: Schema.optionalKey(Schema.String),
              TotalAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              UserId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
            }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    DiscountAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    PaymentLinkId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    SubTotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    Tax: Schema.optionalKey(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Name: Schema.optionalKey(Schema.String),
                        Percentage: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                    TaxAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    TotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    WorkType: Schema.optionalKey(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Title: Schema.optionalKey(Schema.String),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                  }),
                ),
              ),
            ),
          ),
          Number: Schema.optionalKey(Schema.String),
          SubTotalAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          TaxAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          TotalAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          User: Schema.optionalKey(
            Schema.Struct({
              ActionNotificationsLastReadOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Email: Schema.optionalKey(Schema.String),
              ExternalConnections: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        AccessToken: Schema.optionalKey(Schema.String),
                        AccessTokenSecret: Schema.optionalKey(Schema.String),
                        Data: Schema.optionalKey(Schema.String),
                        ExpiresOn: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        ExternalUserId: Schema.optionalKey(Schema.String),
                        ExternalUsername: Schema.optionalKey(Schema.String),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Provider: Schema.optionalKey(Schema.String),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              HasBeenOnboarded: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              IsLocked: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              IsVerified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              KnowledgeNotificationsLastReadOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              LastSeenOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Name: Schema.optionalKey(Schema.String),
              Password: Schema.optionalKey(Schema.String),
              PasswordSalt: Schema.optionalKey(Schema.String),
              ReferralPath: Schema.optionalKey(Schema.String),
              ReferredUsers: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ReferrerKey: Schema.optionalKey(Schema.String),
              Settings: Schema.optionalKey(
                Schema.Struct({
                  AccountantEmail: Schema.optionalKey(Schema.String),
                  Address: Schema.optionalKey(Schema.String),
                  ApiKey: Schema.optionalKey(Schema.String),
                  ApiSecret: Schema.optionalKey(Schema.String),
                  BackgroundImage: Schema.optionalKey(Schema.String),
                  Bank: Schema.optionalKey(Schema.String),
                  BankAccount: Schema.optionalKey(Schema.String),
                  Cname: Schema.optionalKey(Schema.String),
                  CompanyRegistrationNumber: Schema.optionalKey(Schema.String),
                  Country: Schema.optionalKey(
                    Schema.Struct({
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      Value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  CountryId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Currency: Schema.optionalKey(
                    Schema.Struct({
                      Code: Schema.optionalKey(Schema.String),
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      Symbol: Schema.optionalKey(Schema.String),
                      Value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  CurrencyId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  CurrencySymbol: Schema.optionalKey(Schema.String),
                  DefaultDateFormat: Schema.optionalKey(Schema.String),
                  DefaultDueDateInDays: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  DoNotTrack: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  EnableClientPortal: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  EnablePredictiveInvoicing: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  EnableRecurringInvoicing: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  HasInvoiceLogo: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  Iban: Schema.optionalKey(Schema.String),
                  Id: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  InvoiceTemplate: Schema.optionalKey(
                    Schema.Literals(['Default', 'Template1', 'Template2']),
                  ),
                  InvoiceTemplateColorHex: Schema.optionalKey(Schema.String),
                  PhoneNumber: Schema.optionalKey(Schema.String),
                  Profession: Schema.optionalKey(
                    Schema.Literals([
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
                    ]),
                  ),
                  ReceiveSmsNotifications: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  ReferralProgram: Schema.optionalKey(Schema.Literals(['Enabled', 'Disabled'])),
                  StoreCheckoutFields: Schema.optionalKey(
                    Schema.Literals(['ShowMinimumRequiredFields', 'ShowAllFields']),
                  ),
                  StoreColorHex: Schema.optionalKey(Schema.String),
                  StoreCurrency: Schema.optionalKey(
                    Schema.Struct({
                      Code: Schema.optionalKey(Schema.String),
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      Symbol: Schema.optionalKey(Schema.String),
                      Value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  StoreCurrencyId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  StoreCustomJavaScript: Schema.optionalKey(Schema.String),
                  StoreDescription: Schema.optionalKey(Schema.String),
                  StoreEmail: Schema.optionalKey(Schema.String),
                  StoreLanguage: Schema.optionalKey(
                    Schema.Struct({
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      UiCulture: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  StoreLanguageId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  StoreName: Schema.optionalKey(Schema.String),
                  StorePurchaseEmailMessage: Schema.optionalKey(Schema.String),
                  StorePurchaseThankYouMessage: Schema.optionalKey(Schema.String),
                  StoreTextColorHex: Schema.optionalKey(Schema.String),
                  StoreUrl: Schema.optionalKey(Schema.String),
                  SubscribeToProductEmails: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  Swift: Schema.optionalKey(Schema.String),
                  Terms: Schema.optionalKey(Schema.String),
                  UserId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  UserSignature: Schema.optionalKey(Schema.String),
                  VatNumber: Schema.optionalKey(Schema.String),
                  YearsOfExperience: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                }),
              ),
              Status: Schema.optionalKey(Schema.Literals(['Normal', 'Fraudlent', 'Locked'])),
              SubscriptionPlan: Schema.optionalKey(
                Schema.Struct({
                  CancellatedOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  CouponCode: Schema.optionalKey(Schema.String),
                  CurrencyCode: Schema.optionalKey(Schema.String),
                  ExternalIdentifier: Schema.optionalKey(Schema.String),
                  Features: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Literals([
                            'Api',
                            'Teams',
                            'Clients',
                            'Shop',
                            'PaymentLinks',
                            'Cname',
                          ]),
                        ),
                      ),
                    ),
                  ),
                  HasDuePayment: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  HasDuePaymentSince: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  Id: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Identifier: Schema.optionalKey(Schema.String),
                  IsActive: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  IsLifetime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  LastPaymentOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  MaxClients: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Name: Schema.optionalKey(Schema.String),
                  OnHold: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  OrderIdentifier: Schema.optionalKey(Schema.String),
                  Price: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    ),
                  ),
                  Recurrence: Schema.optionalKey(Schema.Literals(['Monthly', 'Yearly'])),
                  SaleId: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                  Status: Schema.optionalKey(
                    Schema.Literals([
                      'ActiveTrial',
                      'ExpiredTrial',
                      'Active',
                      'Canceled',
                      'Fraudlent',
                    ]),
                  ),
                  SystemCancelationReason: Schema.optionalKey(
                    Schema.Literals(['FailToCaptureFee', 'Fraud']),
                  ),
                  TrialEndsOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  TrialNumberOfDays: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  TrialStartsOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  UserId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Version: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
              ),
              Username: Schema.optionalKey(Schema.String),
              VerifiedOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              YearsOfExperience: Schema.optionalKey(
                Schema.Literals(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
              ),
            }),
          ),
          UserId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a payment link',
      tags: ['PaymentLink'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentLinkSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AccessToken: Schema.optionalKey(Schema.String),
          Client: Schema.optionalKey(
            Schema.Struct({
              Address: Schema.optionalKey(Schema.String),
              ClientCountryId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ClientCurrencyId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              CompanyRegistrationNumber: Schema.optionalKey(Schema.String),
              DefaultDueDateInDays: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Email: Schema.optionalKey(Schema.String),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Name: Schema.optionalKey(Schema.String),
              PhoneNumber: Schema.optionalKey(Schema.String),
              UiLanguageId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              UserId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Vat: Schema.optionalKey(Schema.String),
            }),
          ),
          ClientId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          Currency: Schema.optionalKey(
            Schema.Struct({
              Code: Schema.optionalKey(Schema.String),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Name: Schema.optionalKey(Schema.String),
              Symbol: Schema.optionalKey(Schema.String),
              Value: Schema.optionalKey(Schema.String),
            }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          DiscountAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          Invoice: Schema.optionalKey(
            Schema.Struct({
              AccessToken: Schema.optionalKey(Schema.String),
              Activities: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        EstimationId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        EstimationNumber: Schema.optionalKey(Schema.String),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceNumber: Schema.optionalKey(Schema.String),
                        Link: Schema.optionalKey(Schema.String),
                        Message: Schema.optionalKey(Schema.String),
                        OrderId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        OrderNumber: Schema.optionalKey(Schema.String),
                        Type: Schema.optionalKey(
                          Schema.Literals([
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
                          ]),
                        ),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              Attachments: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Link: Schema.optionalKey(Schema.String),
                        ObfuscatedFileName: Schema.optionalKey(Schema.String),
                        OriginalFileName: Schema.optionalKey(Schema.String),
                        Size: Schema.optionalKey(
                          Schema.BigIntFromString.check(
                            Schema.isBetweenBigInt({
                              minimum: -9223372036854775808n,
                              maximum: 9223372036854775807n,
                            }),
                          ),
                        ),
                        Type: Schema.optionalKey(Schema.Literals(['External', 'Uploaded'])),
                      }),
                    ),
                  ),
                ),
              ),
              ClientId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ClonedFromId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              CurrencyId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              DiscountAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              Duedate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              EnablePartialPayments: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              EstimationId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              InvoiceCategoryId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              IsDigitallySigned: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              IssuedOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Items: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Cost: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        Description: Schema.optionalKey(Schema.String),
                        DiscountAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        DiscountPercentage: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Quantity: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        SubTotalAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        TaxAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        TaxId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        TaxPercentage: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        TotalAmount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        WorkTypeId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              Notes: Schema.optionalKey(Schema.String),
              Number: Schema.optionalKey(Schema.String),
              OrderId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              PaymentGateways: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Name: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                ),
              ),
              PaymentLinkId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              Payments: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        Amount: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Invoice: Schema.optionalKey(InvoiceSchema),
                        InvoiceId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        IsAutomatic: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Boolean,
                              SchemaTransformation.transform({
                                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                encode: (output) => (output ? 'true' : 'false'),
                              }),
                            ),
                          ),
                        ),
                        Note: Schema.optionalKey(Schema.String),
                        PaidOn: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        ReferenceId: Schema.optionalKey(Schema.String),
                        Type: Schema.optionalKey(
                          Schema.Literals([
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
                          ]),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              PoNumber: Schema.optionalKey(Schema.String),
              RecurringProfileId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ShouldSendReminders: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              Status: Schema.optionalKey(
                Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
              ),
              SubTotalAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              TaxAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              Terms: Schema.optionalKey(Schema.String),
              TotalAmount: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ),
              UserId: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
            }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    DiscountAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    PaymentLinkId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    Quantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    SubTotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    Tax: Schema.optionalKey(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Name: Schema.optionalKey(Schema.String),
                        Percentage: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          ).pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          ),
                        ),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                    TaxAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    TotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                    WorkType: Schema.optionalKey(
                      Schema.Struct({
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Title: Schema.optionalKey(Schema.String),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32()),
                    ),
                  }),
                ),
              ),
            ),
          ),
          Number: Schema.optionalKey(Schema.String),
          SubTotalAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          TaxAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          TotalAmount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          User: Schema.optionalKey(
            Schema.Struct({
              ActionNotificationsLastReadOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Email: Schema.optionalKey(Schema.String),
              ExternalConnections: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        AccessToken: Schema.optionalKey(Schema.String),
                        AccessTokenSecret: Schema.optionalKey(Schema.String),
                        Data: Schema.optionalKey(Schema.String),
                        ExpiresOn: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        ExternalUserId: Schema.optionalKey(Schema.String),
                        ExternalUsername: Schema.optionalKey(Schema.String),
                        Id: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                        Provider: Schema.optionalKey(Schema.String),
                        UserId: Schema.optionalKey(
                          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .check(Schema.isInt32()),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              HasBeenOnboarded: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              Id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              IsLocked: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              IsVerified: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              KnowledgeNotificationsLastReadOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              LastSeenOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              Name: Schema.optionalKey(Schema.String),
              Password: Schema.optionalKey(Schema.String),
              PasswordSalt: Schema.optionalKey(Schema.String),
              ReferralPath: Schema.optionalKey(Schema.String),
              ReferredUsers: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32()),
              ),
              ReferrerKey: Schema.optionalKey(Schema.String),
              Settings: Schema.optionalKey(
                Schema.Struct({
                  AccountantEmail: Schema.optionalKey(Schema.String),
                  Address: Schema.optionalKey(Schema.String),
                  ApiKey: Schema.optionalKey(Schema.String),
                  ApiSecret: Schema.optionalKey(Schema.String),
                  BackgroundImage: Schema.optionalKey(Schema.String),
                  Bank: Schema.optionalKey(Schema.String),
                  BankAccount: Schema.optionalKey(Schema.String),
                  Cname: Schema.optionalKey(Schema.String),
                  CompanyRegistrationNumber: Schema.optionalKey(Schema.String),
                  Country: Schema.optionalKey(
                    Schema.Struct({
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      Value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  CountryId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Currency: Schema.optionalKey(
                    Schema.Struct({
                      Code: Schema.optionalKey(Schema.String),
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      Symbol: Schema.optionalKey(Schema.String),
                      Value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  CurrencyId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  CurrencySymbol: Schema.optionalKey(Schema.String),
                  DefaultDateFormat: Schema.optionalKey(Schema.String),
                  DefaultDueDateInDays: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  DoNotTrack: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  EnableClientPortal: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  EnablePredictiveInvoicing: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  EnableRecurringInvoicing: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  HasInvoiceLogo: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  Iban: Schema.optionalKey(Schema.String),
                  Id: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  InvoiceTemplate: Schema.optionalKey(
                    Schema.Literals(['Default', 'Template1', 'Template2']),
                  ),
                  InvoiceTemplateColorHex: Schema.optionalKey(Schema.String),
                  PhoneNumber: Schema.optionalKey(Schema.String),
                  Profession: Schema.optionalKey(
                    Schema.Literals([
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
                    ]),
                  ),
                  ReceiveSmsNotifications: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  ReferralProgram: Schema.optionalKey(Schema.Literals(['Enabled', 'Disabled'])),
                  StoreCheckoutFields: Schema.optionalKey(
                    Schema.Literals(['ShowMinimumRequiredFields', 'ShowAllFields']),
                  ),
                  StoreColorHex: Schema.optionalKey(Schema.String),
                  StoreCurrency: Schema.optionalKey(
                    Schema.Struct({
                      Code: Schema.optionalKey(Schema.String),
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      Symbol: Schema.optionalKey(Schema.String),
                      Value: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  StoreCurrencyId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  StoreCustomJavaScript: Schema.optionalKey(Schema.String),
                  StoreDescription: Schema.optionalKey(Schema.String),
                  StoreEmail: Schema.optionalKey(Schema.String),
                  StoreLanguage: Schema.optionalKey(
                    Schema.Struct({
                      Id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt32()),
                      ),
                      Name: Schema.optionalKey(Schema.String),
                      UiCulture: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  StoreLanguageId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  StoreName: Schema.optionalKey(Schema.String),
                  StorePurchaseEmailMessage: Schema.optionalKey(Schema.String),
                  StorePurchaseThankYouMessage: Schema.optionalKey(Schema.String),
                  StoreTextColorHex: Schema.optionalKey(Schema.String),
                  StoreUrl: Schema.optionalKey(Schema.String),
                  SubscribeToProductEmails: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  Swift: Schema.optionalKey(Schema.String),
                  Terms: Schema.optionalKey(Schema.String),
                  UserId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  UserSignature: Schema.optionalKey(Schema.String),
                  VatNumber: Schema.optionalKey(Schema.String),
                  YearsOfExperience: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                }),
              ),
              Status: Schema.optionalKey(Schema.Literals(['Normal', 'Fraudlent', 'Locked'])),
              SubscriptionPlan: Schema.optionalKey(
                Schema.Struct({
                  CancellatedOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  CouponCode: Schema.optionalKey(Schema.String),
                  CurrencyCode: Schema.optionalKey(Schema.String),
                  ExternalIdentifier: Schema.optionalKey(Schema.String),
                  Features: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Literals([
                            'Api',
                            'Teams',
                            'Clients',
                            'Shop',
                            'PaymentLinks',
                            'Cname',
                          ]),
                        ),
                      ),
                    ),
                  ),
                  HasDuePayment: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  HasDuePaymentSince: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  Id: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Identifier: Schema.optionalKey(Schema.String),
                  IsActive: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  IsLifetime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  LastPaymentOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  MaxClients: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Name: Schema.optionalKey(Schema.String),
                  OnHold: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  OrderIdentifier: Schema.optionalKey(Schema.String),
                  Price: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    ),
                  ),
                  Recurrence: Schema.optionalKey(Schema.Literals(['Monthly', 'Yearly'])),
                  SaleId: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                  Status: Schema.optionalKey(
                    Schema.Literals([
                      'ActiveTrial',
                      'ExpiredTrial',
                      'Active',
                      'Canceled',
                      'Fraudlent',
                    ]),
                  ),
                  SystemCancelationReason: Schema.optionalKey(
                    Schema.Literals(['FailToCaptureFee', 'Fraud']),
                  ),
                  TrialEndsOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  TrialNumberOfDays: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  TrialStartsOn: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  UserId: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                  Version: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32()),
                  ),
                }),
              ),
              Type: Schema.optionalKey(
                Schema.Literals(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
              ),
              Username: Schema.optionalKey(Schema.String),
              VerifiedOn: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              YearsOfExperience: Schema.optionalKey(
                Schema.Literals(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
              ),
            }),
          ),
          UserId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentLinkUriApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: "Return the unique url to the client's payment link",
      tags: ['PaymentLink'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ListResultProductDetailsApiModelSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.page': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'queryOptions.pageSize': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing product',
      tags: ['Product'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of product to be deleted' }),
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
              schema: resolver(Schema.toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ProductFullDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return product details',
      tags: ['Product'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a product',
      tags: ['Product'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductCreateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AfterPaymentDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'After payment description' }),
          ),
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product attachment id' }),
                    ),
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product attachments' }),
          ),
          ButtonCallToAction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
            }),
          ),
          Coupons: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Coupon to apply in order to get the discount',
                      }),
                    ),
                    DiscountAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount amount' }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product coupon id' }),
                    ),
                    ValidUntil: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Coupon expiration date' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product coupons' }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Foreign key Currency' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product description' }),
          ),
          Discounts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    DiscountAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount amount' }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product discount id' }),
                    ),
                    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
                    ValidFrom: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Discount start date' }),
                    ),
                    ValidTo: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Discount expiration date' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product discounts' }),
          ),
          IsFeatured: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Indicate that the product is set as featured' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Work item cost' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'General description' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product item id' }),
                    ),
                    MinimumQuantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description: 'Minimum required quantity in order to buy a work item',
                        }),
                    ),
                    ReferenceId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product SKU' }),
                    ),
                    SubTotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Subtotal amount of product' }),
                    ),
                    TaxAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Tax amount' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key Tax id' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Tax percentage' }),
                    ),
                    TotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Total amount of product' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key work type id' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product items' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
          PaymentGateways: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ProductGatewayApiModelSchema)),
            ).annotate({ description: 'List of enabled payment gateways for this product' }),
          ),
          ShippingAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Cost for shipping the product' }),
          ),
          ShippingDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client instructions for shipping' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Active', 'NotAvailable', 'Inactive']).annotate({
              description: 'Product availability status',
            }),
          ),
          WhatHappensNextDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'What happens next description' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProductUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AfterPaymentDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'After payment description' }),
          ),
          Attachments: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product attachment id' }),
                    ),
                    Link: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Link to the file' }),
                    ),
                    ObfuscatedFileName: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Hashed file name to avoid url wildguessing',
                      }),
                    ),
                    OriginalFileName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the file' }),
                    ),
                    Size: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ).annotate({ description: 'File size number in bytes' }),
                    ),
                    Type: Schema.optionalKey(
                      Schema.Literals(['External', 'Uploaded']).annotate({
                        description: 'Type of the link (Attached or external)',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product attachments' }),
          ),
          ButtonCallToAction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
            }),
          ),
          Coupons: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Code: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Coupon to apply in order to get the discount',
                      }),
                    ),
                    DiscountAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount amount' }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product coupon id' }),
                    ),
                    ValidUntil: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Coupon expiration date' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product coupons' }),
          ),
          CurrencyId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Foreign key Currency' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product description' }),
          ),
          Discounts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    DiscountAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount amount' }),
                    ),
                    DiscountPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Discount percentage' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product discount id' }),
                    ),
                    Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
                    ValidFrom: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Discount start date' }),
                    ),
                    ValidTo: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Discount expiration date' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product discounts' }),
          ),
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Product id' }),
          ),
          IsFeatured: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ description: 'Indicate that the product is set as featured' }),
          ),
          Items: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    Cost: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Work item cost' }),
                    ),
                    Description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'General description' }),
                    ),
                    Id: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Product item id' }),
                    ),
                    MinimumQuantity: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({
                          description: 'Minimum required quantity in order to buy a work item',
                        }),
                    ),
                    ReferenceId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Product SKU' }),
                    ),
                    SubTotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Subtotal amount of product' }),
                    ),
                    TaxAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Tax amount' }),
                    ),
                    TaxId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key Tax id' }),
                    ),
                    TaxPercentage: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Tax percentage' }),
                    ),
                    TotalAmount: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Total amount of product' }),
                    ),
                    WorkTypeId: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32())
                        .annotate({ description: 'Foreign key work type id' }),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'List of product items' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
          PaymentGateways: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(ProductGatewayApiModelSchema)),
            ).annotate({ description: 'List of enabled payment gateways for this product' }),
          ),
          ShippingAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Cost for shipping the product' }),
          ),
          ShippingDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'Client instructions for shipping' }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['Active', 'NotAvailable', 'Inactive']).annotate({
              description: 'Product availability status',
            }),
          ),
          WhatHappensNextDescription: Schema.optionalKey(
            Schema.String.annotate({ description: 'What happens next description' }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaxDetailsApiModelSchema))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaxDetailsApiModelSchema))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaxDetailsApiModelSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaxDetailsApiModelSchema))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TaxDetailsApiModelSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing tax',
      tags: ['Tax'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaxDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of tax to be deleted' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a tax',
      tags: ['Tax'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaxCreateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the task' })),
          Percentage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Task percentage. Ex: 18%' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TaxUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Entity id' }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the task' })),
          Percentage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Task percentage. Ex: 18%' }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Delete an existing work type',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkTypeDeleteApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Id of work type to be deleted' }),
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
              schema: resolver(Schema.toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(WorkTypeDetailsApiModelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Return work type details',
      tags: ['WorkType'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workTypeId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a work type',
      tags: ['WorkType'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkTypeCreateApiModelSchema)),
    validator('form', Schema.toStandardSchemaV1(WorkTypeCreateApiModelSchema)),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'text/html': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(WorkTypeDetailsApiModelSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'queryOptions.query': Schema.optionalKey(Schema.String),
          'queryOptions.orderBy': Schema.optionalKey(Schema.String),
          'queryOptions.order': Schema.optionalKey(Schema.Literals(['None', 'Asc', 'Desc'])),
          'queryOptions.page': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          'queryOptions.pageSize': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-key': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication key]')),
          ),
          'x-auth-secret': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('[authentication secret]')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WorkTypeUpdateApiModelSchema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ description: 'Entity id' }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Indicates the title of of the work type (Logo design, development...)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
