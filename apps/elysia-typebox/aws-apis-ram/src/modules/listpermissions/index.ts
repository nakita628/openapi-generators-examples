import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListPermissionsResponseSchema,
  OperationNotPermittedExceptionSchema,
  PermissionFeatureSetSchema,
  PermissionTypeSchema,
  ResourceSharePermissionListSchema,
  ResourceSharePermissionSummarySchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { ListpermissionsModel } from './model'

export const listpermissions = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListPermissionsResponse: ListPermissionsResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PermissionFeatureSet: PermissionFeatureSetSchema,
    PermissionType: PermissionTypeSchema,
    ResourceSharePermissionList: ResourceSharePermissionListSchema,
    ResourceSharePermissionSummary: ResourceSharePermissionSummarySchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/listpermissions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListpermissionsModel.ListPermissionsQuery,
    headers: ListpermissionsModel.ListPermissionsHeaders,
    body: ListpermissionsModel.ListPermissionsBody,
    response: {
      200: 'ListPermissionsResponse',
      480: 'InvalidParameterException',
      481: 'InvalidNextTokenException',
      482: 'ServerInternalException',
      483: 'ServiceUnavailableException',
      484: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a list of available RAM permissions that you can use for the supported resource types. ',
      operationId: 'ListPermissions',
    },
  })
