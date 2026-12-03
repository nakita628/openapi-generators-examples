import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sendClientsMessageHandler = new Hono()
  .get(
    '/sendClientsMessage',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), msg: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sendClientsMessage',
    tbValidator(
      'query',
      Type.Object({ padID: Type.Optional(Type.String()), msg: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
