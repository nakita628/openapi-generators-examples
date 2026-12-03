import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Sku2Schema } from '../components'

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

export const offerManagerHandler = new Hono()
  .get(
    '/offer-manager/pvt/offers',
    describeRoute({
      deprecated: false,
      description:
        "Offers are seller's products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\n This endpoint retrieves the available offers in a marketplace. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace, and are currently in its catalog. \n\nIt is possible to filter the search through the following parameters: \n\n- rows \n- sort \n\n- start \n\n- fq",
      operationId: 'Getofferslist',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  BrandId: 2004291,
                  CategoryId: 1563,
                  LastModified: '2021-05-06T21:37:24.262529',
                  ProductId: '941947',
                  ProductName: 'Produto Teste 04 - Preto - 40',
                  Skus: [
                    {
                      EanId: null,
                      IsActive: true,
                      MainImage: {
                        ImageId: '53878805',
                        ImageLabel: null,
                        ImagePath:
                          '~/arquivos/ids/53878805-#width#-#height#/image-8b4364782e664d76a6ebc8702008e478.jpg',
                        ImageTag:
                          '<img src="~/arquivos/ids/53878805-#width#-#height#/image-8b4364782e664d76a6ebc8702008e478.jpg" width="#width#" height="#height#" alt="image-8b4364782e664d76a6ebc8702008e478" id="" />',
                        ImageText: 'image-8b4364782e664d76a6ebc8702008e478',
                        IsMain: true,
                        IsZoomSize: true,
                        LastModified: '2021-04-06T03:01:30.747',
                      },
                      Name: 'Cor:Preto',
                      NameComplete: 'Produto Teste 04 - Preto - 40 Cor:Preto',
                      Offers: [
                        {
                          AvailableSalesChannels: null,
                          OffersPerSalesChannel: [
                            {
                              AvailableQuantity: 0,
                              ListPrice: 0,
                              Price: 0,
                              PriceWithoutDiscount: 0,
                              SaleChannel: 1,
                            },
                          ],
                          SellerId: '1',
                          SellerSkuId: '1070268',
                        },
                        {
                          AvailableSalesChannels: null,
                          OffersPerSalesChannel: [
                            {
                              AvailableQuantity: 10000000,
                              ListPrice: 1200,
                              Price: 1200,
                              PriceWithoutDiscount: 1200,
                              SaleChannel: 0,
                            },
                          ],
                          SellerId: 'madesacms',
                          SellerSkuId: '3298',
                        },
                      ],
                      RefId: null,
                      SkuId: '1070268',
                    },
                  ],
                },
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      BrandId: Type.Optional(
                        Type.Integer({
                          description:
                            "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
                          default: 2004291,
                        }),
                      ),
                      CategoryId: Type.Optional(
                        Type.Integer({
                          description:
                            "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
                          default: 1563,
                        }),
                      ),
                      LastModified: Type.Optional(
                        Type.String({
                          description: 'Last date the offer was modified.',
                          default: '2021-05-06T21:37:24.262529',
                        }),
                      ),
                      ProductId: Type.Optional(
                        Type.String({
                          description:
                            "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
                          default: '941947',
                        }),
                      ),
                      ProductName: Type.Optional(
                        Type.String({
                          description: "Name of the offer's product.",
                          default: 'Name of the Product - 123',
                        }),
                      ),
                      Skus: Type.Array(Sku2Schema, { description: 'Array of SKUs in the offer.' }),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Matched Offers List',
      tags: ['Matched Offers'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sort: Type.Optional(Type.String({ examples: ['availability,desc'] })),
          rows: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '21' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          fq: Type.Optional(Type.String({ examples: ['skuId:172'] })),
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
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
  .get(
    '/offer-manager/pvt/product/:productId',
    describeRoute({
      deprecated: false,
      description:
        "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic Product ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
      operationId: 'GetProductoffers',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Get Matched Offer's Data by Product ID",
      tags: ['Matched Offers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ productId: Type.Optional(Type.String({ default: '123456' })) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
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
  .get(
    '/offer-manager/pvt/product/:productId/sku/:skuId',
    describeRoute({
      deprecated: false,
      description:
        "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic SKU ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
      operationId: 'GetSKUoffers',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Get Matched Offer's Data by SKU ID",
      tags: ['Matched Offers'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          productId: Type.Optional(Type.String({ default: '123456' })),
          skuId: Type.Optional(Type.String({ default: '1234' })),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accountName: Type.Optional(Type.String({ default: 'apiexamples' })),
          environment: Type.Optional(Type.String({ default: 'vtexcommercestable' })),
        }),
      ),
    ),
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
