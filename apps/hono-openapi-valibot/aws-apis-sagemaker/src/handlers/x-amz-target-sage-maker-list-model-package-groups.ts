import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListModelPackageGroups'),
    }),
  ),
  validator('json', ListModelPackageGroupsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
