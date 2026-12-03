import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  IdempotentParameterMismatchSchema,
  ResourceLimitExceededExceptionSchema,
  CreatePatchBaselineResultSchema,
  CreatePatchBaselineRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmCreatePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreatePatchBaseline',
  describeRoute({
    operationId: 'CreatePatchBaseline',
    description:
      '<p>Creates a patch baseline.</p> <note> <p>For information about valid key-value pairs in <code>PatchFilters</code> for each supported operating system type, see <a>PatchFilter</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreatePatchBaselineResultSchema) } },
      },
      '480': {
        description: 'IdempotentParameterMismatch',
        content: { 'application/json': { schema: resolver(IdempotentParameterMismatchSchema) } },
      },
      '481': {
        description: 'ResourceLimitExceededException',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.CreatePatchBaseline'),
    }),
  ),
  validator('json', CreatePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
