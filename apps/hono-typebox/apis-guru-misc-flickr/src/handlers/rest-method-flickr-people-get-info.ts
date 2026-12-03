import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrPeopleGetInfoHandler = new Hono().get(
  '/rest?method=flickr.people.getInfo',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.String(),
      user_id: Type.Optional(Type.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
