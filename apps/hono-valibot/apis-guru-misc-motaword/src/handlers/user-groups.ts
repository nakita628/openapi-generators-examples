import { Hono } from 'hono'

export const userGroupsHandler = new Hono().get('/user-groups', (c) => { throw new Error('Not implemented') })
