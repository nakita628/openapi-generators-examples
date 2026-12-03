import { Elysia, t } from 'elysia'
import {
  AddGrantRequestSchema,
  CatalogSchema,
  CatalogRoleSchema,
  CatalogRolesSchema,
  CatalogsSchema,
  CreateCatalogRequestSchema,
  CreateCatalogRoleRequestSchema,
  GrantResourceSchema,
  GrantResourcesSchema,
  PrincipalRoleSchema,
  PrincipalRolesSchema,
  RevokeGrantRequestSchema,
  StorageConfigInfoSchema,
  UpdateCatalogRequestSchema,
  UpdateCatalogRoleRequestSchema,
} from '../../components/schemas'
import { CatalogsModel } from './model'

export const catalogs = new Elysia()
  .model({
    AddGrantRequest: AddGrantRequestSchema,
    Catalog: CatalogSchema,
    CatalogRole: CatalogRoleSchema,
    CatalogRoles: CatalogRolesSchema,
    Catalogs: CatalogsSchema,
    CreateCatalogRequest: CreateCatalogRequestSchema,
    CreateCatalogRoleRequest: CreateCatalogRoleRequestSchema,
    GrantResource: GrantResourceSchema,
    GrantResources: GrantResourcesSchema,
    PrincipalRole: PrincipalRoleSchema,
    PrincipalRoles: PrincipalRolesSchema,
    RevokeGrantRequest: RevokeGrantRequestSchema,
    StorageConfigInfo: StorageConfigInfoSchema,
    UpdateCatalogRequest: UpdateCatalogRequestSchema,
    UpdateCatalogRoleRequest: UpdateCatalogRoleRequestSchema,
  })
  .get('/catalogs', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Catalogs', 403: t.Void() },
    detail: {
      tags: [],
      description: 'List all catalogs in this polaris service',
      operationId: 'listCatalogs',
    },
  })
  .post('/catalogs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateCatalogRequest',
    response: { 201: 'Catalog', 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: [], description: 'Add a new Catalog', operationId: 'createCatalog' },
  })
  .get('/catalogs/:catalogName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.getCatalogParams,
    response: { 200: 'Catalog', 403: t.Void(), 404: t.Void() },
    detail: { tags: [], description: 'Get the details of a catalog', operationId: 'getCatalog' },
  })
  .put('/catalogs/:catalogName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.updateCatalogParams,
    body: 'UpdateCatalogRequest',
    response: { 200: 'Catalog', 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: { tags: [], description: 'Update an existing catalog', operationId: 'updateCatalog' },
  })
  .delete('/catalogs/:catalogName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.deleteCatalogParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Delete an existing catalog. The catalog must be empty.',
      operationId: 'deleteCatalog',
    },
  })
  .get('/catalogs/:catalogName/catalog-roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.listCatalogRolesParams,
    response: { 200: 'CatalogRoles' },
    detail: {
      tags: [],
      description: 'List existing roles in the catalog',
      operationId: 'listCatalogRoles',
    },
  })
  .post('/catalogs/:catalogName/catalog-roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.createCatalogRoleParams,
    body: 'CreateCatalogRoleRequest',
    response: { 201: 'CatalogRole', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Create a new role in the catalog',
      operationId: 'createCatalogRole',
    },
  })
  .get('/catalogs/:catalogName/catalog-roles/:catalogRoleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.getCatalogRoleParams,
    response: { 200: 'CatalogRole', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Get the details of an existing role',
      operationId: 'getCatalogRole',
    },
  })
  .put('/catalogs/:catalogName/catalog-roles/:catalogRoleName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.updateCatalogRoleParams,
    body: 'UpdateCatalogRoleRequest',
    response: { 200: 'CatalogRole', 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: [],
      description: 'Update an existing role in the catalog',
      operationId: 'updateCatalogRole',
    },
  })
  .delete('/catalogs/:catalogName/catalog-roles/:catalogRoleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.deleteCatalogRoleParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete an existing role from the catalog. All associated grants will also be deleted',
      operationId: 'deleteCatalogRole',
    },
  })
  .get(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/principal-roles',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CatalogsModel.listAssigneePrincipalRolesForCatalogRoleParams,
      response: { 200: 'PrincipalRoles', 403: t.Void(), 404: t.Void() },
      detail: {
        tags: [],
        description: 'List the PrincipalRoles to which the target catalog role has been assigned',
        operationId: 'listAssigneePrincipalRolesForCatalogRole',
      },
    },
  )
  .get('/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants', ({ params }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.listGrantsForCatalogRoleParams,
    response: { 200: 'GrantResources' },
    detail: {
      tags: [],
      description: 'List the grants the catalog role holds',
      operationId: 'listGrantsForCatalogRole',
    },
  })
  .put('/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CatalogsModel.addGrantToCatalogRoleParams,
    body: 'AddGrantRequest',
    response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      description: 'Add a new grant to the catalog role',
      operationId: 'addGrantToCatalogRole',
    },
  })
  .post(
    '/catalogs/:catalogName/catalog-roles/:catalogRoleName/grants',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CatalogsModel.revokeGrantFromCatalogRoleParams,
      query: CatalogsModel.revokeGrantFromCatalogRoleQuery,
      body: 'RevokeGrantRequest',
      response: { 201: t.Void(), 403: t.Void(), 404: t.Void() },
      detail: {
        tags: [],
        description:
          'Delete a specific grant from the role. This may be a subset or a superset of the grants the role has. In case of a subset, the role will retain the grants not specified. If the `cascade` parameter is true, grant revocation will have a cascading effect - that is, if a principal has specific grants on a subresource, and grants are revoked on a parent resource, the grants present on the subresource will be revoked as well. By default, this behavior is disabled and grant revocation only affects the specified resource.',
        operationId: 'revokeGrantFromCatalogRole',
      },
    },
  )
