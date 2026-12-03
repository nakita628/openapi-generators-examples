import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
  ExportedInstanceGroupSchema,
} from '../components'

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
          content: { 'application/json': { schema: resolver(z.array(InstanceGroupSchema)) } },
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
            'application/json': { schema: resolver(z.array(InstanceGroupWithWorkspacesSchema)) },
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
          content: { 'application/json': { schema: resolver(InstanceGroupWithWorkspacesSchema) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator(
      'json',
      z.object({
        name: z.string(),
        summary: z.string().exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
          })
          .exactOptional(),
      }),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
      'json',
      z.object({
        new_summary: z.string(),
        instance_role: z
          .string()
          .nullable()
          .meta({
            description:
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
          })
          .exactOptional(),
      }),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', z.object({ email: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ name: z.string() })),
    validator('json', z.object({ email: z.string() })),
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
            'application/json': { schema: resolver(z.array(ExportedInstanceGroupSchema)) },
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('json', z.array(ExportedInstanceGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
