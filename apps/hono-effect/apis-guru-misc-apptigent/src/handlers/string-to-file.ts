import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputStringToFileSchema } from '../components'

export const stringToFileHandler = new Hono().post(
  '/StringToFile',
  sValidator('json', Schema.toStandardSchemaV1(InputStringToFileSchema)),
  (c) => { throw new Error('Not implemented') },
)
