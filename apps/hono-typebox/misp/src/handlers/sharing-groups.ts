import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  OrganisationIdSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
  SharingGroupServerIdSchema,
  SharingGroupNoIdSchema,
  SharingGroupSchema,
  UUIDSchema,
} from '../components'

export const sharingGroupsHandler = new Hono()
  .post('/sharing_groups/add', tbValidator('json', SharingGroupNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sharing_groups/edit/:sharingGroupId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    tbValidator('json', SharingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_groups/view/:sharingGroupId',
    tbValidator(
      'param',
      Type.Object({ sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addOrg/:sharingGroupId/:organisationId',
    tbValidator(
      'param',
      Type.Object({
        sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeOrg/:sharingGroupId/:organisationId',
    tbValidator(
      'param',
      Type.Object({
        sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addServer/:sharingGroupId/:serverId',
    tbValidator(
      'param',
      Type.Object({
        sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]),
        serverId: Type.Union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeServer/:sharingGroupServerId/:serverId',
    tbValidator(
      'param',
      Type.Object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: Type.Union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
