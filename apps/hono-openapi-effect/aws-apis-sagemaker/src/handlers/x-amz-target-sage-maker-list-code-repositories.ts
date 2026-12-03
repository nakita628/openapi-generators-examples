import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListCodeRepositoriesOutputSchema, ListCodeRepositoriesInputSchema } from '../components'

export const xAmzTargetSageMakerListCodeRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListCodeRepositories',
  describeRoute({
    operationId: 'ListCodeRepositories',
    description: 'Gets a list of the Git repositories in your account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListCodeRepositoriesOutputSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListCodeRepositories'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListCodeRepositoriesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
