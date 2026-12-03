import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema } from '../components'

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

export const codeHandler = new Hono().get(
  '/code/:code',
  describeRoute({
    operationId: 'getProductInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  barcodeUrl: Type.Optional(
                    Type.String({
                      format: 'uri',
                      description: 'The URL to the scannable barcode image.',
                      examples: ['https://go-upc.com/barcode/829576019311'],
                    }),
                  ),
                  codeType: Type.Optional(
                    Type.Union([Type.Literal('UPC'), Type.Literal('EAN'), Type.Literal('ISBN')], {
                      description: 'The type of product code (UPC/EAN/ISBN).',
                      examples: ['UPC'],
                    }),
                  ),
                  product: Type.Optional(
                    Type.Object(
                      {
                        brand: Type.Optional(
                          Type.String({
                            description: 'The brand of the product (if available).',
                            examples: ['Goodfellow and Co'],
                          }),
                        ),
                        category: Type.Optional(
                          Type.String({
                            description: 'The category of the product (if available).',
                            examples: ['Hair Care'],
                          }),
                        ),
                        description: Type.Optional(
                          Type.String({
                            description: 'A description of the product (if available).',
                            examples: [
                              'Gives you an easy way to achieve the hairstyle you love. Made with jojoba esters, vegetable-derived lanolin, glycerin and carnauba wax.',
                            ],
                          }),
                        ),
                        ean: Type.Optional(
                          Type.Integer({
                            description: 'The EAN code of the product.',
                            examples: [829576019311],
                          }),
                        ),
                        imageUrl: Type.Optional(
                          Type.String({
                            format: 'uri',
                            description: 'The URL for the product image.',
                            examples: ['http://go-upc.s3.amazonaws.com/images/54066938.jpeg'],
                          }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'The name of the product.',
                            examples: ['Blue Sage Tonka Texturizing Fiber'],
                          }),
                        ),
                        region: Type.Optional(
                          Type.String({
                            description: 'The region of the product.',
                            examples: ['USA or Canada'],
                          }),
                        ),
                        specs: Type.Optional(
                          Type.Array(Type.Array(Type.String()), {
                            description: 'A list of additional item specifications (if available).',
                            examples: [
                              [
                                ['Item Form', 'Clay'],
                                ['Liquid Volume', '4 Fluid Ounces'],
                                ['Scent', 'Lime'],
                              ],
                            ],
                          }),
                        ),
                        upc: Type.Optional(
                          Type.Integer({
                            description: 'The UPC code of the product.',
                            examples: [829576019311],
                          }),
                        ),
                      },
                      { description: 'all matching product details.' },
                    ),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'The product corresponding to the provided `code`',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'No product information was found for the given `code`.',
      },
      '500': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Unexpected error',
      },
    },
    summary: 'Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).',
    tags: ['Product'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ code: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
