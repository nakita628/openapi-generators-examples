import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  GetPermissionResponseSchema,
  InvalidParameterExceptionSchema,
  MalformedArnExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PermissionFeatureSetSchema,
  PermissionStatusSchema,
  PermissionTypeSchema,
  ResourceSharePermissionDetailSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UnknownResourceExceptionSchema,
} from '../../components/schemas'
import { GetpermissionModel } from './model'

export const getpermission = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    GetPermissionResponse: GetPermissionResponseSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PermissionFeatureSet: PermissionFeatureSetSchema,
    PermissionStatus: PermissionStatusSchema,
    PermissionType: PermissionTypeSchema,
    ResourceSharePermissionDetail: ResourceSharePermissionDetailSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UnknownResourceException: UnknownResourceExceptionSchema,
  })
  .post('/getpermission', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetpermissionModel.GetPermissionHeaders,
    body: GetpermissionModel.GetPermissionBody,
    response: {
      200: 'GetPermissionResponse',
      480: 'InvalidParameterException',
      481: 'MalformedArnException',
      482: 'UnknownResourceException',
      483: 'ServerInternalException',
      484: 'ServiceUnavailableException',
      485: 'OperationNotPermittedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the contents of a managed permission in JSON format.',
      operationId: 'GetPermission',
    },
  })
