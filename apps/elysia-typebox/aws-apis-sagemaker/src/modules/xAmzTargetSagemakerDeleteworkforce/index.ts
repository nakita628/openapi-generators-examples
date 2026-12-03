import { Elysia } from 'elysia'
import {
  DeleteWorkforceRequestSchema,
  DeleteWorkforceResponseSchema,
  WorkforceNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteworkforceModel } from './model'

export const xAmzTargetSagemakerDeleteworkforce = new Elysia()
  .model({
    DeleteWorkforceRequest: DeleteWorkforceRequestSchema,
    DeleteWorkforceResponse: DeleteWorkforceResponseSchema,
    WorkforceName: WorkforceNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteWorkforce', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteworkforceModel.DeleteWorkforceHeaders,
    body: 'DeleteWorkforceRequest',
    response: { 200: 'DeleteWorkforceResponse' },
    detail: {
      tags: [],
      description:
        '<p>Use this operation to delete a workforce.</p> <p>If you want to create a new workforce in an Amazon Web Services Region where a workforce already exists, use this operation to delete the existing workforce and then use <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateWorkforce.html">CreateWorkforce</a> to create a new workforce.</p> <important> <p>If a private workforce contains one or more work teams, you must use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DeleteWorkteam.html">DeleteWorkteam</a> operation to delete all work teams before you delete the workforce. If you try to delete a workforce that contains one or more work teams, you will recieve a <code>ResourceInUse</code> error.</p> </important>',
      operationId: 'DeleteWorkforce',
    },
  })
