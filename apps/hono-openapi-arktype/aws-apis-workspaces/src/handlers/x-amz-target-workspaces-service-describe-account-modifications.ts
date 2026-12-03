import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DescribeAccountModifications'",
    }),
  ),
  validator('json', DescribeAccountModificationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
