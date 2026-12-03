import { Elysia, t } from 'elysia'
import {
  AddOwnerParametersSchema,
  AppRoleSchema,
  AppRoleAssignmentSchema,
  AppRoleAssignmentListResultSchema,
  DirectoryObjectSchema,
  DirectoryObjectListResultSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  KeyCredentialSchema,
  KeyCredentialListResultSchema,
  KeyCredentialsUpdateParametersSchema,
  OAuth2PermissionSchema,
  OdataErrorSchema,
  PasswordCredentialSchema,
  PasswordCredentialListResultSchema,
  PasswordCredentialsUpdateParametersSchema,
  ServicePrincipalSchema,
  ServicePrincipalBaseSchema,
  ServicePrincipalCreateParametersSchema,
  ServicePrincipalListResultSchema,
  ServicePrincipalUpdateParametersSchema,
} from '../../components/schemas'
import { ServiceprincipalsModel } from './model'

export const serviceprincipals = new Elysia()
  .model({
    AddOwnerParameters: AddOwnerParametersSchema,
    AppRole: AppRoleSchema,
    AppRoleAssignment: AppRoleAssignmentSchema,
    AppRoleAssignmentListResult: AppRoleAssignmentListResultSchema,
    DirectoryObject: DirectoryObjectSchema,
    DirectoryObjectListResult: DirectoryObjectListResultSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    KeyCredential: KeyCredentialSchema,
    KeyCredentialListResult: KeyCredentialListResultSchema,
    KeyCredentialsUpdateParameters: KeyCredentialsUpdateParametersSchema,
    OAuth2Permission: OAuth2PermissionSchema,
    OdataError: OdataErrorSchema,
    PasswordCredential: PasswordCredentialSchema,
    PasswordCredentialListResult: PasswordCredentialListResultSchema,
    PasswordCredentialsUpdateParameters: PasswordCredentialsUpdateParametersSchema,
    ServicePrincipal: ServicePrincipalSchema,
    ServicePrincipalBase: ServicePrincipalBaseSchema,
    ServicePrincipalCreateParameters: ServicePrincipalCreateParametersSchema,
    ServicePrincipalListResult: ServicePrincipalListResultSchema,
    ServicePrincipalUpdateParameters: ServicePrincipalUpdateParametersSchema,
  })
  .get('/:tenantID/servicePrincipals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_ListParams,
    query: ServiceprincipalsModel.ServicePrincipals_ListQuery,
    response: { 200: 'ServicePrincipalListResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipal'],
      description: 'Gets a list of service principals from the current tenant.',
      operationId: 'ServicePrincipals_List',
    },
  })
  .post('/:tenantID/servicePrincipals', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_CreateParams,
    query: ServiceprincipalsModel.ServicePrincipals_CreateQuery,
    body: 'ServicePrincipalCreateParameters',
    response: { 201: 'ServicePrincipal', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipal'],
      description: 'Creates a service principal in the directory.',
      operationId: 'ServicePrincipals_Create',
    },
  })
  .get('/:tenantID/servicePrincipals/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_GetParams,
    query: ServiceprincipalsModel.ServicePrincipals_GetQuery,
    response: { 200: 'ServicePrincipal', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipal'],
      description:
        'Gets service principal information from the directory. Query by objectId or pass a filter to query by appId',
      operationId: 'ServicePrincipals_Get',
    },
  })
  .delete('/:tenantID/servicePrincipals/:objectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_DeleteParams,
    query: ServiceprincipalsModel.ServicePrincipals_DeleteQuery,
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipal'],
      description: 'Deletes a service principal from the directory.',
      operationId: 'ServicePrincipals_Delete',
    },
  })
  .patch('/:tenantID/servicePrincipals/:objectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_UpdateParams,
    query: ServiceprincipalsModel.ServicePrincipals_UpdateQuery,
    body: 'ServicePrincipalUpdateParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipal'],
      description: 'Updates a service principal in the directory.',
      operationId: 'ServicePrincipals_Update',
    },
  })
  .post('/:tenantID/servicePrincipals/:objectId/$links/owners', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_AddOwnerParams,
    query: ServiceprincipalsModel.ServicePrincipals_AddOwnerQuery,
    body: 'AddOwnerParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalOwners'],
      description: 'Add an owner to a service principal.',
      operationId: 'ServicePrincipals_AddOwner',
    },
  })
  .delete(
    '/:tenantID/servicePrincipals/:objectId/$links/owners/:ownerObjectId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ServiceprincipalsModel.ServicePrincipals_RemoveOwnerParams,
      query: ServiceprincipalsModel.ServicePrincipals_RemoveOwnerQuery,
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['ServicePrincipalOwners'],
        description: 'Remove a member from owners.',
        operationId: 'ServicePrincipals_RemoveOwner',
      },
    },
  )
  .get('/:tenantID/servicePrincipals/:objectId/appRoleAssignedTo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_ListAppRoleAssignedToParams,
    query: ServiceprincipalsModel.ServicePrincipals_ListAppRoleAssignedToQuery,
    response: { 200: 'AppRoleAssignmentListResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalAppRoleAssignedTo'],
      summary:
        'Principals (users, groups, and service principals) that are assigned to this service principal.',
      operationId: 'ServicePrincipals_ListAppRoleAssignedTo',
    },
  })
  .get('/:tenantID/servicePrincipals/:objectId/appRoleAssignments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_ListAppRoleAssignmentsParams,
    query: ServiceprincipalsModel.ServicePrincipals_ListAppRoleAssignmentsQuery,
    response: { 200: 'AppRoleAssignmentListResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalAppRoleAssignments'],
      summary: 'Applications that the service principal is assigned to.',
      operationId: 'ServicePrincipals_ListAppRoleAssignments',
    },
  })
  .get('/:tenantID/servicePrincipals/:objectId/keyCredentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_ListKeyCredentialsParams,
    query: ServiceprincipalsModel.ServicePrincipals_ListKeyCredentialsQuery,
    response: { 200: 'KeyCredentialListResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalKeyCredentials'],
      description: 'Get the keyCredentials associated with the specified service principal.',
      operationId: 'ServicePrincipals_ListKeyCredentials',
    },
  })
  .patch('/:tenantID/servicePrincipals/:objectId/keyCredentials', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_UpdateKeyCredentialsParams,
    query: ServiceprincipalsModel.ServicePrincipals_UpdateKeyCredentialsQuery,
    body: 'KeyCredentialsUpdateParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalKeyCredentials'],
      description: 'Update the keyCredentials associated with a service principal.',
      operationId: 'ServicePrincipals_UpdateKeyCredentials',
    },
  })
  .get('/:tenantID/servicePrincipals/:objectId/owners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_ListOwnersParams,
    query: ServiceprincipalsModel.ServicePrincipals_ListOwnersQuery,
    response: { 200: 'DirectoryObjectListResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalOwners'],
      summary: 'Directory objects that are owners of this service principal.',
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      operationId: 'ServicePrincipals_ListOwners',
    },
  })
  .get('/:tenantID/servicePrincipals/:objectId/passwordCredentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServiceprincipalsModel.ServicePrincipals_ListPasswordCredentialsParams,
    query: ServiceprincipalsModel.ServicePrincipals_ListPasswordCredentialsQuery,
    response: { 200: 'PasswordCredentialListResult', default: 'GraphError' },
    detail: {
      tags: ['ServicePrincipalPasswordCredentials'],
      description: 'Gets the passwordCredentials associated with a service principal.',
      operationId: 'ServicePrincipals_ListPasswordCredentials',
    },
  })
  .patch(
    '/:tenantID/servicePrincipals/:objectId/passwordCredentials',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ServiceprincipalsModel.ServicePrincipals_UpdatePasswordCredentialsParams,
      query: ServiceprincipalsModel.ServicePrincipals_UpdatePasswordCredentialsQuery,
      body: 'PasswordCredentialsUpdateParameters',
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['ServicePrincipalPasswordCredentials'],
        description: 'Updates the passwordCredentials associated with a service principal.',
        operationId: 'ServicePrincipals_UpdatePasswordCredentials',
      },
    },
  )
