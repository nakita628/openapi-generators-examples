import { Elysia } from 'elysia'
import {
  AuthorizedSessionTagValueListSchema,
  CatalogIdStringSchema,
  DataLakePrincipalSchema,
  DataLakePrincipalListSchema,
  DataLakePrincipalStringSchema,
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
  PutDataLakeSettingsResponseSchema,
  TrustedResourceOwnersSchema,
} from '../../components/schemas'
import { PutdatalakesettingsModel } from './model'

export const putdatalakesettings = new Elysia()
  .model({
    AuthorizedSessionTagValueList: AuthorizedSessionTagValueListSchema,
    CatalogIdString: CatalogIdStringSchema,
    DataLakePrincipal: DataLakePrincipalSchema,
    DataLakePrincipalList: DataLakePrincipalListSchema,
    DataLakePrincipalString: DataLakePrincipalStringSchema,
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
    PutDataLakeSettingsResponse: PutDataLakeSettingsResponseSchema,
    TrustedResourceOwners: TrustedResourceOwnersSchema,
  })
  .post('/PutDataLakeSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PutdatalakesettingsModel.PutDataLakeSettingsHeaders,
    body: PutdatalakesettingsModel.PutDataLakeSettingsBody,
    response: {
      200: 'PutDataLakeSettingsResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sets the list of data lake administrators who have admin privileges on all resources managed by Lake Formation. For more information on admin privileges, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/lake-formation-permissions.html">Granting Lake Formation Permissions</a>.</p> <p>This API replaces the current list of data lake admins with the new list being passed. To add an admin, fetch the current list and add the new admin to that list and pass that list in this API.</p>',
      operationId: 'PutDataLakeSettings',
    },
  })
