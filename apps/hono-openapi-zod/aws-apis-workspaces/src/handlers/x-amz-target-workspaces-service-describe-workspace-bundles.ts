import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValuesExceptionSchema,
  DescribeWorkspaceBundlesResultSchema,
  DescribeWorkspaceBundlesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
  describeRoute({
    operationId: 'DescribeWorkspaceBundles',
    description:
      '<p>Retrieves a list that describes the available WorkSpace bundles.</p> <p>You can filter the results using either bundle ID or owner, but not both.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeWorkspaceBundlesResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterValuesException',
        content: {
          'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
        },
      },
    },
  }),
  validator('query', z.object({ NextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('WorkspacesService.DescribeWorkspaceBundles'),
    }),
  ),
  validator('json', DescribeWorkspaceBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
