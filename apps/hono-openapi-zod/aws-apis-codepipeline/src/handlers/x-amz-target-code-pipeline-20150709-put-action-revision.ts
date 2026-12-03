import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  PipelineNotFoundExceptionSchema,
  StageNotFoundExceptionSchema,
  PutActionRevisionOutputSchema,
  PutActionRevisionInputSchema,
  ActionNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutActionRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
  describeRoute({
    operationId: 'PutActionRevision',
    description: 'Provides information to CodePipeline about new revisions to a source.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutActionRevisionOutputSchema) } },
      },
      '480': {
        description: 'PipelineNotFoundException',
        content: { 'application/json': { schema: resolver(PipelineNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'StageNotFoundException',
        content: { 'application/json': { schema: resolver(StageNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ActionNotFoundException',
        content: { 'application/json': { schema: resolver(ActionNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('CodePipeline_20150709.PutActionRevision'),
    }),
  ),
  validator('json', PutActionRevisionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
