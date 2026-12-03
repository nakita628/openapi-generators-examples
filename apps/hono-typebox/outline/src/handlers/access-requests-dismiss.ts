import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accessRequestsDismissHandler = new Hono().post(
  '/accessRequests.dismiss',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the access request.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
