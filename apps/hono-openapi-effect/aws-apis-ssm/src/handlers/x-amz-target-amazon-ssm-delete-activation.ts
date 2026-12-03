import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  TooManyUpdatesSchema,
  DeleteActivationResultSchema,
  DeleteActivationRequestSchema,
  InvalidActivationIdSchema,
  InvalidActivationSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteActivationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteActivation',
  describeRoute({
    operationId: 'DeleteActivation',
    description:
      "Deletes an activation. You aren't required to delete an activation. If you delete an activation, you can no longer use it to register additional managed nodes. Deleting an activation doesn't de-register managed nodes. You must manually de-register managed nodes.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteActivationResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidActivationId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidActivationIdSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidActivation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidActivationSchema)),
          },
        },
      },
      '482': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyUpdates',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TooManyUpdatesSchema)) },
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
        'x-amz-target': Schema.Literal('AmazonSSM.DeleteActivation'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteActivationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
