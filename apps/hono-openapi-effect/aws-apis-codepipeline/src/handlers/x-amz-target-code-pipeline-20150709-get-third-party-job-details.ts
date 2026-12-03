import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetThirdPartyJobDetailsOutputSchema)),
          },
        },
      },
      '480': {
        description: 'JobNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(JobNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidClientTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidClientTokenExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidJobException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidJobExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.GetThirdPartyJobDetails'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetThirdPartyJobDetailsInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
