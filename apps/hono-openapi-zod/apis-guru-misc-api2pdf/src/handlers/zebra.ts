import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const zebraHandler = new Hono().get(
  '/zebra',
  describeRoute({
    description:
      'See full list of options and documentation [here](https://www.api2pdf.com/documentation/advanced-options-zxing-zebra-crossing-barcodes/)\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/zebra?format={format}&apikey={YourApiKey}&value={YourText} ``` ',
    operationId: 'zebraGET',
    responses: {
      '200': {
        content: { 'image/png': { schema: resolver(z.file()) } },
        description: 'An image of the generated barcode or QR code',
      },
    },
    security: [{ QueryApiKey: [] }],
    summary: 'Generate bar codes and QR codes with ZXING.',
    tags: ['ZXING (Zebra Crossing) Bar Codes'],
  }),
  validator(
    'query',
    z.object({
      format: z.string(),
      value: z.string(),
      showlabel: z.stringbool().exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
