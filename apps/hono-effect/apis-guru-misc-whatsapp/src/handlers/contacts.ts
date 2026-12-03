import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CheckContactRequestBodySchema } from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  sValidator('json', Schema.toStandardSchemaV1(CheckContactRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
