import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrGroupsGetInfoHandler = new Hono().get(
  '/rest?method=flickr.groups.getInfo',
  sValidator(
    'query',
    type({
      api_key: 'string',
      'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      'group_path_alias?': 'string',
      'lang?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
