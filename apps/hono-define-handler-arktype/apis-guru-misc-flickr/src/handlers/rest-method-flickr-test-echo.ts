import { Hono } from 'hono'
import { getRestMethodFlickrTestEchoHandler } from '../routes'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  getRestMethodFlickrTestEchoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
