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

export const inventoryHandler = new Hono().get(
  '/inventory',
  describeRoute({
    description:
      'Retrieve inventory for one or more items. This API requires elevated permissions, please speak to your success manager.',
    operationId: 'get-inventory',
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
                        item: Type.Optional(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.Integer({ description: 'FDC ID for this Item' }),
                              ),
                              skuReference: Type.Optional(
                                Type.String({ description: 'Sku reference name for this item' }),
                              ),
                            },
                            { description: 'Item this inventory data is based on' },
                          ),
                        ),
                        merchant: Type.Optional(
                          Type.Object(
                            {
                              name: Type.Optional(
                                Type.String({ description: 'Merchants name for this item' }),
                              ),
                            },
                            { description: 'Merchant that owns this item' },
                          ),
                        ),
                        quantity: Type.Optional(
                          Type.Object({
                            total: Type.Optional(
                              Type.Object({
                                availableToPromise: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Number of items that are available to be used in an order',
                                  }),
                                ),
                              }),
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
        description: 'Found Inventory',
      },
      '400': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Access Denied',
      },
      '404': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'No Inventory Found',
      },
    },
    security: [{ fdcAuth: ['oms'] }],
    summary: 'List of Item Inventories',
    tags: ['Inventory'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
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
        merchantIds: Type.Optional(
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
        externalSkuNames: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
