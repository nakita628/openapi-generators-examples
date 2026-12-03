import { Elysia, t } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  DeleteApplicationInputSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidRoleExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006DeleteapplicationModel } from './model'

export const xAmzTargetCodedeploy20141006Deleteapplication = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    DeleteApplicationInput: DeleteApplicationInputSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.DeleteApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006DeleteapplicationModel.DeleteApplicationHeaders,
    body: 'DeleteApplicationInput',
    response: {
      200: t.Void(),
      480: 'ApplicationNameRequiredException',
      481: 'InvalidApplicationNameException',
      482: 'InvalidRoleException',
    },
    detail: { tags: [], description: 'Deletes an application.', operationId: 'DeleteApplication' },
  })
