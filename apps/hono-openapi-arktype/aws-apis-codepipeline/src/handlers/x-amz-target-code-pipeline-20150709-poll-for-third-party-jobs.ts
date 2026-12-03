import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ActionTypeNotFoundExceptionSchema,
  PollForThirdPartyJobsOutputSchema,
  PollForThirdPartyJobsInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PollForThirdPartyJobsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs',
  describeRoute({
    operationId: 'PollForThirdPartyJobs',
    description:
      '<p>Determines whether there are any third party jobs for a job worker to act on. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PollForThirdPartyJobsOutputSchema) } },
      },
      '480': {
        description: 'ActionTypeNotFoundException',
        content: { 'application/json': { schema: resolver(ActionTypeNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.PollForThirdPartyJobs'",
    }),
  ),
  validator('json', PollForThirdPartyJobsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
