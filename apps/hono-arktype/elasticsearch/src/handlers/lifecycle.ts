import { Hono } from 'hono'

export const lifecycleHandler = new Hono().get('/_lifecycle/stats', (c) => { throw new Error('Not implemented') })
