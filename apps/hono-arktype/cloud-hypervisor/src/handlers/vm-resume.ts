import { Hono } from 'hono'

export const vmResumeHandler = new Hono().put('/vm.resume', (c) => { throw new Error('Not implemented') })
