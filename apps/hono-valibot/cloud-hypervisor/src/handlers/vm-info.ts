import { Hono } from 'hono'

export const vmInfoHandler = new Hono().get('/vm.info', (c) => { throw new Error('Not implemented') })
