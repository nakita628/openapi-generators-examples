import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CodeSchema = type('string').describe(
  'The standardized product code in UPC/EAN format.',
)

export type Code = typeof CodeSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('The provided code.'),
  'codeType?': type('unknown').describe('The type of code provided.'),
  error: type('string').describe('A human readable error message.'),
})

export type Error = typeof ErrorSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getCodeCodeHandler = defineHandler({
  param: { '~standard': type({ code: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})
