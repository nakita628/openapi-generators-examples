import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const translateHandler = new Hono().post(
  '/translate',
  tbValidator('form', Type.String({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  (c) => { throw new Error('Not implemented') },
)
