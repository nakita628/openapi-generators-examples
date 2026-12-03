import { Hono } from 'hono'

export const deleteHandler = new Hono().delete('/delete', (c) => { throw new Error('Not implemented') })
