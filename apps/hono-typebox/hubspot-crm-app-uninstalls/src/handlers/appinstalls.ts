import { Hono } from 'hono'

export const appinstallsHandler = new Hono().delete(
  '/appinstalls/2026-09/external-install',
  (c) => { throw new Error('Not implemented') },
)
