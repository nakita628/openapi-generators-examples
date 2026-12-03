import { Hono } from 'hono'

export const getMyCommandsHandler = new Hono().post('/getMyCommands', (c) => { throw new Error('Not implemented') })
