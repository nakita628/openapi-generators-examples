import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeletePatchBaseline'",
    }),
  ),
  validator('json', DeletePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
