import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accessRequestsCreateHandler = new Hono().post(
  '/accessRequests.create',
  tbValidator(
    'json',
    Type.Object({
      documentId: Type.String({
        format: 'uuid',
        description: 'Identifier for the document to request access to.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
