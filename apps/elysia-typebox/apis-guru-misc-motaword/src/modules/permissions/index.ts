import { Elysia } from 'elysia'
import {
  HrefSchema,
  LinksMetaSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  PermissionSchema,
  PermissionListSchema,
} from '../../components/schemas'
import { PermissionsModel } from './model'

export const permissions = new Elysia()
  .model({
    Href: HrefSchema,
    LinksMeta: LinksMetaSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    Permission: PermissionSchema,
    PermissionList: PermissionListSchema,
  })
  .get('/permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PermissionList' },
    detail: {
      tags: ['User'],
      summary: 'View your permissions',
      description:
        'View a list of permissions that your user account is authorized for, configured either by default, or by your account administator.',
      operationId: 'getPermissions',
    },
  })
  .get('/:userId/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params: PermissionsModel.getUserPermissionsParams,
    response: { 200: 'PermissionList' },
    detail: {
      tags: ['User'],
      summary: 'Returns a list of permissions that this user is authorized for.',
      operationId: 'getUserPermissions',
    },
  })
