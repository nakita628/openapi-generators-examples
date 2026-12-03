import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrGroupsPoolsGetPhotosHandler = new Hono().get(
  '/rest?method=flickr.groups.pools.getPhotos',
  tbValidator(
    'query',
    Type.Object({
      api_key: Type.String(),
      group_id: Type.Optional(Type.String({ pattern: '^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
