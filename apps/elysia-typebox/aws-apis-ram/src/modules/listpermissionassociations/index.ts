import { Elysia } from 'elysia'
import {
  AssociatedPermissionSchema,
  AssociatedPermissionListSchema,
  BooleanSchema,
  DateTimeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListPermissionAssociationsResponseSchema,
  MalformedArnExceptionSchema,
  PermissionFeatureSetSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { ListpermissionassociationsModel } from './model'

export const listpermissionassociations = new Elysia()
  .model({
    AssociatedPermission: AssociatedPermissionSchema,
    AssociatedPermissionList: AssociatedPermissionListSchema,
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListPermissionAssociationsResponse: ListPermissionAssociationsResponseSchema,
    MalformedArnException: MalformedArnExceptionSchema,
    PermissionFeatureSet: PermissionFeatureSetSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/listpermissionassociations', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListpermissionassociationsModel.ListPermissionAssociationsQuery,
    headers: ListpermissionassociationsModel.ListPermissionAssociationsHeaders,
    body: ListpermissionassociationsModel.ListPermissionAssociationsBody,
    response: {
      200: 'ListPermissionAssociationsResponse',
      480: 'InvalidParameterException',
      481: 'MalformedArnException',
      482: 'InvalidNextTokenException',
      483: 'ServerInternalException',
      484: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Lists information about the managed permission and its associations to any resource shares that use this managed permission. This lets you see which resource shares use which versions of the specified managed permission.',
      operationId: 'ListPermissionAssociations',
    },
  })
