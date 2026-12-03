import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ImageUrlSchema } from '../components'

export const detectHandler = new Hono().post(
  '/detect',
  sValidator('json', Schema.toStandardSchemaV1(ImageUrlSchema)),
  (c) => { throw new Error('Not implemented') },
)
