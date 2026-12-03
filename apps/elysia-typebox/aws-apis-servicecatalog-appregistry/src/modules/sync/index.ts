import { Elysia } from 'elysia'
import {
  ApplicationArnSchema,
  ArnSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SyncActionSchema,
  SyncResourceResponseSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { SyncModel } from './model'

export const sync = new Elysia()
  .model({
    ApplicationArn: ApplicationArnSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SyncAction: SyncActionSchema,
    SyncResourceResponse: SyncResourceResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/sync/:resourceType/:resource', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SyncModel.SyncResourceParams,
    headers: SyncModel.SyncResourceHeaders,
    response: {
      200: 'SyncResourceResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'ConflictException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Syncs the resource with current AppRegistry records.</p> <p>Specifically, the resource’s AppRegistry system tags sync with its associated application. We remove the resource's AppRegistry system tags if it does not associate with the application. The caller must have permissions to read and update the resource.</p>",
      operationId: 'SyncResource',
    },
  })
