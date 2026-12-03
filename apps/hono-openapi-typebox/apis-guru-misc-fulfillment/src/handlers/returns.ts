import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const returnsHandler = new Hono()
  .get(
    '/returns',
    describeRoute({
      description:
        'Retrieves summary return activity during the queried timespan. Although return knowledge can be learned from `GET /orders/{id}` it can take an unknown amount of time for an order that is refused or undeliverable to return to an FDC facility. Instead we recommend regularly querying this API.',
      operationId: 'get-returns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          comments: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          createdAt: Type.String({ format: 'date-time' }),
                          createdBy:
                            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                          id: Type.Integer(),
                          order: Type.Optional(
                            Type.Union([
                              Type.Object({
                                id: Type.Optional(Type.Integer()),
                                merchantId: Type.Optional(Type.Integer()),
                                merchantOrderId: Type.Optional(Type.String()),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          reason: Type.Object({ id: Type.Integer(), title: Type.String() }),
                          returnedBy: Type.Optional(Type.String()),
                          rmaItems: Type.Optional(
                            Type.Array(
                              Type.Object({
                                comments: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                id: Type.Optional(Type.Integer()),
                                item: Type.Optional(
                                  Type.Object({
                                    id: Type.Optional(Type.Integer()),
                                    sku: Type.Optional(Type.String()),
                                  }),
                                ),
                                nonRestockedReason: Type.Optional(
                                  Type.Union([
                                    Type.Object({
                                      id: Type.Optional(Type.Integer()),
                                      title: Type.Optional(Type.String()),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                quantityExpected: Type.Optional(
                                  Type.Union([Type.Integer(), Type.Null()]),
                                ),
                                quantityRestocked: Type.Optional(Type.Integer()),
                                quantityReturned: Type.Optional(Type.Integer()),
                                quantityShipped: Type.Optional(Type.Integer()),
                              }),
                            ),
                          ),
                          rmaNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          status: Type.Object({ id: Type.Integer(), title: Type.String() }),
                          updatedAt: Type.String({ format: 'date-time' }),
                          updatedBy: Type.Object({ id: Type.Integer() }),
                        }),
                      ),
                    ),
                    meta: Type.Optional(
                      Type.Object({
                        pagination: Type.Optional(
                          Type.Object({
                            count: Type.Optional(
                              Type.Integer({
                                description:
                                  'Count of records returned in response, this will be equal to or less then the limit parameter',
                              }),
                            ),
                            currentPage: Type.Optional(
                              Type.Integer({
                                description:
                                  'Current page of the response, this will match the page parameter',
                              }),
                            ),
                            total: Type.Optional(
                              Type.Integer({
                                description: 'Total number of records available to request',
                              }),
                            ),
                            totalPages: Type.Optional(
                              Type.Integer({
                                description: 'Total number of pages available to request',
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Returns',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'List Returns',
      tags: ['Returns'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fromDate: Type.String(),
          toDate: Type.String(),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '80' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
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
  .put(
    '/returns',
    describeRoute({
      description: 'Inform FDC of an expected return.',
      operationId: 'put-returns',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(
                      Type.Object({
                        quantityExpected: Type.Integer({ minimum: 1, examples: [1] }),
                        sku: Type.String(),
                      }),
                    ),
                    merchantOrderId: Type.Optional(Type.String()),
                    recipient: Type.Object(
                      {
                        address1: Type.String(),
                        address2: Type.Optional(Type.String()),
                        addressLocality: Type.String({ description: 'City' }),
                        addressRegion: Type.String({ description: 'Province / State' }),
                        companyName: Type.Optional(Type.String()),
                        country: Type.String({
                          description: 'Ideally provide the two character ISO code',
                        }),
                        email: Type.Optional(Type.String()),
                        firstName: Type.String(),
                        id: Type.Integer(),
                        iso: Type.Optional(
                          Type.Object({
                            id: Type.Optional(Type.Integer()),
                            iso2: Type.Optional(
                              Type.String({
                                pattern: '[A-Z]{2}',
                                description: 'Two character ISO code',
                              }),
                            ),
                            name: Type.Optional(Type.String({ description: 'Country Name' })),
                          }),
                        ),
                        lastName: Type.String(),
                        phone: Type.Optional(Type.String()),
                        postalCode: Type.String({ description: 'Postal Code / Zip' }),
                        updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
                        updatedBy: Type.Optional(
                          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
                        ),
                      },
                      { description: '' },
                    ),
                    rmaNumber: Type.String(),
                  }),
                ),
              ),
            },
          },
          description: 'RMA Created',
        },
        '202': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1returns/put/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'RMA Updated',
        },
        '404': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema',
              },
            },
          },
          description: 'A Component of Your Request Was Not Found',
        },
        '409': {
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1returns/put/responses/201/content/application~1json/schema',
              },
            },
          },
          description: 'RMA Already Processed',
        },
      },
      security: [{ fdcAuth: ['oms'] }],
      summary: 'Inform us of an RMA',
      tags: ['Returns'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          items: Type.Array(
            Type.Object({
              quantityExpected: Type.Integer({ minimum: 1, examples: [1] }),
              sku: Type.String(),
            }),
          ),
          merchantOrderId: Type.Optional(Type.String()),
          recipient: Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
          rmaNumber: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
