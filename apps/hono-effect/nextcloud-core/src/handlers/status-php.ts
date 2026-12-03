import { Hono } from 'hono'

export const statusPhpHandler = new Hono().get('/status.php', (c) => { throw new Error('Not implemented') })
