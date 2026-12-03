import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  DescribeAccountResultSchema,
  DescribeAccountRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeAccountHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeAccount',
  describeRoute({
    operationId: 'DescribeAccount',
    description:
      'Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAccountResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('WorkspacesService.DescribeAccount'),
    }),
  ),
  validator('json', DescribeAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
