import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  barcodeUrl: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The URL to the scannable barcode image.'),
                    v.metadata({ examples: ['https://go-upc.com/barcode/829576019311'] }),
                  ),
                  codeType: v.pipe(
                    v.picklist(['UPC', 'EAN', 'ISBN']),
                    v.description('The type of product code (UPC/EAN/ISBN).'),
                    v.metadata({ examples: ['UPC'] }),
                  ),
                  product: v.pipe(
                    v.partial(
                      v.object({
                        brand: v.pipe(
                          v.string(),
                          v.description('The brand of the product (if available).'),
                          v.metadata({ examples: ['Goodfellow and Co'] }),
                        ),
                        category: v.pipe(
                          v.string(),
                          v.description('The category of the product (if available).'),
                          v.metadata({ examples: ['Hair Care'] }),
                        ),
                        description: v.pipe(
                          v.string(),
                          v.description('A description of the product (if available).'),
                          v.metadata({
                            examples: [
                              'Gives you an easy way to achieve the hairstyle you love. Made with jojoba esters, vegetable-derived lanolin, glycerin and carnauba wax.',
                            ],
                          }),
                        ),
                        ean: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The EAN code of the product.'),
                          v.metadata({ examples: [829576019311] }),
                        ),
                        imageUrl: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description('The URL for the product image.'),
                          v.metadata({
                            examples: ['http://go-upc.s3.amazonaws.com/images/54066938.jpeg'],
                          }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('The name of the product.'),
                          v.metadata({ examples: ['Blue Sage Tonka Texturizing Fiber'] }),
                        ),
                        region: v.pipe(
                          v.string(),
                          v.description('The region of the product.'),
                          v.metadata({ examples: ['USA or Canada'] }),
                        ),
                        specs: v.pipe(
                          v.array(v.array(v.string())),
                          v.description('A list of additional item specifications (if available).'),
                          v.metadata({
                            examples: [
                              [
                                ['Item Form', 'Clay'],
                                ['Liquid Volume', '4 Fluid Ounces'],
                                ['Scent', 'Lime'],
                              ],
                            ],
                          }),
                        ),
                        upc: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The UPC code of the product.'),
                          v.metadata({ examples: [829576019311] }),
                        ),
                      }),
                    ),
                    v.description('all matching product details.'),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'The product corresponding to the provided `code`',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'No product information was found for the given `code`.',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).',
    tags: ['Product'],
  }),
  validator('param', v.object({ code: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
