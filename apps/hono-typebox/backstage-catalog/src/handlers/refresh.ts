import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const refreshHandler = new Hono().post(
  '/refresh',
  tbValidator(
    'json',
    Type.Object(
      {
        authorizationToken: Type.Optional(Type.String()),
        entityRef: Type.String({
          description: 'The reference to a single entity that should be refreshed',
        }),
      },
      {
        additionalProperties: false,
        description: 'Options for requesting a refresh of entities in the catalog.',
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
