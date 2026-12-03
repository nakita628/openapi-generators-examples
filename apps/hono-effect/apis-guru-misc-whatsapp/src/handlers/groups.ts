import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateGroupRequestBodySchema,
  GroupAdminRequestBodySchema,
  RemoveGroupParticipantRequestBodySchema,
  UpdateGroupInfoRequestBodySchema,
} from '../components'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator('json', Schema.toStandardSchemaV1(CreateGroupRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:GroupId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateGroupInfoRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/admins',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupAdminRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:GroupId/admins',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupAdminRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId/icon',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:GroupId/icon',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/icon',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/invite',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:GroupId/leave',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/participants',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RemoveGroupParticipantRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
