import { Elysia, t } from 'elysia'
import {
  ApplicationAlreadyExistsExceptionSchema,
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  UpdateApplicationInputSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006UpdateapplicationModel } from './model'

export const xAmzTargetCodedeploy20141006Updateapplication = new Elysia()
  .model({
    ApplicationAlreadyExistsException: ApplicationAlreadyExistsExceptionSchema,
    ApplicationDoesNotExistException: ApplicationDoesNotExistExceptionSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    UpdateApplicationInput: UpdateApplicationInputSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.UpdateApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006UpdateapplicationModel.UpdateApplicationHeaders,
    body: 'UpdateApplicationInput',
    response: {
      200: t.Void(),
      480: 'ApplicationNameRequiredException',
      481: 'InvalidApplicationNameException',
      482: 'ApplicationAlreadyExistsException',
      483: 'ApplicationDoesNotExistException',
    },
    detail: {
      tags: [],
      description: 'Changes the name of an application.',
      operationId: 'UpdateApplication',
    },
  })
