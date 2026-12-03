import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.DescribeEffectivePatchesForPatchBaseline'",
    }),
  ),
  validator('json', DescribeEffectivePatchesForPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
