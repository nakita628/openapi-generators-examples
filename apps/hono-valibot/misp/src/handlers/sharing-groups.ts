import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) })),
    sValidator('json', SharingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    sValidator('param', v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_groups/view/:sharingGroupId',
    sValidator('param', v.object({ sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        organisationId: v.union([OrganisationIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addServer/:sharingGroupId/:serverId',
    sValidator(
      'param',
      v.object({
        sharingGroupId: v.union([SharingGroupIdSchema, UUIDSchema]),
        serverId: v.union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeServer/:sharingGroupServerId/:serverId',
    sValidator(
      'param',
      v.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: v.union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
