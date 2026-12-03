import { Hono } from 'hono'

export const indexPhpHandler = new Hono().get('/index.php/settings/admin/log/download', (c) => { throw new Error('Not implemented') })
