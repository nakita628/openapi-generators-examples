import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputJsonConversionHTMLSchema } from '../components'

export const jsoNtoHtmlHandler = new Hono().post(
  '/JSONtoHTML',
  sValidator('json', Schema.toStandardSchemaV1(InputJsonConversionHTMLSchema)),
  (c) => { throw new Error('Not implemented') },
)
