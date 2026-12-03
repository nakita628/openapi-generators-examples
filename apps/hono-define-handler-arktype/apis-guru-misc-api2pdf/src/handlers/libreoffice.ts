import { Hono } from 'hono'
import { postLibreofficeConvertHandler } from '../routes'

export const libreofficeHandler = new Hono().post(
  '/libreoffice/convert',
  postLibreofficeConvertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
