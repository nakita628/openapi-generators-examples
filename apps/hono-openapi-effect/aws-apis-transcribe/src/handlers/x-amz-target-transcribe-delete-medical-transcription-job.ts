import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  DeleteMedicalTranscriptionJobRequestSchema,
} from '../components'

export const xAmzTargetTranscribeDeleteMedicalTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
  describeRoute({
    operationId: 'DeleteMedicalTranscriptionJob',
    description:
      'Deletes a medical transcription job. To use this operation, specify the name of the job you want to delete using <code>MedicalTranscriptionJobName</code>. Job names are case sensitive.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BadRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalFailureException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalFailureExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Transcribe.DeleteMedicalTranscriptionJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteMedicalTranscriptionJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
