import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OrganisationIdSchema,
  ServerIdSchema,
  SharingGroupIdSchema,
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
    validator('json', toStandardSchemaV1(SharingGroupNoIdSchema)),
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
      toStandardSchemaV1(
        Type.Object({ sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', toStandardSchemaV1(SharingGroupSchema)),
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
      toStandardSchemaV1(
        Type.Object({ sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({ sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]),
          organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]),
          organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sharingGroupId: Type.Union([SharingGroupIdSchema, UUIDSchema]),
          serverId: Type.Union([ServerIdSchema, UUIDSchema]),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          sharingGroupServerId: SharingGroupServerIdSchema,
          serverId: Type.Union([ServerIdSchema, UUIDSchema]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
