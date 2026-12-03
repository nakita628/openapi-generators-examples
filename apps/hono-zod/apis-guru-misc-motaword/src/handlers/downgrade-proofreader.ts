import { Hono } from 'hono'

export const downgradeProofreaderHandler = new Hono().post('/downgrade-proofreader', (c) => { throw new Error('Not implemented') })
