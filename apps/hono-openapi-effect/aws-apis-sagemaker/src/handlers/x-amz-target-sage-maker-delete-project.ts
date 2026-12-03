import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ConflictExceptionSchema, DeleteProjectInputSchema } from '../components'

export const xAmzTargetSageMakerDeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteProject',
  describeRoute({
    operationId: 'DeleteProject',
    description: 'Delete the specified project.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ConflictException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConflictExceptionSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteProject'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteProjectInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
