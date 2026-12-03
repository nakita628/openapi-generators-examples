import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ThreeDS2ResultRequestSchema } from '../components'

export const retrieve3ds2ResultHandler = new Hono().post(
  '/retrieve3ds2Result',
  sValidator('json', Schema.toStandardSchemaV1(ThreeDS2ResultRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
