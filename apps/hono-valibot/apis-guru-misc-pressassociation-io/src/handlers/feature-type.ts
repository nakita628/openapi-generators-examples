import { Hono } from 'hono'

export const featureTypeHandler = new Hono().get('/feature-type', (c) => { throw new Error('Not implemented') })
