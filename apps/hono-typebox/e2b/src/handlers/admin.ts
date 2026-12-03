import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NewTeamAPIKeySchema } from '../components'

export const adminHandler = new Hono()
  .post(
    '/admin/teams/:teamID/sandboxes/kill',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/sandboxes/running-counts', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/sandboxes/:sandboxID',
    tbValidator('param', Type.Object({ sandboxID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/builds/cancel',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/teams/:teamID/api-keys',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/teams/:teamID/api-keys',
    tbValidator('param', Type.Object({ teamID: Type.String({ format: 'uuid' }) })),
    tbValidator('json', NewTeamAPIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/teams/:teamID/api-keys/:apiKeyID',
    tbValidator(
      'param',
      Type.Object({ teamID: Type.String({ format: 'uuid' }), apiKeyID: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
