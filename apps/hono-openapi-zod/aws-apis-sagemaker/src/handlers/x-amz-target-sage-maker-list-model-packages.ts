import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      'x-amz-target': z.literal('SageMaker.ListModelPackages'),
    }),
  ),
  validator('json', ListModelPackagesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
