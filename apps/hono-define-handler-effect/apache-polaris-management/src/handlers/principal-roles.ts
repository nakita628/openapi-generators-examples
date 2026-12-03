import { Hono } from 'hono'
import {
  getPrincipalRolesHandler,
  postPrincipalRolesHandler,
  getPrincipalRolesPrincipalRoleNameHandler,
  putPrincipalRolesPrincipalRoleNameHandler,
  deletePrincipalRolesPrincipalRoleNameHandler,
  getPrincipalRolesPrincipalRoleNamePrincipalsHandler,
  getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler,
  putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler,
  deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameHandler,
} from '../routes'

export const principalRolesHandler = new Hono()
  .get(
    '/principal-roles',
    getPrincipalRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/principal-roles',
    postPrincipalRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/principal-roles/:principalRoleName',
    getPrincipalRolesPrincipalRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/principal-roles/:principalRoleName',
    putPrincipalRolesPrincipalRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/principal-roles/:principalRoleName',
    deletePrincipalRolesPrincipalRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/principal-roles/:principalRoleName/principals',
    getPrincipalRolesPrincipalRoleNamePrincipalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    getPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName',
    putPrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/principal-roles/:principalRoleName/catalog-roles/:catalogName/:catalogRoleName',
    deletePrincipalRolesPrincipalRoleNameCatalogRolesCatalogNameCatalogRoleNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
