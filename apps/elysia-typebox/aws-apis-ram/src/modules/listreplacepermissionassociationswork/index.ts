import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListReplacePermissionAssociationsWorkResponseSchema,
  ReplacePermissionAssociationsWorkSchema,
  ReplacePermissionAssociationsWorkListSchema,
  ReplacePermissionAssociationsWorkStatusSchema,
  ServerInternalExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { ListreplacepermissionassociationsworkModel } from './model'

export const listreplacepermissionassociationswork = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListReplacePermissionAssociationsWorkResponse:
      ListReplacePermissionAssociationsWorkResponseSchema,
    ReplacePermissionAssociationsWork: ReplacePermissionAssociationsWorkSchema,
    ReplacePermissionAssociationsWorkList: ReplacePermissionAssociationsWorkListSchema,
    ReplacePermissionAssociationsWorkStatus: ReplacePermissionAssociationsWorkStatusSchema,
    ServerInternalException: ServerInternalExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
  })
  .post('/listreplacepermissionassociationswork', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListreplacepermissionassociationsworkModel.ListReplacePermissionAssociationsWorkQuery,
    headers:
      ListreplacepermissionassociationsworkModel.ListReplacePermissionAssociationsWorkHeaders,
    body: ListreplacepermissionassociationsworkModel.ListReplacePermissionAssociationsWorkBody,
    response: {
      200: 'ListReplacePermissionAssociationsWorkResponse',
      480: 'ServerInternalException',
      481: 'ServiceUnavailableException',
      482: 'InvalidNextTokenException',
      483: 'InvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the current status of the asynchronous tasks performed by RAM when you perform the <a>ReplacePermissionAssociationsWork</a> operation.',
      operationId: 'ListReplacePermissionAssociationsWork',
    },
  })
