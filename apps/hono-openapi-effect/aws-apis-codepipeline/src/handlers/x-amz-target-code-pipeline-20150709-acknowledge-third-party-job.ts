import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  InvalidNonceExceptionSchema,
  JobNotFoundExceptionSchema,
  AcknowledgeThirdPartyJobOutputSchema,
  AcknowledgeThirdPartyJobInputSchema,
  InvalidClientTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
  describeRoute({
    operationId: 'AcknowledgeThirdPartyJob',
    description:
      'Confirms a job worker has received the specified job. Used for partner actions only.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AcknowledgeThirdPartyJobOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidNonceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNonceExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'JobNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(JobNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.AcknowledgeThirdPartyJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AcknowledgeThirdPartyJobInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
