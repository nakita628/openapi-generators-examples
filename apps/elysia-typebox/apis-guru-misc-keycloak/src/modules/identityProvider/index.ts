import { Elysia, t } from 'elysia'
import {
  IdentityProviderMapperRepresentationSchema,
  IdentityProviderRepresentationSchema,
  ManagementPermissionReferenceSchema,
} from '../../components/schemas'
import { IdentityProviderModel } from './model'

export const identityProvider = new Elysia()
  .model({
    IdentityProviderMapperRepresentation: IdentityProviderMapperRepresentationSchema,
    IdentityProviderRepresentation: IdentityProviderRepresentationSchema,
    ManagementPermissionReference: ManagementPermissionReferenceSchema,
  })
  .post('/:realm/identity-provider/import-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.postByRealmIdentityProviderImportConfigParams,
    response: { '2XX': IdentityProviderModel.postByRealmIdentityProviderImportConfigResponse2XX },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Import identity provider from uploaded JSON file',
      operationId: 'postByRealmIdentityProviderImportConfig',
    },
  })
  .get('/:realm/identity-provider/instances', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderInstancesParams,
    response: { '2XX': IdentityProviderModel.getByRealmIdentityProviderInstancesResponse2XX },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get identity providers',
      operationId: 'getByRealmIdentityProviderInstances',
    },
  })
  .post('/:realm/identity-provider/instances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.postByRealmIdentityProviderInstancesParams,
    body: 'IdentityProviderRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Create a new identity provider',
      operationId: 'postByRealmIdentityProviderInstances',
    },
  })
  .get('/:realm/identity-provider/instances/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasParams,
    response: { '2XX': 'IdentityProviderRepresentation' },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get the identity provider',
      operationId: 'getByRealmIdentityProviderInstancesByAlias',
    },
  })
  .put('/:realm/identity-provider/instances/:alias', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.putByRealmIdentityProviderInstancesByAliasParams,
    body: 'IdentityProviderRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Update the identity provider',
      operationId: 'putByRealmIdentityProviderInstancesByAlias',
    },
  })
  .delete('/:realm/identity-provider/instances/:alias', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.deleteByRealmIdentityProviderInstancesByAliasParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Delete the identity provider',
      operationId: 'deleteByRealmIdentityProviderInstancesByAlias',
    },
  })
  .get('/:realm/identity-provider/instances/:alias/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasExportParams,
    query: IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasExportQuery,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Export public broker configuration for identity provider',
      operationId: 'getByRealmIdentityProviderInstancesByAliasExport',
    },
  })
  .get('/:realm/identity-provider/instances/:alias/management/permissions', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasManagementPermissionsParams,
    response: { '2XX': 'ManagementPermissionReference' },
    detail: {
      tags: ['Identity Providers'],
      summary:
        'Return object stating whether client Authorization permissions have been initialized or not and a reference',
      operationId: 'getByRealmIdentityProviderInstancesByAliasManagementPermissions',
    },
  })
  .put(
    '/:realm/identity-provider/instances/:alias/management/permissions',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        IdentityProviderModel.putByRealmIdentityProviderInstancesByAliasManagementPermissionsParams,
      body: 'ManagementPermissionReference',
      response: { '2XX': 'ManagementPermissionReference' },
      detail: {
        tags: ['Identity Providers'],
        summary:
          'Return object stating whether client Authorization permissions have been initialized or not and a reference',
        operationId: 'putByRealmIdentityProviderInstancesByAliasManagementPermissions',
      },
    },
  )
  .get('/:realm/identity-provider/instances/:alias/mapper-types', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasMapperTypesParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get mapper types for identity provider',
      operationId: 'getByRealmIdentityProviderInstancesByAliasMapperTypes',
    },
  })
  .get('/:realm/identity-provider/instances/:alias/mappers', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasMappersParams,
    response: {
      '2XX': IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasMappersResponse2XX,
    },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get mappers for identity provider',
      operationId: 'getByRealmIdentityProviderInstancesByAliasMappers',
    },
  })
  .post('/:realm/identity-provider/instances/:alias/mappers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.postByRealmIdentityProviderInstancesByAliasMappersParams,
    body: 'IdentityProviderMapperRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Add a mapper to identity provider',
      operationId: 'postByRealmIdentityProviderInstancesByAliasMappers',
    },
  })
  .get('/:realm/identity-provider/instances/:alias/mappers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderInstancesByAliasMappersByIdParams,
    response: { '2XX': 'IdentityProviderMapperRepresentation' },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get mapper by id for the identity provider',
      operationId: 'getByRealmIdentityProviderInstancesByAliasMappersById',
    },
  })
  .put('/:realm/identity-provider/instances/:alias/mappers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.putByRealmIdentityProviderInstancesByAliasMappersByIdParams,
    body: 'IdentityProviderMapperRepresentation',
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Update a mapper for the identity provider',
      operationId: 'putByRealmIdentityProviderInstancesByAliasMappersById',
    },
  })
  .delete('/:realm/identity-provider/instances/:alias/mappers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.deleteByRealmIdentityProviderInstancesByAliasMappersByIdParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Delete a mapper for the identity provider',
      operationId: 'deleteByRealmIdentityProviderInstancesByAliasMappersById',
    },
  })
  .get('/:realm/identity-provider/providers/:provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentityProviderModel.getByRealmIdentityProviderProvidersByProvider_idParams,
    response: { '2XX': t.Void() },
    detail: {
      tags: ['Identity Providers'],
      summary: 'Get identity providers',
      operationId: 'getByRealmIdentityProviderProvidersByProvider_id',
    },
  })
