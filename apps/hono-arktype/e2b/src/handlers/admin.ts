import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NewTeamAPIKeySchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/teams/:teamID/sandboxes/kill',
    sValidator('param', type({ teamID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sandboxes/running-counts', (c) => { throw new Error('Not implemented') })
  .get('/admin/sandboxes/:sandboxID', sValidator('param', type({ sandboxID: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/admin/teams/:teamID/builds/cancel',
    sValidator('param', type({ teamID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/teams/:teamID/api-keys',
    sValidator('param', type({ teamID: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/api-keys',
    sValidator('param', type({ teamID: 'string.uuid' })),
    sValidator('json', NewTeamAPIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/teams/:teamID/api-keys/:apiKeyID',
    sValidator('param', type({ teamID: 'string.uuid', apiKeyID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
