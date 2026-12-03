import { Hono } from 'hono'

export const toolClassesHandler = new Hono().get('/toolClasses', (c) => { throw new Error('Not implemented') })
