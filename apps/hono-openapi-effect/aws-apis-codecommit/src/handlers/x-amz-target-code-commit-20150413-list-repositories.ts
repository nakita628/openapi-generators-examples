import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidContinuationTokenExceptionSchema,
  ListRepositoriesOutputSchema,
  ListRepositoriesInputSchema,
  InvalidSortByExceptionSchema,
  InvalidOrderExceptionSchema,
} from '../components'

export const xAmzTargetCodeCommit20150413ListRepositoriesHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
  describeRoute({
    operationId: 'ListRepositories',
    description: 'Gets information about one or more repositories.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListRepositoriesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidSortByException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidSortByExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidOrderException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOrderExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidContinuationTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidContinuationTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ nextToken: Schema.optionalKey(Schema.String) })),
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
        'x-amz-target': Schema.Literal('CodeCommit_20150413.ListRepositories'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListRepositoriesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
