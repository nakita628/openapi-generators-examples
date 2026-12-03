import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.array(
                  v.object({
                    BrandId: v.pipe(
                      v.optional(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        2004291,
                      ),
                      v.description(
                        "Offer's brand ID that the product belongs to, configured in the Catalog. It should be the marketplace's brand chosen for the offer to be matched with.",
                      ),
                    ),
                    CategoryId: v.pipe(
                      v.optional(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        1563,
                      ),
                      v.description(
                        "Offer's Category ID that the product belongs to, configured in the Catalog. It should be the marketplace's category chosen for the offer to be matched with.",
                      ),
                    ),
                    LastModified: v.pipe(
                      v.optional(v.string(), '2021-05-06T21:37:24.262529'),
                      v.description('Last date the offer was modified.'),
                    ),
                    ProductId: v.pipe(
                      v.optional(v.string(), '941947'),
                      v.description(
                        "A string that identifies the seller's product. This is the ID that the marketplace will use for all references to this product.",
                      ),
                    ),
                    ProductName: v.pipe(
                      v.optional(v.string(), 'Name of the Product - 123'),
                      v.description("Name of the offer's product."),
                    ),
                    Skus: v.pipe(v.array(Sku2Schema), v.description('Array of SKUs in the offer.')),
                  }),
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
      v.object({
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['availability,desc'] }))),
        rows: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        start: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '21',
          ),
          v.metadata({ default: 21 }),
        ),
        fq: v.optional(v.pipe(v.string(), v.metadata({ examples: ['skuId:172'] }))),
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ productId: v.optional(v.string(), '123456') })),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        productId: v.optional(v.string(), '123456'),
        skuId: v.optional(v.string(), '1234'),
      }),
    ),
    validator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
