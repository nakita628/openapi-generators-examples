import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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
  SharingGroupResponseResponse,
  SharingGroupListResponseResponse,
  DeleteSharingGroupResponseResponse,
  AddOrganisationToSharingGroupResponseResponse,
  RemoveOrganisationFromSharingGroupResponseResponse,
  AddServerToSharingGroupResponseResponse,
  RemoveServerFromSharingGroupResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const sharingGroupsHandler = new Hono()
  .post(
    '/sharing_groups/add',
    describeRoute({
      summary: 'Add a sharing group',
      operationId: 'addSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': SharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', SharingGroupNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sharing_groups/edit/:sharingGroupId',
    describeRoute({
      summary: 'Edit a sharing group',
      operationId: 'editSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': SharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        sharingGroupId: z.union([
          z.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema]),
          UUIDSchema,
        ]),
      }),
    ),
    validator('json', SharingGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sharing_groups/delete/:sharingGroupId',
    describeRoute({
      summary: 'Delete a sharing group',
      operationId: 'deleteSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': DeleteSharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
  .get(
    '/sharing_groups',
    describeRoute({
      summary: 'Get a list of sharing groups',
      operationId: 'getSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': SharingGroupListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sharing_groups/view/:sharingGroupId',
    describeRoute({
      summary: 'Get a sharing group by ID',
      operationId: 'getSharingGroupById',
      tags: ['Sharing Groups'],
      responses: {
        '200': SharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Add an organisation to a sharing group',
      operationId: 'addOrganisationToSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': AddOrganisationToSharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Remove an organisation from a sharing group',
      operationId: 'removeOrganisationFromSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': RemoveOrganisationFromSharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Add a server to a sharing group',
      operationId: 'addServerToSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': AddServerToSharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      summary: 'Remove a server from a sharing group',
      operationId: 'removeServerFromSharingGroup',
      tags: ['Sharing Groups'],
      responses: {
        '200': RemoveServerFromSharingGroupResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      z.object({
        sharingGroupServerId: SharingGroupServerIdSchema,
        serverId: z.union([ServerIdSchema, UUIDSchema]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
