import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const detectHandler = new Hono().post(
  '/detect',
  tbValidator('form', Type.String({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  (c) => { throw new Error('Not implemented') },
)
