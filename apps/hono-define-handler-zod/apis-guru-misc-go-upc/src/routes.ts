import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CodeSchema = z
  .string()
  .meta({ description: 'The standardized product code in UPC/EAN format.' })

export type Code = z.infer<typeof CodeSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The provided code.', examples: ['329576019311'] })
    .exactOptional(),
  codeType: z
    .any()
    .meta({ description: 'The type of code provided.', examples: [null] })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description: 'A human readable error message.',
      examples: ['The provided code is not in a recognized format.'],
    }),
})

export type Error = z.infer<typeof ErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getCodeCodeHandler = defineHandler({
  param: z.object({ code: z.string() }),
  response: z.object({
    barcodeUrl: z
      .url()
      .meta({
        description: 'The URL to the scannable barcode image.',
        examples: ['https://go-upc.com/barcode/829576019311'],
      })
      .exactOptional(),
    codeType: z
      .enum(['UPC', 'EAN', 'ISBN'])
      .meta({ description: 'The type of product code (UPC/EAN/ISBN).', examples: ['UPC'] })
      .exactOptional(),
    product: z
      .object({
        brand: z
          .string()
          .meta({
            description: 'The brand of the product (if available).',
            examples: ['Goodfellow and Co'],
          })
          .exactOptional(),
        category: z
          .string()
          .meta({
            description: 'The category of the product (if available).',
            examples: ['Hair Care'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A description of the product (if available).',
            examples: [
              'Gives you an easy way to achieve the hairstyle you love. Made with jojoba esters, vegetable-derived lanolin, glycerin and carnauba wax.',
            ],
          })
          .exactOptional(),
        ean: z
          .int()
          .meta({ description: 'The EAN code of the product.', examples: [829576019311] })
          .exactOptional(),
        imageUrl: z
          .url()
          .meta({
            description: 'The URL for the product image.',
            examples: ['http://go-upc.s3.amazonaws.com/images/54066938.jpeg'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the product.',
            examples: ['Blue Sage Tonka Texturizing Fiber'],
          })
          .exactOptional(),
        region: z
          .string()
          .meta({ description: 'The region of the product.', examples: ['USA or Canada'] })
          .exactOptional(),
        specs: z
          .array(z.array(z.string()))
          .meta({
            description: 'A list of additional item specifications (if available).',
            examples: [
              [
                ['Item Form', 'Clay'],
                ['Liquid Volume', '4 Fluid Ounces'],
                ['Scent', 'Lime'],
              ],
            ],
          })
          .exactOptional(),
        upc: z
          .int()
          .meta({ description: 'The UPC code of the product.', examples: [829576019311] })
          .exactOptional(),
      })
      .meta({ description: 'all matching product details.' })
      .exactOptional(),
  }),
})
