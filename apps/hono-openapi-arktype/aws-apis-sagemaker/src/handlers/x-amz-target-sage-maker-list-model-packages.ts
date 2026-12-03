import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListModelPackagesOutputSchema, ListModelPackagesInputSchema } from '../components'

export const xAmzTargetSageMakerListModelPackagesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelPackages',
  describeRoute({
    operationId: 'ListModelPackages',
    description: 'Lists the model packages that have been created.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListModelPackagesOutputSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'SageMaker.ListModelPackages'",
    }),
  ),
  validator('json', ListModelPackagesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
