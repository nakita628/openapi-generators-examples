import { Elysia } from 'elysia'
import {
  AuthorizedSessionTagValueListSchema,
  CatalogIdStringSchema,
  DataLakePrincipalSchema,
  DataLakePrincipalListSchema,
  DataLakePrincipalStringSchema,
  DataLakeSettingsSchema,
  EntityNotFoundExceptionSchema,
  GetDataLakeSettingsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableBooleanSchema,
  ParametersMapSchema,
  ParametersMapValueSchema,
  PermissionSchema,
  PermissionListSchema,
  PrincipalPermissionsSchema,
  PrincipalPermissionsListSchema,
  TrustedResourceOwnersSchema,
} from '../../components/schemas'
import { GetdatalakesettingsModel } from './model'

export const getdatalakesettings = new Elysia()
  .model({
    AuthorizedSessionTagValueList: AuthorizedSessionTagValueListSchema,
    CatalogIdString: CatalogIdStringSchema,
    DataLakePrincipal: DataLakePrincipalSchema,
    DataLakePrincipalList: DataLakePrincipalListSchema,
    DataLakePrincipalString: DataLakePrincipalStringSchema,
    DataLakeSettings: DataLakeSettingsSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetDataLakeSettingsResponse: GetDataLakeSettingsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableBoolean: NullableBooleanSchema,
    ParametersMap: ParametersMapSchema,
    ParametersMapValue: ParametersMapValueSchema,
    Permission: PermissionSchema,
    PermissionList: PermissionListSchema,
    PrincipalPermissions: PrincipalPermissionsSchema,
    PrincipalPermissionsList: PrincipalPermissionsListSchema,
    TrustedResourceOwners: TrustedResourceOwnersSchema,
  })
  .post('/GetDataLakeSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetdatalakesettingsModel.GetDataLakeSettingsHeaders,
    body: GetdatalakesettingsModel.GetDataLakeSettingsBody,
    response: {
      200: 'GetDataLakeSettingsResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the list of the data lake administrators of a Lake Formation-managed data lake. ',
      operationId: 'GetDataLakeSettings',
    },
  })
