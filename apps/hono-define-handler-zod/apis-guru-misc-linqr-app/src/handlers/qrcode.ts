import { Hono } from 'hono'
import {
  postQrcodeHandler,
  postQrcodeContactHandler,
  postQrcodeCryptoHandler,
  postQrcodeEmailHandler,
  postQrcodeGeoHandler,
  postQrcodePhoneHandler,
  postQrcodeSmsHandler,
  postQrcodeTextHandler,
  postQrcodeWifiHandler,
} from '../routes'

export const qrcodeHandler = new Hono()
  .post(
    '/qrcode',
    postQrcodeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/contact',
    postQrcodeContactHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/crypto',
    postQrcodeCryptoHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/email',
    postQrcodeEmailHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/geo',
    postQrcodeGeoHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/phone',
    postQrcodePhoneHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/sms',
    postQrcodeSmsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/text',
    postQrcodeTextHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/qrcode/wifi',
    postQrcodeWifiHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
