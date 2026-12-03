import { Hono } from 'hono'
import {
  getCatalogsHandler,
  postCatalogsHandler,
  getCatalogsCatalogNameHandler,
  putCatalogsCatalogNameHandler,
  deleteCatalogsCatalogNameHandler,
  getCatalogsCatalogNameCatalogRolesHandler,
  postCatalogsCatalogNameCatalogRolesHandler,
  getCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler,
  putCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler,
  deleteCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler,
  getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesHandler,
  getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler,
  putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler,
  postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler,
} from '../routes'

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    getCatalogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs',
    postCatalogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalogName',
    getCatalogsCatalogNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/catalogs/:catalogName',
    putCatalogsCatalogNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/:catalogName',
    deleteCatalogsCatalogNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalogName/catalog-roles',
    getCatalogsCatalogNameCatalogRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/catalogs/:catalogName/catalog-roles',
    postCatalogsCatalogNameCatalogRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    getCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    putCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName',
    deleteCatalogsCatalogNameCatalogRolesCatalogRoleNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    getCatalogsCatalogNameCatalogRolesCatalogRoleNamePrincipalRolesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    getCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    putCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    postCatalogsCatalogNameCatalogRolesCatalogRoleNameGrantsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
