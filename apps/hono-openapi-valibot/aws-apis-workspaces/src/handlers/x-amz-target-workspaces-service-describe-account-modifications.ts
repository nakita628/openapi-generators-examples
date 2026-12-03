import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  DescribeAccountModificationsResultSchema,
  DescribeAccountModificationsRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceDescribeAccountModificationsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
  describeRoute({
    operationId: 'DescribeAccountModifications',
    description:
      'Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeAccountModificationsResultSchema) },
        },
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
      'x-amz-target': v.literal('WorkspacesService.DescribeAccountModifications'),
    }),
  ),
  validator('json', DescribeAccountModificationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
