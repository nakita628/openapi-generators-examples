import { Hono } from 'hono'

export const accountInfoHandler = new Hono()
  .get('/account-info/2026-09/api-usage/daily/private-apps', (c) => { throw new Error('Not implemented') })
  .get('/account-info/2026-09/details', (c) => { throw new Error('Not implemented') })
