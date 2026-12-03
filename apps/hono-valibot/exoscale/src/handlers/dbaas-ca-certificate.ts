import { Hono } from 'hono'

export const dbaasCaCertificateHandler = new Hono().get('/dbaas-ca-certificate', (c) => { throw new Error('Not implemented') })
