import { Hono } from 'hono'

export const submissionsHandler = new Hono().get('/submissions/options/', (c) => { throw new Error('Not implemented') })
