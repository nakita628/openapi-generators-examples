import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DependencyTimeoutExceptionSchema,
  KMSInternalExceptionSchema,
  InvalidMarkerExceptionSchema,
  ListKeysResponseSchema,
  ListKeysRequestSchema,
} from '../components'

export const xAmzTargetTrentServiceListKeysHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ListKeys',
  describeRoute({
    operationId: 'ListKeys',
    description:
      '<p>Gets a list of all KMS keys in the caller\'s Amazon Web Services account and Region.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListKeys</a> (IAM policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateKey</a> </p> </li> <li> <p> <a>DescribeKey</a> </p> </li> <li> <p> <a>ListAliases</a> </p> </li> <li> <p> <a>ListResourceTags</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListKeysResponseSchema) } },
      },
      '480': {
        description: 'DependencyTimeoutException',
        content: { 'application/json': { schema: resolver(DependencyTimeoutExceptionSchema) } },
      },
      '481': {
        description: 'KMSInternalException',
        content: { 'application/json': { schema: resolver(KMSInternalExceptionSchema) } },
      },
      '482': {
        description: 'InvalidMarkerException',
        content: { 'application/json': { schema: resolver(InvalidMarkerExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ Limit: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('TrentService.ListKeys'),
    }),
  ),
  validator('json', ListKeysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
