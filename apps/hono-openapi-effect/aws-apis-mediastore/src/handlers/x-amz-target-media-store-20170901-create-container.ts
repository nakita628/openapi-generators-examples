import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CreateContainerOutputSchema,
  CreateContainerInputSchema,
  ContainerInUseExceptionSchema,
  LimitExceededExceptionSchema,
  InternalServerErrorSchema,
} from '../components'

export const xAmzTargetMediaStore20170901CreateContainerHandler = new Hono().post(
  '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
  describeRoute({
    operationId: 'CreateContainer',
    description:
      'Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateContainerOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ContainerInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ContainerInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Schema.Literal('MediaStore_20170901.CreateContainer'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateContainerInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
