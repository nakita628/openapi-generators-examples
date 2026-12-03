import { Elysia, t } from 'elysia'
import {
  AddOwnerParametersSchema,
  AppRoleSchema,
  ApplicationSchema,
  ApplicationBaseSchema,
  ApplicationCreateParametersSchema,
  ApplicationListResultSchema,
  ApplicationUpdateParametersSchema,
  DirectoryObjectSchema,
  DirectoryObjectListResultSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  GroupMembershipClaimsSchema,
  InformationalUrlSchema,
  KeyCredentialSchema,
  KeyCredentialListResultSchema,
  KeyCredentialsUpdateParametersSchema,
  OAuth2PermissionSchema,
  OdataErrorSchema,
  OptionalClaimSchema,
  OptionalClaimsSchema,
  PasswordCredentialSchema,
  PasswordCredentialListResultSchema,
  PasswordCredentialsUpdateParametersSchema,
  PreAuthorizedApplicationSchema,
  PreAuthorizedApplicationExtensionSchema,
  PreAuthorizedApplicationPermissionSchema,
  RequiredResourceAccessSchema,
  ResourceAccessSchema,
} from '../../components/schemas'
import { ApplicationsModel } from './model'

export const applications = new Elysia()
  .model({
    AddOwnerParameters: AddOwnerParametersSchema,
    AppRole: AppRoleSchema,
    Application: ApplicationSchema,
    ApplicationBase: ApplicationBaseSchema,
    ApplicationCreateParameters: ApplicationCreateParametersSchema,
    ApplicationListResult: ApplicationListResultSchema,
    ApplicationUpdateParameters: ApplicationUpdateParametersSchema,
    DirectoryObject: DirectoryObjectSchema,
    DirectoryObjectListResult: DirectoryObjectListResultSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    GroupMembershipClaims: GroupMembershipClaimsSchema,
    InformationalUrl: InformationalUrlSchema,
    KeyCredential: KeyCredentialSchema,
    KeyCredentialListResult: KeyCredentialListResultSchema,
    KeyCredentialsUpdateParameters: KeyCredentialsUpdateParametersSchema,
    OAuth2Permission: OAuth2PermissionSchema,
    OdataError: OdataErrorSchema,
    OptionalClaim: OptionalClaimSchema,
    OptionalClaims: OptionalClaimsSchema,
    PasswordCredential: PasswordCredentialSchema,
    PasswordCredentialListResult: PasswordCredentialListResultSchema,
    PasswordCredentialsUpdateParameters: PasswordCredentialsUpdateParametersSchema,
    PreAuthorizedApplication: PreAuthorizedApplicationSchema,
    PreAuthorizedApplicationExtension: PreAuthorizedApplicationExtensionSchema,
    PreAuthorizedApplicationPermission: PreAuthorizedApplicationPermissionSchema,
    RequiredResourceAccess: RequiredResourceAccessSchema,
    ResourceAccess: ResourceAccessSchema,
  })
  .get('/:tenantID/applications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_ListParams,
    query: ApplicationsModel.Applications_ListQuery,
    response: { 200: 'ApplicationListResult', default: 'GraphError' },
    detail: {
      tags: ['Application'],
      description: 'Lists applications by filter parameters.',
      operationId: 'Applications_List',
    },
  })
  .post('/:tenantID/applications', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_CreateParams,
    query: ApplicationsModel.Applications_CreateQuery,
    body: 'ApplicationCreateParameters',
    response: { 201: 'Application', default: 'GraphError' },
    detail: {
      tags: ['Application'],
      description: 'Create a new application.',
      operationId: 'Applications_Create',
    },
  })
  .get('/:tenantID/applications/:applicationObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_GetParams,
    query: ApplicationsModel.Applications_GetQuery,
    response: { 200: 'Application', default: 'GraphError' },
    detail: {
      tags: ['Application'],
      description: 'Get an application by object ID.',
      operationId: 'Applications_Get',
    },
  })
  .delete('/:tenantID/applications/:applicationObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_DeleteParams,
    query: ApplicationsModel.Applications_DeleteQuery,
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['Application'],
      description: 'Delete an application.',
      operationId: 'Applications_Delete',
    },
  })
  .patch('/:tenantID/applications/:applicationObjectId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_PatchParams,
    query: ApplicationsModel.Applications_PatchQuery,
    body: 'ApplicationUpdateParameters',
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['Application'],
      description: 'Update an existing application.',
      operationId: 'Applications_Patch',
    },
  })
  .post(
    '/:tenantID/applications/:applicationObjectId/$links/owners',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.Applications_AddOwnerParams,
      query: ApplicationsModel.Applications_AddOwnerQuery,
      body: 'AddOwnerParameters',
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['ApplicationOwners'],
        description: 'Add an owner to an application.',
        operationId: 'Applications_AddOwner',
      },
    },
  )
  .delete(
    '/:tenantID/applications/:applicationObjectId/$links/owners/:ownerObjectId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.Applications_RemoveOwnerParams,
      query: ApplicationsModel.Applications_RemoveOwnerQuery,
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['ApplicationOwners'],
        description: 'Remove a member from owners.',
        operationId: 'Applications_RemoveOwner',
      },
    },
  )
  .get('/:tenantID/applications/:applicationObjectId/keyCredentials', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_ListKeyCredentialsParams,
    query: ApplicationsModel.Applications_ListKeyCredentialsQuery,
    response: { 200: 'KeyCredentialListResult', default: 'GraphError' },
    detail: {
      tags: ['ApplicationKeyCredentials'],
      description: 'Get the keyCredentials associated with an application.',
      operationId: 'Applications_ListKeyCredentials',
    },
  })
  .patch(
    '/:tenantID/applications/:applicationObjectId/keyCredentials',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.Applications_UpdateKeyCredentialsParams,
      query: ApplicationsModel.Applications_UpdateKeyCredentialsQuery,
      body: 'KeyCredentialsUpdateParameters',
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['ApplicationKeyCredentials'],
        description: 'Update the keyCredentials associated with an application.',
        operationId: 'Applications_UpdateKeyCredentials',
      },
    },
  )
  .get('/:tenantID/applications/:applicationObjectId/owners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApplicationsModel.Applications_ListOwnersParams,
    query: ApplicationsModel.Applications_ListOwnersQuery,
    response: { 200: 'DirectoryObjectListResult', default: 'GraphError' },
    detail: {
      tags: ['ApplicationOwners'],
      summary: 'Directory objects that are owners of the application.',
      description: 'The owners are a set of non-admin users who are allowed to modify this object.',
      operationId: 'Applications_ListOwners',
    },
  })
  .get(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.Applications_ListPasswordCredentialsParams,
      query: ApplicationsModel.Applications_ListPasswordCredentialsQuery,
      response: { 200: 'PasswordCredentialListResult', default: 'GraphError' },
      detail: {
        tags: ['ApplicationPasswordCredentials'],
        description: 'Get the passwordCredentials associated with an application.',
        operationId: 'Applications_ListPasswordCredentials',
      },
    },
  )
  .patch(
    '/:tenantID/applications/:applicationObjectId/passwordCredentials',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: ApplicationsModel.Applications_UpdatePasswordCredentialsParams,
      query: ApplicationsModel.Applications_UpdatePasswordCredentialsQuery,
      body: 'PasswordCredentialsUpdateParameters',
      response: { 204: t.Void(), default: 'GraphError' },
      detail: {
        tags: ['ApplicationPasswordCredentials'],
        description: 'Update passwordCredentials associated with an application.',
        operationId: 'Applications_UpdatePasswordCredentials',
      },
    },
  )
