import { Elysia } from 'elysia'
import {
  BoxedBooleanSchema,
  DeleteWorkGroupInputSchema,
  DeleteWorkGroupOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaDeleteworkgroupModel } from './model'

export const xAmzTargetAmazonathenaDeleteworkgroup = new Elysia()
  .model({
    BoxedBoolean: BoxedBooleanSchema,
    DeleteWorkGroupInput: DeleteWorkGroupInputSchema,
    DeleteWorkGroupOutput: DeleteWorkGroupOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.DeleteWorkGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaDeleteworkgroupModel.DeleteWorkGroupHeaders,
    body: 'DeleteWorkGroupInput',
    response: {
      200: 'DeleteWorkGroupOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.',
      operationId: 'DeleteWorkGroup',
    },
  })
