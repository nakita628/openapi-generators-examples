import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workspacesHandler = new Hono()
  .get('/workspaces', (c) => { throw new Error('Not implemented') })
  .post(
    '/workspaces',
    sValidator(
      'json',
      type({
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'mocks?': type(type({ 'id?': 'string' })).array(),
          'monitors?': type(type({ 'id?': 'string' })).array(),
          'name?': 'string',
          'type?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace_id',
    sValidator('param', type({ workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace_id',
    sValidator('param', type({ workspace_id: 'string' })),
    sValidator(
      'json',
      type({
        'workspace?': type({
          'collections?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'description?': 'string',
          'environments?': type(
            type({ 'id?': 'string', 'name?': 'string', 'uid?': 'string' }),
          ).array(),
          'mocks?': type(type({ 'id?': 'string' })).array(),
          'monitors?': type(type({ 'id?': 'string' })).array(),
          'name?': 'string',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace_id',
    sValidator('param', type({ workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
