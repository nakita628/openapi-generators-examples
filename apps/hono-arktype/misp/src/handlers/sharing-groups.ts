import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .post('/sharing_groups/add', sValidator('json', SharingGroupNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sharing_groups/edit/:sharingGroupId',
    sValidator('param', type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) })),
    sValidator('json', SharingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    sValidator('param', type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_groups/view/:sharingGroupId',
    sValidator('param', type({ sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        organisationId: type(OrganisationIdSchema).or(UUIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addServer/:sharingGroupId/:serverId',
    sValidator(
      'param',
      type({
        sharingGroupId: type(SharingGroupIdSchema).or(UUIDSchema),
        serverId: type(ServerIdSchema).or(UUIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeServer/:sharingGroupServerId/:serverId',
    sValidator(
      'param',
      type({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: type(ServerIdSchema).or(UUIDSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
