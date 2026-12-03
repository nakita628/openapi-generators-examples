import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopBuildOutputSchema,
  StopBuildInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006StopBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StopBuild',
  describeRoute({
    operationId: 'StopBuild',
    description: 'Attempts to stop running a build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopBuildOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeBuild_20161006.StopBuild'),
    }),
  ),
  validator('json', StopBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
