import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  DescribeCodeCoveragesOutputSchema,
  DescribeCodeCoveragesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DescribeCodeCoveragesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DescribeCodeCoverages',
  describeRoute({
    operationId: 'DescribeCodeCoverages',
    description: 'Retrieves one or more code coverage reports.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeCodeCoveragesOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('CodeBuild_20161006.DescribeCodeCoverages'),
    }),
  ),
  validator('json', DescribeCodeCoveragesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
