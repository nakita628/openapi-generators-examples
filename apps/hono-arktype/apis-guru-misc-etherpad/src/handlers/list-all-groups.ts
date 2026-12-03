import { Hono } from 'hono'

export const listAllGroupsHandler = new Hono()
  .get('/listAllGroups', (c) => { throw new Error('Not implemented') })
  .post('/listAllGroups', (c) => { throw new Error('Not implemented') })
