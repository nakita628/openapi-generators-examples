import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LibreOfficeConvertRequestSchema } from '../components'

export const libreofficeHandler = new Hono().post(
  '/libreoffice/convert',
  sValidator('json', Schema.toStandardSchemaV1(LibreOfficeConvertRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
