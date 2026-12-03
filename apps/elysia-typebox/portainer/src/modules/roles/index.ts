import { Elysia, t } from 'elysia'
import { PortainerAuthorizationsSchema, PortainerRoleSchema } from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    PortainerAuthorizations: PortainerAuthorizationsSchema,
    PortainerRole: PortainerRoleSchema,
  })
  .get('/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: RolesModel.RoleListResponse200, 500: t.Void() },
    detail: {
      tags: ['roles'],
      summary: 'List roles',
      description: 'List all roles available for use\n**Access policy**: administrator',
      operationId: 'RoleList',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
