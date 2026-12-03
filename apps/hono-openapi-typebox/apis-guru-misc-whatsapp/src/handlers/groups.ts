import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateGroupRequestBodySchema,
  GroupAdminRequestBodySchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
  RemoveGroupParticipantRequestBodySchema,
  UpdateGroupInfoRequestBodySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      deprecated: false,
      operationId: 'GetAllGroups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GroupsResponseSchema)) },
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
            'application/json': { schema: resolver(toStandardSchemaV1(GroupsResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Create-Group',
      tags: ['Groups'],
    }),
    validator('json', toStandardSchemaV1(CreateGroupRequestBodySchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GroupResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get-Group-Info',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateGroupInfoRequestBodySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(GroupAdminRequestBodySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(GroupAdminRequestBodySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Object({ File: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Object({ File: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(GroupInviteResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get-Group-Invite',
      tags: ['Groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ GroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(RemoveGroupParticipantRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
