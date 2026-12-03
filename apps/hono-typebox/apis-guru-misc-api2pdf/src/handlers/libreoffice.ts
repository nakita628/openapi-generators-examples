import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LibreOfficeConvertRequestSchema } from '../components'

export const libreofficeHandler = new Hono().post(
  '/libreoffice/convert',
  tbValidator('json', LibreOfficeConvertRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
