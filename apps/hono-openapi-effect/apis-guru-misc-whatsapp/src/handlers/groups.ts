import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateGroupRequestBodySchema,
  GroupAdminRequestBodySchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  RemoveGroupParticipantRequestBodySchema,
  UpdateGroupInfoRequestBodySchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      deprecated: false,
      operationId: 'GetAllGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupsResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-All-Groups',
      tags: ['Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      deprecated: false,
      operationId: 'CreateGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupsResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Create-Group',
      tags: ['Groups'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateGroupRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId',
    describeRoute({
      deprecated: false,
      operationId: 'GetGroupInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-Group-Info',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:GroupId',
    describeRoute({
      deprecated: false,
      operationId: 'UpdateGroupInfo',
      responses: { '200': { description: '' } },
      summary: 'Update-Group-Info',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateGroupInfoRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/admins',
    describeRoute({
      deprecated: false,
      operationId: 'DemoteGroupAdmin',
      responses: { '200': { description: '' } },
      summary: 'Demote-Group-Admin',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GroupAdminRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:GroupId/admins',
    describeRoute({
      deprecated: false,
      operationId: 'PromoteToGroupAdmin',
      responses: { '200': { description: '' } },
      summary: 'Promote-To-Group-Admin',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(GroupAdminRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId/icon',
    describeRoute({
      deprecated: false,
      operationId: 'GetGroupIconBinary',
      responses: { '200': { description: '' } },
      summary: 'Get-Group-Icon-Binary',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:GroupId/icon',
    describeRoute({
      deprecated: false,
      operationId: 'SetGroupIcon',
      responses: { '200': { description: '' } },
      summary: 'Set-Group-Icon',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    validator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/icon',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteGroupIcon',
      responses: { '200': { description: '' } },
      summary: 'Delete-Group-Icon',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    validator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:GroupId/invite',
    describeRoute({
      deprecated: false,
      operationId: 'GetGroupInvite',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GroupInviteResponseSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get-Group-Invite',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/invite',
    describeRoute({
      deprecated: false,
      operationId: 'DeleteGroupInvite',
      responses: { '200': { description: '' } },
      summary: 'Delete-Group-Invite',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:GroupId/leave',
    describeRoute({
      deprecated: false,
      operationId: 'LeaveGroup',
      responses: { '200': { description: '' } },
      summary: 'Leave-Group',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:GroupId/participants',
    describeRoute({
      deprecated: false,
      operationId: 'RemoveGroupParticipant',
      responses: { '200': { description: '' } },
      summary: 'Remove-Group-Participant',
      tags: ['Groups'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ GroupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(RemoveGroupParticipantRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
