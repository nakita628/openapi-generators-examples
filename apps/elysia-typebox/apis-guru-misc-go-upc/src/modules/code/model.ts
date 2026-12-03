import { t, type UnwrapSchema } from 'elysia'

export const CodeModel = {
  getProductInfoParams: t.Object({ code: t.String() }),
  getProductInfoResponse200: t.Object({
    barcodeUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://go-upc.com/barcode/829576019311',
        description: 'The URL to the scannable barcode image.',
      }),
    ),
    codeType: t.Optional(
      t.UnionEnum(['UPC', 'EAN', 'ISBN'], {
        example: 'UPC',
        description: 'The type of product code (UPC/EAN/ISBN).',
        default: undefined,
      }),
    ),
    product: t.Optional(
      t.Object(
        {
          brand: t.Optional(
            t.String({
              example: 'Goodfellow and Co',
              description: 'The brand of the product (if available).',
            }),
          ),
          category: t.Optional(
            t.String({
              example: 'Hair Care',
              description: 'The category of the product (if available).',
            }),
          ),
          description: t.Optional(
            t.String({
              example:
                'Gives you an easy way to achieve the hairstyle you love. Made with jojoba esters, vegetable-derived lanolin, glycerin and carnauba wax.',
              description: 'A description of the product (if available).',
            }),
          ),
          ean: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 829576019311,
              description: 'The EAN code of the product.',
            }),
          ),
          imageUrl: t.Optional(
            t.String({
              format: 'uri',
              example: 'http://go-upc.s3.amazonaws.com/images/54066938.jpeg',
              description: 'The URL for the product image.',
            }),
          ),
          name: t.Optional(
            t.String({
              example: 'Blue Sage Tonka Texturizing Fiber',
              description: 'The name of the product.',
            }),
          ),
          region: t.Optional(
            t.String({ example: 'USA or Canada', description: 'The region of the product.' }),
          ),
          specs: t.Optional(
            t.Array(t.Array(t.String()), {
              example: [
                ['Item Form', 'Clay'],
                ['Liquid Volume', '4 Fluid Ounces'],
                ['Scent', 'Lime'],
              ],
              description: 'A list of additional item specifications (if available).',
            }),
          ),
          upc: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 829576019311,
              description: 'The UPC code of the product.',
            }),
          ),
        },
        { description: 'all matching product details.' },
      ),
    ),
  }),
} as const

export type CodeModel = { [k in keyof typeof CodeModel]: UnwrapSchema<(typeof CodeModel)[k]> }
