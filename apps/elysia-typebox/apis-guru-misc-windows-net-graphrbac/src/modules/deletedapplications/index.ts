import { Elysia, t } from 'elysia'
import {
  AppRoleSchema,
  ApplicationSchema,
  ApplicationListResultSchema,
  DirectoryObjectSchema,
  ErrorMessageSchema,
  GraphErrorSchema,
  GroupMembershipClaimsSchema,
  InformationalUrlSchema,
  KeyCredentialSchema,
  OAuth2PermissionSchema,
  OdataErrorSchema,
  OptionalClaimSchema,
  OptionalClaimsSchema,
  PasswordCredentialSchema,
  PreAuthorizedApplicationSchema,
  PreAuthorizedApplicationExtensionSchema,
  PreAuthorizedApplicationPermissionSchema,
  RequiredResourceAccessSchema,
  ResourceAccessSchema,
} from '../../components/schemas'
import { DeletedapplicationsModel } from './model'

export const deletedapplications = new Elysia()
  .model({
    AppRole: AppRoleSchema,
    Application: ApplicationSchema,
    ApplicationListResult: ApplicationListResultSchema,
    DirectoryObject: DirectoryObjectSchema,
    ErrorMessage: ErrorMessageSchema,
    GraphError: GraphErrorSchema,
    GroupMembershipClaims: GroupMembershipClaimsSchema,
    InformationalUrl: InformationalUrlSchema,
    KeyCredential: KeyCredentialSchema,
    OAuth2Permission: OAuth2PermissionSchema,
    OdataError: OdataErrorSchema,
    OptionalClaim: OptionalClaimSchema,
    OptionalClaims: OptionalClaimsSchema,
    PasswordCredential: PasswordCredentialSchema,
    PreAuthorizedApplication: PreAuthorizedApplicationSchema,
    PreAuthorizedApplicationExtension: PreAuthorizedApplicationExtensionSchema,
    PreAuthorizedApplicationPermission: PreAuthorizedApplicationPermissionSchema,
    RequiredResourceAccess: RequiredResourceAccessSchema,
    ResourceAccess: ResourceAccessSchema,
  })
  .get('/:tenantID/deletedApplications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeletedapplicationsModel.DeletedApplications_ListParams,
    query: DeletedapplicationsModel.DeletedApplications_ListQuery,
    response: { 200: 'ApplicationListResult', default: 'GraphError' },
    detail: {
      tags: ['deletedApplications'],
      description: 'Gets a list of deleted applications in the directory.',
      operationId: 'DeletedApplications_List',
    },
  })
  .delete('/:tenantID/deletedApplications/:applicationObjectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeletedapplicationsModel.DeletedApplications_HardDeleteParams,
    query: DeletedapplicationsModel.DeletedApplications_HardDeleteQuery,
    response: { 204: t.Void(), default: 'GraphError' },
    detail: {
      tags: ['Application'],
      description: 'Hard-delete an application.',
      operationId: 'DeletedApplications_HardDelete',
    },
  })
  .post('/:tenantID/deletedApplications/:applicationObjectId/restore', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeletedapplicationsModel.DeletedApplications_RestoreParams,
    query: DeletedapplicationsModel.DeletedApplications_RestoreQuery,
    response: { 200: 'Application', default: 'GraphError' },
    detail: {
      tags: ['deletedApplications'],
      description: 'Restores the deleted application in the directory.',
      operationId: 'DeletedApplications_Restore',
    },
  })
