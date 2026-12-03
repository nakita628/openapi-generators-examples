import { Hono } from 'hono'

export const vmBootHandler = new Hono().put('/vm.boot', (c) => { throw new Error('Not implemented') })
