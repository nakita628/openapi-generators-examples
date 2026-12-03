import { Elysia } from 'elysia'
import {
  AccountNameSchema,
  AccountPasswordSchema,
  ArnSchema,
  CertificateBasedAuthPropertiesSchema,
  CertificateBasedAuthStatusSchema,
  ConcurrentModificationExceptionSchema,
  DirectoryConfigSchema,
  DirectoryNameSchema,
  InvalidRoleExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OrganizationalUnitDistinguishedNameSchema,
  OrganizationalUnitDistinguishedNamesListSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceAccountCredentialsSchema,
  TimestampSchema,
  UpdateDirectoryConfigRequestSchema,
  UpdateDirectoryConfigResultSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceUpdatedirectoryconfigModel } from './model'

export const xAmzTargetPhotonadminproxyserviceUpdatedirectoryconfig = new Elysia()
  .model({
    AccountName: AccountNameSchema,
    AccountPassword: AccountPasswordSchema,
    Arn: ArnSchema,
    CertificateBasedAuthProperties: CertificateBasedAuthPropertiesSchema,
    CertificateBasedAuthStatus: CertificateBasedAuthStatusSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DirectoryConfig: DirectoryConfigSchema,
    DirectoryName: DirectoryNameSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    OrganizationalUnitDistinguishedName: OrganizationalUnitDistinguishedNameSchema,
    OrganizationalUnitDistinguishedNamesList: OrganizationalUnitDistinguishedNamesListSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceAccountCredentials: ServiceAccountCredentialsSchema,
    Timestamp: TimestampSchema,
    UpdateDirectoryConfigRequest: UpdateDirectoryConfigRequestSchema,
    UpdateDirectoryConfigResult: UpdateDirectoryConfigResultSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetPhotonadminproxyserviceUpdatedirectoryconfigModel.UpdateDirectoryConfigHeaders,
    body: 'UpdateDirectoryConfigRequest',
    response: {
      200: 'UpdateDirectoryConfigResult',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'ConcurrentModificationException',
      483: 'OperationNotPermittedException',
      484: 'InvalidRoleException',
    },
    detail: {
      tags: [],
      description:
        'Updates the specified Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
      operationId: 'UpdateDirectoryConfig',
    },
  })
