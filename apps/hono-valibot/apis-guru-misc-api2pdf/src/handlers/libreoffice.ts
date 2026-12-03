import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LibreOfficeConvertRequestSchema } from '../components'

export const libreofficeHandler = new Hono().post(
  '/libreoffice/convert',
  sValidator('json', LibreOfficeConvertRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
