import { Hono } from 'hono'

export const vmNmiHandler = new Hono().put('/vm.nmi', (c) => { throw new Error('Not implemented') })
