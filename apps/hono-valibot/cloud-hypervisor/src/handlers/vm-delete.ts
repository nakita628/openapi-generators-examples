import { Hono } from 'hono'

export const vmDeleteHandler = new Hono().put('/vm.delete', (c) => { throw new Error('Not implemented') })
