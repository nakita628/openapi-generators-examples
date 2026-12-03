import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DeleteWorkGroupOutputSchema,
  DeleteWorkGroupInputSchema,
} from '../components'

export const xAmzTargetAmazonAthenaDeleteWorkGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteWorkGroup',
  describeRoute({
    operationId: 'DeleteWorkGroup',
    description:
      'Deletes the workgroup with the specified name. The primary workgroup cannot be deleted.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteWorkGroupOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AmazonAthena.DeleteWorkGroup'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteWorkGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
