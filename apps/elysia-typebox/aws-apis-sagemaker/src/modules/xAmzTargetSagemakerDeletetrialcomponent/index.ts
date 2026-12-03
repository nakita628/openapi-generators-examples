import { Elysia } from 'elysia'
import {
  DeleteTrialComponentRequestSchema,
  DeleteTrialComponentResponseSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
  TrialComponentArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletetrialcomponentModel } from './model'

export const xAmzTargetSagemakerDeletetrialcomponent = new Elysia()
  .model({
    DeleteTrialComponentRequest: DeleteTrialComponentRequestSchema,
    DeleteTrialComponentResponse: DeleteTrialComponentResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TrialComponentArn: TrialComponentArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteTrialComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletetrialcomponentModel.DeleteTrialComponentHeaders,
    body: 'DeleteTrialComponentRequest',
    response: { 200: 'DeleteTrialComponentResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes the specified trial component. A trial component must be disassociated from all trials before the trial component can be deleted. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
      operationId: 'DeleteTrialComponent',
    },
  })
