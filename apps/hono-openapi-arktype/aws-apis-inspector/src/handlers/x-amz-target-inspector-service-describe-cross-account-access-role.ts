import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalExceptionSchema,
  DescribeCrossAccountAccessRoleResponseSchema,
} from '../components'

export const xAmzTargetInspectorServiceDescribeCrossAccountAccessRoleHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeCrossAccountAccessRole',
  describeRoute({
    operationId: 'DescribeCrossAccountAccessRole',
    description: 'Describes the IAM role that enables Amazon Inspector to access your AWS account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeCrossAccountAccessRoleResponseSchema) },
        },
      },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'InspectorService.DescribeCrossAccountAccessRole'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
