import { Elysia } from 'elysia'
import {
  AssociateTrialComponentRequestSchema,
  AssociateTrialComponentResponseSchema,
  ExperimentEntityNameSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  TrialArnSchema,
  TrialComponentArnSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerAssociatetrialcomponentModel } from './model'

export const xAmzTargetSagemakerAssociatetrialcomponent = new Elysia()
  .model({
    AssociateTrialComponentRequest: AssociateTrialComponentRequestSchema,
    AssociateTrialComponentResponse: AssociateTrialComponentResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    TrialArn: TrialArnSchema,
    TrialComponentArn: TrialComponentArnSchema,
  })
  .post('/#X-Amz-Target=SageMaker.AssociateTrialComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerAssociatetrialcomponentModel.AssociateTrialComponentHeaders,
    body: 'AssociateTrialComponentRequest',
    response: {
      200: 'AssociateTrialComponentResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        'Associates a trial component with a trial. A trial component can be associated with multiple trials. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
      operationId: 'AssociateTrialComponent',
    },
  })
