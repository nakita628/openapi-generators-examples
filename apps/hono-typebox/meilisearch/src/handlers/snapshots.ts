import { Hono } from 'hono'

export const snapshotsHandler = new Hono().post('/snapshots', (c) => { throw new Error('Not implemented') })
