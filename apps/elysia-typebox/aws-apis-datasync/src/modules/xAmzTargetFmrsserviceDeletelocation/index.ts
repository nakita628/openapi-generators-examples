import { Elysia } from 'elysia'
import {
  DeleteLocationRequestSchema,
  DeleteLocationResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationArnSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDeletelocationModel } from './model'

export const xAmzTargetFmrsserviceDeletelocation = new Elysia()
  .model({
    DeleteLocationRequest: DeleteLocationRequestSchema,
    DeleteLocationResponse: DeleteLocationResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationArn: LocationArnSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DeleteLocation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDeletelocationModel.DeleteLocationHeaders,
    body: 'DeleteLocationRequest',
    response: {
      200: 'DeleteLocationResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description: 'Deletes the configuration of a location used by DataSync. ',
      operationId: 'DeleteLocation',
    },
  })
