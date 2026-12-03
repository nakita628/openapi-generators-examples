import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accessRequestsInfoHandler = new Hono().post(
  '/accessRequests.info',
  tbValidator(
    'json',
    Type.Object({
      id: Type.Optional(
        Type.String({ format: 'uuid', description: 'Unique identifier for the access request.' }),
      ),
      documentId: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Identifier for the document to find a pending request for the current user.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
