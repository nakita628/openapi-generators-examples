import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DeletePatchBaselineResultSchema,
  DeletePatchBaselineRequestSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeletePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeletePatchBaseline',
  describeRoute({
    operationId: 'DeletePatchBaseline',
    description: 'Deletes a patch baseline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeletePatchBaselineResultSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('AmazonSSM.DeletePatchBaseline'),
    }),
  ),
  validator('json', DeletePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
