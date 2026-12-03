import { Hono } from 'hono'

export const rtcHandler = new Hono().get('/rtc/sessions', (c) => { throw new Error('Not implemented') })
