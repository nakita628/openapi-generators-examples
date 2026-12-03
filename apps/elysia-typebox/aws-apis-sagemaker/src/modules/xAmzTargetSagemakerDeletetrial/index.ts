import { Elysia } from 'elysia'
import {
  DeleteTrialRequestSchema,
  DeleteTrialResponseSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
  TrialArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletetrialModel } from './model'

export const xAmzTargetSagemakerDeletetrial = new Elysia()
  .model({
    DeleteTrialRequest: DeleteTrialRequestSchema,
    DeleteTrialResponse: DeleteTrialResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TrialArn: TrialArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteTrial', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletetrialModel.DeleteTrialHeaders,
    body: 'DeleteTrialRequest',
    response: { 200: 'DeleteTrialResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes the specified trial. All trial components that make up the trial must be deleted first. Use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrialComponent.html">DescribeTrialComponent</a> API to get the list of trial components.',
      operationId: 'DeleteTrial',
    },
  })
