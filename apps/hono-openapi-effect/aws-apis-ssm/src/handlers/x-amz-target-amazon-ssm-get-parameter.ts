import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  ParameterNotFoundSchema,
  GetParameterResultSchema,
  GetParameterRequestSchema,
  InvalidKeyIdSchema,
  ParameterVersionNotFoundSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameter',
  describeRoute({
    operationId: 'GetParameter',
    description:
      '<p>Get information about a single parameter by specifying the parameter name.</p> <note> <p>To get information about more than one parameter at a time, use the <a>GetParameters</a> operation.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetParameterResultSchema)),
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
        description: 'InvalidKeyId',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidKeyIdSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonSSM.GetParameter'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetParameterRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
