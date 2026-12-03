import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  sValidator('query', z.object({ api_key: z.string(), echo: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
