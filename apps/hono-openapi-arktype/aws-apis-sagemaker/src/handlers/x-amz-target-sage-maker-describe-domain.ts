import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeDomainResponseSchema,
  DescribeDomainRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeDomainHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeDomain',
  describeRoute({
    operationId: 'DescribeDomain',
    description: 'The description of the domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDomainResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeDomain'",
    }),
  ),
  validator('json', DescribeDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
