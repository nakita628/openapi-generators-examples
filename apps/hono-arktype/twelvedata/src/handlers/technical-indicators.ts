import { Hono } from 'hono'

export const technicalIndicatorsHandler = new Hono().get('/technical_indicators', (c) => { throw new Error('Not implemented') })
