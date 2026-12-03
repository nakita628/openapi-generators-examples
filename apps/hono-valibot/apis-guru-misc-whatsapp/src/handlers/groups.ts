import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  CreateGroupRequestBodySchema,
  GroupAdminRequestBodySchema,
  RemoveGroupParticipantRequestBodySchema,
  UpdateGroupInfoRequestBodySchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post('/groups', sValidator('json', CreateGroupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/groups/:GroupId', sValidator('param', v.object({ GroupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:GroupId',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('json', UpdateGroupInfoRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/admins',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('json', GroupAdminRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:GroupId/admins',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('json', GroupAdminRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:GroupId/icon', sValidator('param', v.object({ GroupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/:GroupId/icon',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('form', v.object({ File: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/icon',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('form', v.object({ File: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:GroupId/invite', sValidator('param', v.object({ GroupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/groups/:GroupId/invite',
    sValidator('param', v.object({ GroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/groups/:GroupId/leave', sValidator('param', v.object({ GroupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/groups/:GroupId/participants',
    sValidator('param', v.object({ GroupId: v.string() })),
    sValidator('json', RemoveGroupParticipantRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
