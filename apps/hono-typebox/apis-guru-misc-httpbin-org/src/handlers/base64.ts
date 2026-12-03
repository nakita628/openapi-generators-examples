import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const base64Handler = new Hono().get(
  '/base64/:value',
  tbValidator(
    'param',
    Type.Object({ value: Type.Optional(Type.String({ default: 'SFRUUEJJTiBpcyBhd2Vzb21l' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
