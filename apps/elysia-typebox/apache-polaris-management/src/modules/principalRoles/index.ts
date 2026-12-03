import { Elysia, t } from 'elysia'
import {
  CatalogRoleSchema,
  CatalogRolesSchema,
  CreatePrincipalRoleRequestSchema,
  GrantCatalogRoleRequestSchema,
  PrincipalSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  PrincipalsSchema,
  UpdatePrincipalRoleRequestSchema,
} from '../../components/schemas'
import { PrincipalRolesModel } from './model'

export const principalRoles = new Elysia()
  .model({
    CatalogRole: CatalogRoleSchema,
    CatalogRoles: CatalogRolesSchema,
    CreatePrincipalRoleRequest: CreatePrincipalRoleRequestSchema,
    GrantCatalogRoleRequest: GrantCatalogRoleRequestSchema,
    Principal: PrincipalSchema,
    PrincipalRole: PrincipalRoleSchema,
    PrincipalRoles: PrincipalRolesSchema,
    Principals: PrincipalsSchema,
    UpdatePrincipalRoleRequest: UpdatePrincipalRoleRequestSchema,
  })
  .get('/principal-roles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PrincipalRoles', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'List the principal roles',
      operationId: 'listPrincipalRoles',
    },
  })
  .post('/principal-roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePrincipalRoleRequest',
    response: { 201: 'PrincipalRole', 403: t.Void() },
    detail: {
      tags: [],
      description: 'Create a principal role',
      operationId: 'createPrincipalRole',
    },
  })
  .get('/principal-roles/:principalRoleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalRolesModel.getPrincipalRoleParams,
    response: { 200: 'PrincipalRole', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Get the principal role details',
      operationId: 'getPrincipalRole',
    },
  })
  .put('/principal-roles/:principalRoleName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrincipalRolesModel.updatePrincipalRoleParams,
    body: 'UpdatePrincipalRoleRequest',
    response: { 200: 'PrincipalRole', 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: [],
      description: 'Update an existing principalRole',
      operationId: 'updatePrincipalRole',
    },
  })
  .delete('/principal-roles/:principalRoleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalRolesModel.deletePrincipalRoleParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Remove a principal role from polaris',
      operationId: 'deletePrincipalRole',
    },
  })
  .get('/principal-roles/:principalRoleName/principals', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalRolesModel.listAssigneePrincipalsForPrincipalRoleParams,
    response: { 200: 'Principals', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'List the Principals to whom the target principal role has been assigned',
      operationId: 'listAssigneePrincipalsForPrincipalRole',
    },
  })
  .get('/principal-roles/:principalRoleName/catalog-roles/:catalogName', ({ params }) => { throw new Error('Not implemented') }, {
    params: PrincipalRolesModel.listCatalogRolesForPrincipalRoleParams,
    response: { 200: 'CatalogRoles', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Get the catalog roles mapped to the principal role',
      operationId: 'listCatalogRolesForPrincipalRole',
    },
  })
  .put('/principal-roles/:principalRoleName/catalog-roles/:catalogName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PrincipalRolesModel.assignCatalogRoleToPrincipalRoleParams,
    body: 'GrantCatalogRoleRequest',
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: [],
      description: 'Assign a catalog role to a principal role',
      operationId: 'assignCatalogRoleToPrincipalRole',
    },
  })
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PrincipalRolesModel.revokeCatalogRoleFromPrincipalRoleParams,
      response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: [],
        description: 'Remove a catalog role from a principal role',
        operationId: 'revokeCatalogRoleFromPrincipalRole',
      },
    },
  )
