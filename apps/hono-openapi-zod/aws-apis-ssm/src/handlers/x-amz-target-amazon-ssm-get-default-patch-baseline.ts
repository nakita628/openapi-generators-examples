import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  GetDefaultPatchBaselineResultSchema,
  GetDefaultPatchBaselineRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetDefaultPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDefaultPatchBaseline',
  describeRoute({
    operationId: 'GetDefaultPatchBaseline',
    description:
      "<p>Retrieves the default patch baseline. Amazon Web Services Systems Manager supports creating multiple default patch baselines. For example, you can create a default patch baseline for each operating system.</p> <p>If you don't specify an operating system value, the default patch baseline for Windows is returned.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDefaultPatchBaselineResultSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('AmazonSSM.GetDefaultPatchBaseline'),
    }),
  ),
  validator('json', GetDefaultPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
