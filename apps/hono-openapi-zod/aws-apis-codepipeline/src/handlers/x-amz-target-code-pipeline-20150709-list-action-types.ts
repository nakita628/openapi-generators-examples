import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListActionTypesOutputSchema,
  ListActionTypesInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709ListActionTypesHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
  describeRoute({
    operationId: 'ListActionTypes',
    description: 'Gets a summary of all CodePipeline action types associated with your account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListActionTypesOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', z.object({ nextToken: z.string().exactOptional() })),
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
      'x-amz-target': z.literal('CodePipeline_20150709.ListActionTypes'),
    }),
  ),
  validator('json', ListActionTypesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
