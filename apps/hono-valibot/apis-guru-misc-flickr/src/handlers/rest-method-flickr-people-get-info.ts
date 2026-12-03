import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrPeopleGetInfoHandler = new Hono().get(
  '/rest?method=flickr.people.getInfo',
  sValidator(
    'query',
    v.object({
      api_key: v.string(),
      user_id: v.optional(v.pipe(v.string(), v.regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
