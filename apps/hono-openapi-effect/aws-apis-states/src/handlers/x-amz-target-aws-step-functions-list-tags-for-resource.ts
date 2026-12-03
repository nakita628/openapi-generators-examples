import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidArnSchema,
  ResourceNotFoundSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      '<p>List tags for a given resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidArn',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(InvalidArnSchema)) },
        },
      },
      '481': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('AWSStepFunctions.ListTagsForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
