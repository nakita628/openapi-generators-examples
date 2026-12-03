import { Hono } from 'hono'

export const tutorialHandler = new Hono().get('/tutorial', (c) => { throw new Error('Not implemented') })
