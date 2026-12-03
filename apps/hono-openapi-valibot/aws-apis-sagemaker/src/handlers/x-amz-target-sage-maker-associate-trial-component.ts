import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  AssociateTrialComponentResponseSchema,
  AssociateTrialComponentRequestSchema,
} from '../components'

export const xAmzTargetSageMakerAssociateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.AssociateTrialComponent',
  describeRoute({
    operationId: 'AssociateTrialComponent',
    description:
      'Associates a trial component with a trial. A trial component can be associated with multiple trials. To disassociate a trial component from a trial, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DisassociateTrialComponent.html">DisassociateTrialComponent</a> API.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateTrialComponentResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.AssociateTrialComponent'),
    }),
  ),
  validator('json', AssociateTrialComponentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
