import { Hono } from 'hono'

export const vmmShutdownHandler = new Hono().put('/vmm.shutdown', (c) => { throw new Error('Not implemented') })
