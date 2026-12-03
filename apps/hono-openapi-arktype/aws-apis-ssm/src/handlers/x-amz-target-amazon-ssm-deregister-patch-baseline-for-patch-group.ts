import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterPatchBaselineForPatchGroup'",
    }),
  ),
  validator('json', DeregisterPatchBaselineForPatchGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
