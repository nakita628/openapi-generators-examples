import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DeleteTrialComponentResponseSchema,
  DeleteTrialComponentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDeleteTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteTrialComponent',
  describeRoute({
    operationId: 'DeleteTrialComponent',
    description:
      'Deletes the specified trial component. A trial component must be disassociated from all trials before the trial component can be deleted. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTrialComponentResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteTrialComponent'",
    }),
  ),
  validator('json', DeleteTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
