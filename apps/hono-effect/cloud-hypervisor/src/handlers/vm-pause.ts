import { Hono } from 'hono'

export const vmPauseHandler = new Hono().put('/vm.pause', (c) => { throw new Error('Not implemented') })
