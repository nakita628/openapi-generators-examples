import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('InspectorService.DescribeCrossAccountAccessRole'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
