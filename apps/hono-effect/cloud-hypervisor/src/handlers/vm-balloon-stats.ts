import { Hono } from 'hono'

export const vmBalloonStatsHandler = new Hono().get('/vm.balloon-stats', (c) => { throw new Error('Not implemented') })
