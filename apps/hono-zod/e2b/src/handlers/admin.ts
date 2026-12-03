import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NewTeamAPIKeySchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/teams/:teamID/sandboxes/kill',
    sValidator('param', z.object({ teamID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sandboxes/running-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sandboxes/:sandboxID',
    sValidator('param', z.object({ sandboxID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/builds/cancel',
    sValidator('param', z.object({ teamID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/teams/:teamID/api-keys',
    sValidator('param', z.object({ teamID: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/api-keys',
    sValidator('param', z.object({ teamID: z.uuid() })),
    sValidator('json', NewTeamAPIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/teams/:teamID/api-keys/:apiKeyID',
    sValidator('param', z.object({ teamID: z.uuid(), apiKeyID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
