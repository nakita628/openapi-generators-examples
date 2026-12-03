import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidExpressionExceptionSchema,
  SelectResourceConfigResponseSchema,
  SelectResourceConfigRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceSelectResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
  describeRoute({
    operationId: 'SelectResourceConfig',
    description:
      '<p>Accepts a structured query language (SQL) <code>SELECT</code> command, performs the corresponding search, and returns resource configurations matching the properties.</p> <p>For more information about query components, see the <a href="https://docs.aws.amazon.com/config/latest/developerguide/query-components.html"> <b>Query Components</b> </a> section in the <i>Config Developer Guide</i>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SelectResourceConfigResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidExpressionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidExpressionExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidLimitException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLimitExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Limit: Schema.optionalKey(Schema.String),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.SelectResourceConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(SelectResourceConfigRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
