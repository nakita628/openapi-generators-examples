import { Hono } from 'hono'

export const makeProofreaderHandler = new Hono().post('/make-proofreader', (c) => { throw new Error('Not implemented') })
