import { Hono } from 'hono'

export const queryBannedUsersHandler = new Hono().get('/query_banned_users', (c) => { throw new Error('Not implemented') })
