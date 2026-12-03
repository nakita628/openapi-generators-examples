import { Hono } from 'hono'

export const otlpHandler = new Hono().post('/otlp/v1/metrics', (c) => { throw new Error('Not implemented') })
