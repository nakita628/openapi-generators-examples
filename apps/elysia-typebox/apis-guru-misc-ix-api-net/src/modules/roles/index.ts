import { Elysia } from 'elysia'
import {
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  RoleSchema,
  RolePartialSchema,
} from '../../components/schemas'
import { RolesModel } from './model'

export const roles = new Elysia()
  .model({
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    Role: RoleSchema,
    RolePartial: RolePartialSchema,
  })
  .get('/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: RolesModel.roles_listQuery,
    response: { 200: RolesModel.roles_listResponse200, 401: RolesModel.roles_listResponse401 },
    detail: {
      tags: ['roles'],
      description: 'List all roles available.',
      operationId: 'roles_list',
    },
  })
  .get('/roles/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RolesModel.roles_readParams,
    query: RolesModel.roles_readQuery,
    response: { 200: 'Role', 401: RolesModel.roles_readResponse401 },
    detail: { tags: ['roles'], description: 'Get a single `Role`.', operationId: 'roles_read' },
  })
