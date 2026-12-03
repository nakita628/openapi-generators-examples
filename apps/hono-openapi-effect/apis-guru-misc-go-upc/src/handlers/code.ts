import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const codeHandler = new Hono().get(
  '/code/:code',
  describeRoute({
    operationId: 'getProductInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  barcodeUrl: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        description: 'The URL to the scannable barcode image.',
                        jsonSchemaExamples: ['https://go-upc.com/barcode/829576019311'],
                      },
                    ),
                  ),
                  codeType: Schema.optionalKey(
                    Schema.Literals(['UPC', 'EAN', 'ISBN']).annotate({
                      description: 'The type of product code (UPC/EAN/ISBN).',
                      jsonSchemaExamples: ['UPC'],
                    }),
                  ),
                  product: Schema.optionalKey(
                    Schema.Struct({
                      brand: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The brand of the product (if available).',
                          jsonSchemaExamples: ['Goodfellow and Co'],
                        }),
                      ),
                      category: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The category of the product (if available).',
                          jsonSchemaExamples: ['Hair Care'],
                        }),
                      ),
                      description: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'A description of the product (if available).',
                          jsonSchemaExamples: [
                            'Gives you an easy way to achieve the hairstyle you love. Made with jojoba esters, vegetable-derived lanolin, glycerin and carnauba wax.',
                          ],
                        }),
                      ),
                      ean: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The EAN code of the product.',
                          jsonSchemaExamples: [829576019311],
                        }),
                      ),
                      imageUrl: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description: 'The URL for the product image.',
                          jsonSchemaExamples: [
                            'http://go-upc.s3.amazonaws.com/images/54066938.jpeg',
                          ],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The name of the product.',
                          jsonSchemaExamples: ['Blue Sage Tonka Texturizing Fiber'],
                        }),
                      ),
                      region: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The region of the product.',
                          jsonSchemaExamples: ['USA or Canada'],
                        }),
                      ),
                      specs: Schema.optionalKey(
                        Schema.Array(Schema.Array(Schema.String)).annotate({
                          description: 'A list of additional item specifications (if available).',
                          jsonSchemaExamples: [
                            [
                              ['Item Form', 'Clay'],
                              ['Liquid Volume', '4 Fluid Ounces'],
                              ['Scent', 'Lime'],
                            ],
                          ],
                        }),
                      ),
                      upc: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The UPC code of the product.',
                          jsonSchemaExamples: [829576019311],
                        }),
                      ),
                    }).annotate({ description: 'all matching product details.' }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'The product corresponding to the provided `code`',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'No product information was found for the given `code`.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).',
    tags: ['Product'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
