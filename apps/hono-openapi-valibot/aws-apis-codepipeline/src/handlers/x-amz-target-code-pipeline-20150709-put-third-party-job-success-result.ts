import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  JobNotFoundExceptionSchema,
  InvalidClientTokenExceptionSchema,
  InvalidJobStateExceptionSchema,
  PutThirdPartyJobSuccessResultInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
  describeRoute({
    operationId: 'PutThirdPartyJobSuccessResult',
    description:
      'Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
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
        description: 'InvalidClientTokenException',
        content: { 'application/json': { schema: resolver(InvalidClientTokenExceptionSchema) } },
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
      'x-amz-target': v.literal('CodePipeline_20150709.PutThirdPartyJobSuccessResult'),
    }),
  ),
  validator('json', PutThirdPartyJobSuccessResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
