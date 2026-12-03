import { Elysia } from 'elysia'
import {
  AccountNameSchema,
  AccountPasswordSchema,
  ArnSchema,
  CertificateBasedAuthPropertiesSchema,
  CertificateBasedAuthStatusSchema,
  CreateDirectoryConfigRequestSchema,
  CreateDirectoryConfigResultSchema,
  DirectoryConfigSchema,
  DirectoryNameSchema,
  InvalidAccountStatusExceptionSchema,
  InvalidRoleExceptionSchema,
  LimitExceededExceptionSchema,
  OperationNotPermittedExceptionSchema,
  OrganizationalUnitDistinguishedNameSchema,
  OrganizationalUnitDistinguishedNamesListSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceAccountCredentialsSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceCreatedirectoryconfigModel } from './model'

export const xAmzTargetPhotonadminproxyserviceCreatedirectoryconfig = new Elysia()
  .model({
    AccountName: AccountNameSchema,
    AccountPassword: AccountPasswordSchema,
    Arn: ArnSchema,
    CertificateBasedAuthProperties: CertificateBasedAuthPropertiesSchema,
    CertificateBasedAuthStatus: CertificateBasedAuthStatusSchema,
    CreateDirectoryConfigRequest: CreateDirectoryConfigRequestSchema,
    CreateDirectoryConfigResult: CreateDirectoryConfigResultSchema,
    DirectoryConfig: DirectoryConfigSchema,
    DirectoryName: DirectoryNameSchema,
    InvalidAccountStatusException: InvalidAccountStatusExceptionSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    OrganizationalUnitDistinguishedName: OrganizationalUnitDistinguishedNameSchema,
    OrganizationalUnitDistinguishedNamesList: OrganizationalUnitDistinguishedNamesListSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceAccountCredentials: ServiceAccountCredentialsSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetPhotonadminproxyserviceCreatedirectoryconfigModel.CreateDirectoryConfigHeaders,
    body: 'CreateDirectoryConfigRequest',
    response: {
      200: 'CreateDirectoryConfigResult',
      480: 'ResourceNotFoundException',
      481: 'ResourceAlreadyExistsException',
      482: 'LimitExceededException',
      483: 'InvalidAccountStatusException',
      484: 'OperationNotPermittedException',
      485: 'InvalidRoleException',
    },
    detail: {
      tags: [],
      description:
        'Creates a Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
      operationId: 'CreateDirectoryConfig',
    },
  })
