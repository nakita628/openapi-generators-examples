import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UpdateCodeRepositoryOutputSchema, UpdateCodeRepositoryInputSchema } from '../components'

export const xAmzTargetSageMakerUpdateCodeRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateCodeRepository',
  describeRoute({
    operationId: 'UpdateCodeRepository',
    description: 'Updates the specified Git repository with the specified values.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateCodeRepositoryOutputSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateCodeRepository'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateCodeRepositoryInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
