import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidArnSchema,
  DescribeActivityOutputSchema,
  DescribeActivityInputSchema,
  ActivityDoesNotExistSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsDescribeActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DescribeActivity',
  describeRoute({
    operationId: 'DescribeActivity',
    description:
      '<p>Describes an activity.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeActivityOutputSchema) } },
      },
      '480': {
        description: 'ActivityDoesNotExist',
        content: { 'application/json': { schema: resolver(ActivityDoesNotExistSchema) } },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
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
      'x-amz-target': v.literal('AWSStepFunctions.DescribeActivity'),
    }),
  ),
  validator('json', DescribeActivityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
