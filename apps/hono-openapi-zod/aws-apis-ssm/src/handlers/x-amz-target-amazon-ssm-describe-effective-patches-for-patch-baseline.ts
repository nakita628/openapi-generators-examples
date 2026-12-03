import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  DescribeEffectivePatchesForPatchBaselineResultSchema,
  DescribeEffectivePatchesForPatchBaselineRequestSchema,
  UnsupportedOperatingSystemSchema,
} from '../components'

export const xAmzTargetAmazonSsmDescribeEffectivePatchesForPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeEffectivePatchesForPatchBaseline',
  describeRoute({
    operationId: 'DescribeEffectivePatchesForPatchBaseline',
    description:
      'Retrieves the current effective patches (the patch and the approval state) for the specified patch baseline. Applies to patch baselines for Windows only.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribeEffectivePatchesForPatchBaselineResultSchema),
          },
        },
      },
      '480': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '481': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedOperatingSystem',
        content: { 'application/json': { schema: resolver(UnsupportedOperatingSystemSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AmazonSSM.DescribeEffectivePatchesForPatchBaseline'),
    }),
  ),
  validator('json', DescribeEffectivePatchesForPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
