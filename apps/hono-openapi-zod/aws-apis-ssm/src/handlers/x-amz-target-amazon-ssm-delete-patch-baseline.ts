import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DeletePatchBaseline'),
    }),
  ),
  validator('json', DeletePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
