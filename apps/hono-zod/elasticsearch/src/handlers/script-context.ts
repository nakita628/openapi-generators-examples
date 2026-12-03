import { Hono } from 'hono'

export const scriptContextHandler = new Hono().get('/_script_context', (c) => { throw new Error('Not implemented') })
