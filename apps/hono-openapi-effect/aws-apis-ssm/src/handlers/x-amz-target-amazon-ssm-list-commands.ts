import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  InvalidFilterKeySchema,
  ListCommandsResultSchema,
  ListCommandsRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmListCommandsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListCommands',
  describeRoute({
    operationId: 'ListCommands',
    description: 'Lists the commands requested by users of the Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListCommandsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidCommandId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidCommandIdSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceIdSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidFilterKey',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFilterKeySchema)),
          },
        },
      },
      '484': {
        description: 'InvalidNextToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.ListCommands'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListCommandsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
