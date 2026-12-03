import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  InternalErrorExceptionSchema,
  ListResourceSetsResponseSchema,
  ListResourceSetsRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListResourceSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
  describeRoute({
    operationId: 'ListResourceSets',
    description: 'Returns an array of <code>ResourceSetSummary</code> objects.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListResourceSetsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidOperationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSFMS_20180101.ListResourceSets'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListResourceSetsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
