import { Hono } from 'hono'

export const policyHandler = new Hono().post('/policy/acknowledge', (c) => { throw new Error('Not implemented') })
