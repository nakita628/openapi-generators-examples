import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DeregisterPatchBaselineForPatchGroupResultSchema,
  DeregisterPatchBaselineForPatchGroupRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeregisterPatchBaselineForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterPatchBaselineForPatchGroup',
  describeRoute({
    operationId: 'DeregisterPatchBaselineForPatchGroup',
    description: 'Removes a patch group from a patch baseline.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DeregisterPatchBaselineForPatchGroupResultSchema),
          },
        },
      },
      '480': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DeregisterPatchBaselineForPatchGroup'),
    }),
  ),
  validator('json', DeregisterPatchBaselineForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
