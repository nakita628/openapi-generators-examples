import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidNextTokenExceptionSchema,
  ListApplicationsOutputSchema,
  ListApplicationsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplications',
  describeRoute({
    operationId: 'ListApplications',
    description:
      'Lists the applications registered with the IAM user or Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListApplicationsOutputSchema) } },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('CodeDeploy_20141006.ListApplications'),
    }),
  ),
  validator('json', ListApplicationsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
