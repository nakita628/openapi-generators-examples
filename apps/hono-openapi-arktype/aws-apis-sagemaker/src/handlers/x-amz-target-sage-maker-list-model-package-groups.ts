import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListModelPackageGroupsOutputSchema,
  ListModelPackageGroupsInputSchema,
} from '../components'

export const xAmzTargetSageMakerListModelPackageGroupsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelPackageGroups',
  describeRoute({
    operationId: 'ListModelPackageGroups',
    description: 'Gets a list of the model groups in your Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListModelPackageGroupsOutputSchema) } },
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
      'x-amz-target': "'SageMaker.ListModelPackageGroups'",
    }),
  ),
  validator('json', ListModelPackageGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
