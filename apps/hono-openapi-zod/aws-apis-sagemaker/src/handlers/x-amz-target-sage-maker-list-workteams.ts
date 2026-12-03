import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListWorkteamsResponseSchema, ListWorkteamsRequestSchema } from '../components'

export const xAmzTargetSageMakerListWorkteamsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListWorkteams',
  describeRoute({
    operationId: 'ListWorkteams',
    description:
      'Gets a list of private work teams that you have defined in a region. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListWorkteamsResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.ListWorkteams'),
    }),
  ),
  validator('json', ListWorkteamsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
