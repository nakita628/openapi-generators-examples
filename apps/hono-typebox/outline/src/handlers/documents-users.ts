import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsUsersHandler = new Hono().post(
  '/documents.users',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      query: Type.Optional(
        Type.String({ description: 'If set, will filter the results by user name.' }),
      ),
      userId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'If set, will filter the results to a specific user.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
