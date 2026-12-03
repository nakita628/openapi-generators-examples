import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidKeyIdSchema,
  GetParametersResultSchema,
  GetParametersRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameters',
  describeRoute({
    operationId: 'GetParameters',
    description:
      '<p>Get information about one or more parameters by specifying multiple parameter names.</p> <note> <p>To get information about a single parameter, you can use the <a>GetParameter</a> operation instead.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetParametersResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidKeyId',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidKeyIdSchema)) },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetParameters'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetParametersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
