import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  JobNotFoundExceptionSchema,
  InvalidJobStateExceptionSchema,
  PutJobSuccessResultInputSchema,
  OutputVariablesSizeExceededExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutJobSuccessResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult',
  describeRoute({
    operationId: 'PutJobSuccessResult',
    description:
      'Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only.',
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
      '483': {
        description: 'OutputVariablesSizeExceededException',
        content: {
          'application/json': { schema: resolver(OutputVariablesSizeExceededExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodePipeline_20150709.PutJobSuccessResult'),
    }),
  ),
  validator('json', PutJobSuccessResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
