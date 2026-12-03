import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const catalogHandler = new Hono().get(
  '/catalog/pvt/skusellers/:skuId',
  describeRoute({
    deprecated: false,
    description:
      'Retrieves SKU Bindings details by SKU ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 48,\r\n        "SellerId": "cosmetics1",\r\n        "StockKeepingUnitId": 1,\r\n        "SellerSkuId": "42",\r\n        "IsActive": true,\r\n        "LastUpdateDate": "2020-10-21T19:13:00.657",\r\n        "SalesPolicy": 0\r\n    }\r\n]\r\n```',
    operationId: 'GetbySkuId',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object(
                    {
                      Id: Type.Optional(Type.Integer({ description: 'SKU Binding ID.' })),
                      IsActive: Type.Optional(
                        Type.Boolean({ description: 'Defines if the SKU binding is active.' }),
                      ),
                      LastUpdateDate: Type.Optional(
                        Type.String({
                          description:
                            'Date when the SKU binding was updated for the last time, in UTC format.',
                        }),
                      ),
                      SalesPolicy: Type.Optional(Type.Integer({ description: 'Sales policy ID.' })),
                      SellerId: Type.Optional(
                        Type.String({
                          description:
                            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                        }),
                      ),
                      SellerSkuId: Type.Optional(Type.String({ description: 'SKU seller ID.' })),
                      StockKeepingUnitId: Type.Optional(
                        Type.Integer({ description: 'SKU ID in the VTEX marketplace.' }),
                      ),
                    },
                    {
                      description: 'Object with information about an SKU Binding.',
                      examples: [
                        [
                          {
                            Id: 48,
                            IsActive: true,
                            LastUpdateDate: '2020-10-21T19:13:00.657',
                            SalesPolicy: 0,
                            SellerId: 'cosmetics1',
                            SellerSkuId: '42',
                            StockKeepingUnitId: 1,
                          },
                        ],
                      ],
                    },
                  ),
                  {
                    description:
                      'Array containing objects with information about each SKU Binding.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get SKU Bindings by SKU ID',
    tags: ['SKU Bindings'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ skuId: Type.String({ examples: ['1'] }) }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
