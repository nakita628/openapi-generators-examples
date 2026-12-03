import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CertificateAuthorityArnSchema,
  CertificateBasedAuthPropertiesSchema,
  CertificateBasedAuthStatusEnumSchema,
  DeletableCertificateBasedAuthPropertiesListSchema,
  DeletableCertificateBasedAuthPropertySchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ModifyCertificateBasedAuthPropertiesRequestSchema,
  ModifyCertificateBasedAuthPropertiesResultSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifycertificatebasedauthpropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceModifycertificatebasedauthproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CertificateAuthorityArn: CertificateAuthorityArnSchema,
    CertificateBasedAuthProperties: CertificateBasedAuthPropertiesSchema,
    CertificateBasedAuthStatusEnum: CertificateBasedAuthStatusEnumSchema,
    DeletableCertificateBasedAuthPropertiesList: DeletableCertificateBasedAuthPropertiesListSchema,
    DeletableCertificateBasedAuthProperty: DeletableCertificateBasedAuthPropertySchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ModifyCertificateBasedAuthPropertiesRequest: ModifyCertificateBasedAuthPropertiesRequestSchema,
    ModifyCertificateBasedAuthPropertiesResult: ModifyCertificateBasedAuthPropertiesResultSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetWorkspacesserviceModifycertificatebasedauthpropertiesModel.ModifyCertificateBasedAuthPropertiesHeaders,
      body: 'ModifyCertificateBasedAuthPropertiesRequest',
      response: {
        200: 'ModifyCertificateBasedAuthPropertiesResult',
        480: 'AccessDeniedException',
        481: 'InvalidParameterValuesException',
        482: 'OperationNotSupportedException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces.',
        operationId: 'ModifyCertificateBasedAuthProperties',
      },
    },
  )
