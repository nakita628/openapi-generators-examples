import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  CancelCommandResultSchema,
  CancelCommandRequestSchema,
  InvalidCommandIdSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
} from '../components'

export const xAmzTargetAmazonSsmCancelCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CancelCommand',
  describeRoute({
    operationId: 'CancelCommand',
    description:
      'Attempts to cancel the command specified by the Command ID. There is no guarantee that the command will be terminated and the underlying process stopped.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CancelCommandResultSchema)),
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
        description: 'DuplicateInstanceId',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateInstanceIdSchema)),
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
        'x-amz-target': Schema.Literal('AmazonSSM.CancelCommand'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CancelCommandRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
