import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnknownResourceFaultSchema,
  OperationNotPermittedFaultSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
  LimitExceededFaultSchema,
} from '../components'

export const xAmzTargetSimpleWorkflowServiceListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description: 'List tags for a given domain.',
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
        description: 'UnknownResourceFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownResourceFaultSchema)),
          },
        },
      },
      '481': {
        description: 'LimitExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededFaultSchema)),
          },
        },
      },
      '482': {
        description: 'OperationNotPermittedFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedFaultSchema)),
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
        'x-amz-target': Schema.Literal('SimpleWorkflowService.ListTagsForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListTagsForResourceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
