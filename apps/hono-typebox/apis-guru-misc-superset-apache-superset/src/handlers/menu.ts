import { Hono } from 'hono'

export const menuHandler = new Hono().get('/menu/', (c) => { throw new Error('Not implemented') })
