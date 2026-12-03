import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
  ExportedInstanceGroupSchema,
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
    '/groups/list',
    describeRoute({
      summary: 'list instance groups',
      operationId: 'listInstanceGroups',
      tags: ['group'],
      responses: {
        '200': {
          description: 'instance group list',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InstanceGroupSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/list_with_workspaces',
    describeRoute({
      summary: 'list instance groups with workspace information',
      operationId: 'listInstanceGroupsWithWorkspaces',
      tags: ['group'],
      responses: {
        '200': {
          description: 'instance group list with workspaces',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(InstanceGroupWithWorkspacesSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/get/:name',
    describeRoute({
      summary: 'get instance group',
      operationId: 'getInstanceGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'instance group',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InstanceGroupWithWorkspacesSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/create',
    describeRoute({
      summary: 'create instance group',
      operationId: 'createInstanceGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'instance group created',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          summary: Type.Optional(Type.String()),
          external_id: Type.Optional(
            Type.String({
              description:
                'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/update/:name',
    describeRoute({
      summary: 'update instance group',
      operationId: 'updateInstanceGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'instance group updated',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          new_summary: Type.String(),
          instance_role: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
              }),
              Type.Null(),
            ]),
          ),
          external_id: Type.Optional(
            Type.String({
              description:
                'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/delete/:name',
    describeRoute({
      summary: 'delete instance group',
      operationId: 'deleteInstanceGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'instance group deleted',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/adduser/:name',
    describeRoute({
      summary: 'add user to instance group',
      operationId: 'addUserToInstanceGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'user added to instance group',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/removeuser/:name',
    describeRoute({
      summary: 'remove user from instance group',
      operationId: 'removeUserFromInstanceGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'user removed from instance group',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/export',
    describeRoute({
      summary: 'export instance groups',
      operationId: 'exportInstanceGroups',
      tags: ['group'],
      responses: {
        '200': {
          description: 'exported instance groups',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExportedInstanceGroupSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/overwrite',
    describeRoute({
      summary: 'overwrite instance groups',
      operationId: 'overwriteInstanceGroups',
      tags: ['group'],
      responses: {
        '200': {
          description: 'success message',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Array(ExportedInstanceGroupSchema))),
    (c) => { throw new Error('Not implemented') },
  )
