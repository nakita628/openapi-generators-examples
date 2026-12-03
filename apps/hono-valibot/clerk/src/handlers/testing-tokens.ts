import { Hono } from 'hono'

export const testingTokensHandler = new Hono().post('/testing_tokens', (c) => { throw new Error('Not implemented') })
