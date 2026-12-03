import { Hono } from 'hono'
import {
  postBarcodeDecodeHandler,
  getBarcodeDecodeTypesHandler,
  getBarcodeEncodeHandler,
  getBarcodeEncodeTypesHandler,
} from '../routes'

export const barcodeHandler = new Hono()
  .post(
    '/barcode/decode',
    postBarcodeDecodeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/barcode/decode/types',
    getBarcodeDecodeTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/barcode/encode',
    getBarcodeEncodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/barcode/encode/types',
    getBarcodeEncodeTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
