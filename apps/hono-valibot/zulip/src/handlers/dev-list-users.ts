import { Hono } from 'hono'

export const devListUsersHandler = new Hono().get('/dev_list_users', (c) => { throw new Error('Not implemented') })
