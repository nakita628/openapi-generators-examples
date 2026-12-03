import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  DeleteParametersResultSchema,
  DeleteParametersRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameters',
  describeRoute({
    operationId: 'DeleteParameters',
    description:
      'Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteParametersResultSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeleteParameters'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteParametersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
