import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const codeRouter = t.router({
  getCodeCode: t.procedure
    .input(type({ code: 'string' }))
    .output(
      type({
        'barcodeUrl?': type('string.url').describe('The URL to the scannable barcode image.'),
        'codeType?': type("'UPC' | 'EAN' | 'ISBN'").describe(
          'The type of product code (UPC/EAN/ISBN).',
        ),
        'product?': type({
          'brand?': type('string').describe('The brand of the product (if available).'),
          'category?': type('string').describe('The category of the product (if available).'),
          'description?': type('string').describe('A description of the product (if available).'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
