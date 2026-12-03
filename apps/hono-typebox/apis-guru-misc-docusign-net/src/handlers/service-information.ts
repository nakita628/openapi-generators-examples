import { Hono } from 'hono'

export const serviceInformationHandler = new Hono().get('/service_information', (c) => { throw new Error('Not implemented') })
