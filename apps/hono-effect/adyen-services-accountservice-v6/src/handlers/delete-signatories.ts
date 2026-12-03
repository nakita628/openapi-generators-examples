import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DeleteSignatoriesRequestSchema } from '../components'

export const deleteSignatoriesHandler = new Hono().post(
  '/deleteSignatories',
  sValidator('json', Schema.toStandardSchemaV1(DeleteSignatoriesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
