import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  tbValidator(
    'param',
    Type.Object({ EmailProvider: Type.Optional(Type.String({ default: 'help@valdie.co' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
