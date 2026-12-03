import { Hono } from 'hono'

export const checkWaitlistStatusHandler = new Hono().post('/check_waitlist_status', (c) => { throw new Error('Not implemented') })
