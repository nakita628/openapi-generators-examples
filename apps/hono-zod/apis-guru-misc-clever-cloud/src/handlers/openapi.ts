import { Hono } from 'hono'

export const openapiHandler = new Hono().get('//openapi', (c) => { throw new Error('Not implemented') })
