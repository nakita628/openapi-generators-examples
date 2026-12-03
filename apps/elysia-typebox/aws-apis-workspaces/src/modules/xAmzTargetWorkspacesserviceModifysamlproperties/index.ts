import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeletableSamlPropertiesListSchema,
  DeletableSamlPropertySchema,
  DirectoryIdSchema,
  InvalidParameterValuesExceptionSchema,
  ModifySamlPropertiesRequestSchema,
  ModifySamlPropertiesResultSchema,
  NonEmptyStringSchema,
  OperationNotSupportedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SamlPropertiesSchema,
  SamlStatusEnumSchema,
  SamlUserAccessUrlSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceModifysamlpropertiesModel } from './model'

export const xAmzTargetWorkspacesserviceModifysamlproperties = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeletableSamlPropertiesList: DeletableSamlPropertiesListSchema,
    DeletableSamlProperty: DeletableSamlPropertySchema,
    DirectoryId: DirectoryIdSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    ModifySamlPropertiesRequest: ModifySamlPropertiesRequestSchema,
    ModifySamlPropertiesResult: ModifySamlPropertiesResultSchema,
    NonEmptyString: NonEmptyStringSchema,
    OperationNotSupportedException: OperationNotSupportedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SamlProperties: SamlPropertiesSchema,
    SamlStatusEnum: SamlStatusEnumSchema,
    SamlUserAccessUrl: SamlUserAccessUrlSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.ModifySamlProperties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceModifysamlpropertiesModel.ModifySamlPropertiesHeaders,
    body: 'ModifySamlPropertiesRequest',
    response: {
      200: 'ModifySamlPropertiesResult',
      480: 'AccessDeniedException',
      481: 'InvalidParameterValuesException',
      482: 'OperationNotSupportedException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Modifies multiple properties related to SAML 2.0 authentication, including the enablement status, user access URL, and relay state parameter name that are used for configuring federation with an SAML 2.0 identity provider.',
      operationId: 'ModifySamlProperties',
    },
  })
