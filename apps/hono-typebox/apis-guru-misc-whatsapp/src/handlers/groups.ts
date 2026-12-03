import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateGroupRequestBodySchema,
  GroupAdminRequestBodySchema,
  RemoveGroupParticipantRequestBodySchema,
  UpdateGroupInfoRequestBodySchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post('/groups', tbValidator('json', CreateGroupRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/groups/:GroupId', tbValidator('param', Type.Object({ GroupId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/groups/:GroupId',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator('json', UpdateGroupInfoRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/admins',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator('json', GroupAdminRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:GroupId/admins',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator('json', GroupAdminRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId/icon',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:GroupId/icon',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator('form', Type.Object({ File: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/icon',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator('form', Type.Object({ File: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId/invite',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/invite',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:GroupId/leave',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/participants',
    tbValidator('param', Type.Object({ GroupId: Type.String() })),
    tbValidator('json', RemoveGroupParticipantRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
