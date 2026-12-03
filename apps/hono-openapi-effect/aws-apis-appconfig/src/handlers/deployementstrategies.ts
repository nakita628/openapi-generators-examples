import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BadRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const deployementstrategiesHandler = new Hono().delete(
  '/deployementstrategies/:DeploymentStrategyId',
  describeRoute({
    operationId: 'DeleteDeploymentStrategy',
    description:
      'Deletes a deployment strategy. Deleting a deployment strategy does not delete a configuration from a host.',
    responses: {
      '204': { description: 'Success' },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'BadRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BadRequestExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        DeploymentStrategyId: Schema.String.check(
          Schema.isPattern(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
        ),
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
  (c) => { throw new Error('Not implemented') },
)
