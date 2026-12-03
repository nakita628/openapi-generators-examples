import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'TrentService.ListKeys'",
    }),
  ),
  validator('json', ListKeysRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
