import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.PutThirdPartyJobSuccessResult'),
    }),
  ),
  validator('json', PutThirdPartyJobSuccessResultInputSchema),
  (c) => { throw new Error('Not implemented') },
)
