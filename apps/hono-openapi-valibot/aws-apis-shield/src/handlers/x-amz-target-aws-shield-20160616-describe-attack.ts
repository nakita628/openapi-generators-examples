import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalErrorExceptionSchema,
  DescribeAttackResponseSchema,
  DescribeAttackRequestSchema,
  AccessDeniedExceptionSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DescribeAttackHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeAttack',
  describeRoute({
    operationId: 'DescribeAttack',
    description: 'Describes the details of a DDoS attack. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAttackResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('AWSShield_20160616.DescribeAttack'),
    }),
  ),
  validator('json', DescribeAttackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
