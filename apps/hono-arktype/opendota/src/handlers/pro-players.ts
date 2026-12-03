import { Hono } from 'hono'

export const proPlayersHandler = new Hono().get('/proPlayers', (c) => { throw new Error('Not implemented') })
