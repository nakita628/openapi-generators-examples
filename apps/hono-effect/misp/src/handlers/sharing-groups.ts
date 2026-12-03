import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/sharing_groups/add',
    sValidator('json', Schema.toStandardSchemaV1(SharingGroupNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/edit/:sharingGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SharingGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sharing_groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/sharing_groups/view/:sharingGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeOrg/:sharingGroupId/:organisationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          organisationId: Schema.Union([OrganisationIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/addServer/:sharingGroupId/:serverId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupId: Schema.Union([SharingGroupIdSchema, UUIDSchema]),
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/removeServer/:sharingGroupServerId/:serverId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingGroupServerId: SharingGroupServerIdSchema,
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
