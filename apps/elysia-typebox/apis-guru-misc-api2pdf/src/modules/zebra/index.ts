import { Elysia, t } from 'elysia'
import { ZebraModel } from './model'

export const zebra = new Elysia().get('/zebra', ({ query }) => { throw new Error('Not implemented') }, {
  query: ZebraModel.zebraGETQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['ZXING (Zebra Crossing) Bar Codes'],
    summary: 'Generate bar codes and QR codes with ZXING.',
    description:
      'See full list of options and documentation [here](https://www.api2pdf.com/documentation/advanced-options-zxing-zebra-crossing-barcodes/)\n### Authorize via Query String Parameter\n**apikey=YOUR-API-KEY**\n### Example\n``` https://v2018.api2pdf.com/zebra?format={format}&apikey={YourApiKey}&value={YourText} ``` ',
    operationId: 'zebraGET',
    security: [{ QueryApiKey: [] }],
  },
})
