import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  JobNotFoundExceptionSchema,
  InvalidClientTokenExceptionSchema,
  GetThirdPartyJobDetailsOutputSchema,
  GetThirdPartyJobDetailsInputSchema,
  InvalidJobExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709GetThirdPartyJobDetailsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails',
  describeRoute({
    operationId: 'GetThirdPartyJobDetails',
    description:
      '<p>Requests the details of a job for a third party action. Used for partner actions only.</p> <important> <p>When this API is called, CodePipeline returns temporary credentials for the S3 bucket used to store artifacts for the pipeline, if the action requires access to that S3 bucket for input or output artifacts. This API also returns any secret values defined for the action.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetThirdPartyJobDetailsOutputSchema) } },
      },
      '480': {
        description: 'JobNotFoundException',
        content: { 'application/json': { schema: resolver(JobNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidClientTokenException',
        content: { 'application/json': { schema: resolver(InvalidClientTokenExceptionSchema) } },
      },
      '483': {
        description: 'InvalidJobException',
        content: { 'application/json': { schema: resolver(InvalidJobExceptionSchema) } },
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
      'x-amz-target': "'CodePipeline_20150709.GetThirdPartyJobDetails'",
    }),
  ),
  validator('json', GetThirdPartyJobDetailsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
