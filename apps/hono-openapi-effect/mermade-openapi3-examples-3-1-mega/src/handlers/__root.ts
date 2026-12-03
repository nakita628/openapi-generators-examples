import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const rootHandler = new Hono().get('/', describeRoute({}), (c) => { throw new Error('Not implemented') })
