import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkspacesService.DescribeAccountModifications'),
    }),
  ),
  validator('json', DescribeAccountModificationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
