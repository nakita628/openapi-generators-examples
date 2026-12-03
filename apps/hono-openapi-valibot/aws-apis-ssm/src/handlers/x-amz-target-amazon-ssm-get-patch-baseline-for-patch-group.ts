import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  GetPatchBaselineForPatchGroupResultSchema,
  GetPatchBaselineForPatchGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetPatchBaselineForPatchGroup',
  describeRoute({
    operationId: 'GetPatchBaselineForPatchGroup',
    description: 'Retrieves the patch baseline that should be used for the specified patch group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetPatchBaselineForPatchGroupResultSchema) },
        },
      },
      '480': {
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
      'x-amz-target': v.literal('AmazonSSM.GetPatchBaselineForPatchGroup'),
    }),
  ),
  validator('json', GetPatchBaselineForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
