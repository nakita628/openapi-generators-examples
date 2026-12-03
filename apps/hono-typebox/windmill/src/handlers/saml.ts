import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  tbValidator('json', Type.String()),
  (c) => { throw new Error('Not implemented') },
)
