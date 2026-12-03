import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  sValidator('query', v.object({ api_key: v.string(), echo: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
