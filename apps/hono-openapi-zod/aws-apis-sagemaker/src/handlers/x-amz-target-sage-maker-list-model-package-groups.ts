import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.ListModelPackageGroups'),
    }),
  ),
  validator('json', ListModelPackageGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
