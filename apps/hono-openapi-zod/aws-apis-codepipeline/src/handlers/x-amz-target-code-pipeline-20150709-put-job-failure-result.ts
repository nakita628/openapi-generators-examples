import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  JobNotFoundExceptionSchema,
  PutJobFailureResultInputSchema,
  InvalidJobStateExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutJobFailureResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult',
  describeRoute({
    operationId: 'PutJobFailureResult',
    description:
      'Represents the failure of a job as returned to the pipeline by a job worker. Used for custom actions only.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'JobNotFoundException',
        content: { 'application/json': { schema: resolver(JobNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InvalidJobStateException',
        content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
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
      'x-amz-target': z.literal('CodePipeline_20150709.PutJobFailureResult'),
    }),
  ),
  validator('json', PutJobFailureResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
