import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'barcodeUrl?': type('string.url').describe(
                  'The URL to the scannable barcode image.',
                ),
                'codeType?': type("'UPC' | 'EAN' | 'ISBN'").describe(
                  'The type of product code (UPC/EAN/ISBN).',
                ),
                'product?': type({
                  'brand?': type('string').describe('The brand of the product (if available).'),
                  'category?': type('string').describe(
                    'The category of the product (if available).',
                  ),
                  'description?': type('string').describe(
                    'A description of the product (if available).',
                  ),
                  'ean?': type('number.integer').describe('The EAN code of the product.'),
                  'imageUrl?': type('string.url').describe('The URL for the product image.'),
                  'name?': type('string').describe('The name of the product.'),
                  'region?': type('string').describe('The region of the product.'),
                  'specs?': type('string[][]').describe(
                    'A list of additional item specifications (if available).',
                  ),
                  'upc?': type('number.integer').describe('The UPC code of the product.'),
                }).describe('all matching product details.'),
              }),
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
  validator('param', type({ code: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
