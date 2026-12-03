import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'JobNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(JobNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidJobStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidJobStateExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidClientTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodePipeline_20150709.PutThirdPartyJobSuccessResult'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutThirdPartyJobSuccessResultInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
