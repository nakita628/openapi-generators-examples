import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  GetPatchBaselineResultSchema,
  GetPatchBaselineRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetPatchBaseline',
  describeRoute({
    operationId: 'GetPatchBaseline',
    description: 'Retrieves information about a patch baseline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetPatchBaselineResultSchema) } },
      },
      '480': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AmazonSSM.GetPatchBaseline'",
    }),
  ),
  validator('json', GetPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
