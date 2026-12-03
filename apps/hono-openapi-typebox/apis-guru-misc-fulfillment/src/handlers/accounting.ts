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

export const accountingHandler = new Hono().get(
  '/accounting',
  describeRoute({
    description: 'Retrieves accounting activity during the queried timespan.',
    operationId: 'get-accounting',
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
                        fees: Type.Optional(
                          Type.Object({
                            box: Type.Optional(Type.Number({ description: '' })),
                            envelope: Type.Optional(Type.Number({ description: '' })),
                            fulfillment: Type.Optional(Type.Number({ description: '' })),
                            insert: Type.Optional(Type.Number({ description: '' })),
                            kitting: Type.Optional(Type.Number({ description: '' })),
                            picking: Type.Optional(Type.Number({ description: '' })),
                            postage: Type.Optional(Type.Number({ description: '' })),
                            print: Type.Optional(Type.Number({ description: '' })),
                            total: Type.Optional(Type.Number({ description: '' })),
                          }),
                        ),
                        itemCount: Type.Optional(
                          Type.Integer({ description: 'Total number of items accounted for' }),
                        ),
                        items: Type.Optional(
                          Type.Array(
                            Type.Object({
                              id: Type.Optional(Type.Integer({ minimum: 1 })),
                              name: Type.Optional(Type.String()),
                              quantity: Type.Optional(Type.Integer({ minimum: 1 })),
                              wmsItemId: Type.Optional(Type.String()),
                            }),
                          ),
                        ),
                        merchant: Type.Optional(
                          Type.Object({
                            id: Type.Optional(Type.Integer({ description: '' })),
                            name: Type.Optional(
                              Type.String({ description: 'Name of the merchant' }),
                            ),
                          }),
                        ),
                        order: Type.Optional(
                          Type.Object({
                            id: Type.Optional(Type.Integer({ description: 'FDC order id' })),
                            invoiceDate: Type.Optional(
                              Type.String({
                                format: 'date',
                                description:
                                  'Date of the order when it was recorded by accounting.',
                              }),
                            ),
                            merchantOrderId: Type.Optional(
                              Type.Integer({ description: 'Merchant order id' }),
                            ),
                            recordedDate: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: 'Date of the order when it was initially received.',
                              }),
                            ),
                          }),
                        ),
                        warehouse: Type.Optional(
                          Type.Object({
                            id: Type.Optional(Type.Integer({ description: '' })),
                            shortName: Type.Optional(
                              Type.String({ description: 'Name of the merchant' }),
                            ),
                          }),
                        ),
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
        description: 'Accounting',
      },
    },
    security: [{ fdcAuth: ['oms'] }],
    summary: 'List Order Accounting',
    tags: ['Accounting'],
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
        warehouseIds: Type.Optional(
          Type.Array(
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
        orderIds: Type.Optional(
          Type.Array(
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
        hydrate: Type.Array(Type.Literal('items')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
