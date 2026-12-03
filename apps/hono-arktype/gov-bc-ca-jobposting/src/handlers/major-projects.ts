import { Hono } from 'hono'

export const majorProjectsHandler = new Hono().get('/majorProjects', (c) => { throw new Error('Not implemented') })
