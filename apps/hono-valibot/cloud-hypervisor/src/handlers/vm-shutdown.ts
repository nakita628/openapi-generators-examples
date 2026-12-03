import { Hono } from 'hono'

export const vmShutdownHandler = new Hono().put('/vm.shutdown', (c) => { throw new Error('Not implemented') })
