import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArgumentExceptionSchema,
  ClientLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  NotAuthorizedExceptionSchema,
  ListTagsForStreamOutputSchema,
  InvalidResourceFormatExceptionSchema,
} from '../components'

export const listTagsForStreamHandler = new Hono().post(
  '/listTagsForStream',
  describeRoute({
    operationId: 'ListTagsForStream',
    description:
      '<p>Returns a list of tags associated with the specified stream.</p> <p>In the request, you must specify either the <code>StreamName</code> or the <code>StreamARN</code>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForStreamOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ClientLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ClientLimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidArgumentExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NotAuthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidResourceFormatException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidResourceFormatExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        NextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9+\/=]*/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ).annotate({
            description:
              'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
          }),
        ),
        StreamARN: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
          }),
        ),
        StreamName: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_.-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The name of the stream that you want to list tags for.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
