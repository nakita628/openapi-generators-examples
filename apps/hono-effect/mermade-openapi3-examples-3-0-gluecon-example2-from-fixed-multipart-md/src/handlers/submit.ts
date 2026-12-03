import { Hono } from 'hono'

export const submitHandler = new Hono().post('/submit', (c) => { throw new Error('Not implemented') })
