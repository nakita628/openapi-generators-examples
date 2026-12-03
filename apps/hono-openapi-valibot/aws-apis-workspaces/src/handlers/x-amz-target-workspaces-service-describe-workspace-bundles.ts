import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ NextToken: v.string() }))),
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
      'x-amz-target': v.literal('WorkspacesService.DescribeWorkspaceBundles'),
    }),
  ),
  validator('json', DescribeWorkspaceBundlesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
