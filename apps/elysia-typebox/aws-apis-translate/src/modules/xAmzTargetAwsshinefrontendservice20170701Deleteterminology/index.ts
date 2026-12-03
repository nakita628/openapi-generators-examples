import { Elysia, t } from 'elysia'
import {
  DeleteTerminologyRequestSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshinefrontendservice20170701DeleteterminologyModel } from './model'

export const xAmzTargetAwsshinefrontendservice20170701Deleteterminology = new Elysia()
  .model({
    DeleteTerminologyRequest: DeleteTerminologyRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsshinefrontendservice20170701DeleteterminologyModel.DeleteTerminologyHeaders,
      body: 'DeleteTerminologyRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'TooManyRequestsException',
        482: 'InvalidParameterValueException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'A synchronous action that deletes a custom terminology.',
        operationId: 'DeleteTerminology',
      },
    },
  )
