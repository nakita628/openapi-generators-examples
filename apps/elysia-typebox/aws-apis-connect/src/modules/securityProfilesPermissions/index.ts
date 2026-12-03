import { Elysia } from 'elysia'
import {
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListSecurityProfilePermissionsResponseSchema,
  NextTokenSchema,
  PermissionsListSchema,
  ResourceNotFoundExceptionSchema,
  SecurityProfilePermissionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { SecurityProfilesPermissionsModel } from './model'

export const securityProfilesPermissions = new Elysia()
  .model({
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListSecurityProfilePermissionsResponse: ListSecurityProfilePermissionsResponseSchema,
    NextToken: NextTokenSchema,
    PermissionsList: PermissionsListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityProfilePermission: SecurityProfilePermissionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get(
    '/security-profiles-permissions/:InstanceId/:SecurityProfileId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: SecurityProfilesPermissionsModel.ListSecurityProfilePermissionsParams,
      query: SecurityProfilesPermissionsModel.ListSecurityProfilePermissionsQuery,
      headers: SecurityProfilesPermissionsModel.ListSecurityProfilePermissionsHeaders,
      response: {
        200: 'ListSecurityProfilePermissionsResponse',
        480: 'InvalidRequestException',
        481: 'InvalidParameterException',
        482: 'ResourceNotFoundException',
        483: 'ThrottlingException',
        484: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the permissions granted to a security profile.</p>',
        operationId: 'ListSecurityProfilePermissions',
      },
    },
  )
