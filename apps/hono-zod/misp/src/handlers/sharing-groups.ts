import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OrganisationIdSchema,
  ServerIdSchema,
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
  SharingGroupServerIdSchema,
  SharingGroupNoIdSchema,
  SharingGroupSchema,
  UUIDSchema,
} from '../components'

export const sharingGroupsHandler = new Hono()
  .post('/sharing_groups/add', sValidator('json', SharingGroupNoIdSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/sharing_groups/edit/:sharingGroupId',
    sValidator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    sValidator('json', SharingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    sValidator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_groups/view/:sharingGroupId',
    sValidator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
        organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
        organisationId: z.union([OrganisationIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addServer/:sharingGroupId/:serverId',
    sValidator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
        serverId: z.union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeServer/:sharingGroupServerId/:serverId',
    sValidator(
      'param',
      z.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: z.union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
