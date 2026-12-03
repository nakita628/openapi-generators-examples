import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateGroupRequestBodySchema,
  GroupAdminRequestBodySchema,
  RemoveGroupParticipantRequestBodySchema,
  UpdateGroupInfoRequestBodySchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post('/groups', sValidator('json', CreateGroupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/groups/:GroupId', sValidator('param', type({ GroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:GroupId',
    sValidator('param', type({ GroupId: 'string' })),
    sValidator('json', UpdateGroupInfoRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/admins',
    sValidator('param', type({ GroupId: 'string' })),
    sValidator('json', GroupAdminRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:GroupId/admins',
    sValidator('param', type({ GroupId: 'string' })),
    sValidator('json', GroupAdminRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:GroupId/icon', sValidator('param', type({ GroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/:GroupId/icon',
    sValidator('param', type({ GroupId: 'string' })),
    sValidator('form', type({ File: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/icon',
    sValidator('param', type({ GroupId: 'string' })),
    sValidator('form', type({ File: 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:GroupId/invite', sValidator('param', type({ GroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/groups/:GroupId/invite', sValidator('param', type({ GroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/groups/:GroupId/leave', sValidator('param', type({ GroupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/groups/:GroupId/participants',
    sValidator('param', type({ GroupId: 'string' })),
    sValidator('json', RemoveGroupParticipantRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
