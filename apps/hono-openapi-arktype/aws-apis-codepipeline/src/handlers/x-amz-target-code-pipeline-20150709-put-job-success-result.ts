import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.PutJobSuccessResult'",
    }),
  ),
  validator('json', PutJobSuccessResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
