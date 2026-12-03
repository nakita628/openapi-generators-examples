import { Hono } from 'hono'

export const oauthHandler = new Hono().post('/oauth/tokens', (c) => { throw new Error('Not implemented') })
