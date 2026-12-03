import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { Sku2Schema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      BrandId: Schema.Number.check(Schema.isInt32())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(2004291)))
                        .annotate({
                          description:
                            "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
                        }),
                      CategoryId: Schema.Number.check(Schema.isInt32())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1563)))
                        .annotate({
                          description:
                            "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
                        }),
                      LastModified: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('2021-05-06T21:37:24.262529')),
                      ).annotate({ description: 'Last date the offer was modified.' }),
                      ProductId: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('941947')),
                      ).annotate({
                        description:
                          "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
                      }),
                      ProductName: Schema.String.pipe(
                        Schema.withDecodingDefault(Effect.succeed('Name of the Product - 123')),
                      ).annotate({ description: "Name of the offer's product." }),
                      Skus: Schema.Array(Sku2Schema).annotate({
                        description: 'Array of SKUs in the offer.',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['availability,desc'] }),
          ),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(21))),
          fq: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['skuId:172'] })),
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('123456'))),
          skuId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1234'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('apiexamples')),
          ),
          environment: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('vtexcommercestable')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
