import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  tbValidator('query', Type.Object({ api_key: Type.String(), echo: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
