import { Hono } from 'hono'

export const projectsHandler = new Hono().get('/projects', (c) => { throw new Error('Not implemented') })
