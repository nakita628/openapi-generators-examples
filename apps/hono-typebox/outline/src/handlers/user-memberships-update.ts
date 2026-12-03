import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the membership.' }),
      index: Type.String({
        description: 'The fractional index to move the document to in the sidebar.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
