import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  sValidator('query', type({ api_key: 'string', 'echo?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
