import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  ParameterNotFoundSchema,
  ParameterVersionNotFoundSchema,
  UnlabelParameterVersionResultSchema,
  UnlabelParameterVersionRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUnlabelParameterVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
  describeRoute({
    operationId: 'UnlabelParameterVersion',
    description: 'Remove a label or labels from a parameter.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnlabelParameterVersionResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
        },
      },
      '482': {
        description: 'ParameterNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterNotFoundSchema)),
          },
        },
      },
      '483': {
        description: 'ParameterVersionNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ParameterVersionNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.UnlabelParameterVersion'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UnlabelParameterVersionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
