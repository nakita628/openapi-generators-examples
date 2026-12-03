import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ValidationExceptionSchema,
  ListEventTypesResultSchema,
  ListEventTypesFilterSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const listEventTypesHandler = new Hono().post(
  '/listEventTypes',
  describeRoute({
    operationId: 'ListEventTypes',
    description:
      'Returns information about the event types available for configuring notifications.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListEventTypesResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Filters: Schema.optionalKey(
          Schema.Array(ListEventTypesFilterSchema).annotate({
            description: 'The filters to use to return information by service or resource type.',
          }),
        ),
        NextToken: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[\w\/+=]+$/)).annotate({
            description:
              'An enumeration token that, when provided in a request, returns the next batch of the results.',
          }),
        ),
        MaxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
