import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterValueExceptionSchema,
  DeleteRemediationConfigurationResponseSchema,
  DeleteRemediationConfigurationRequestSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  RemediationInProgressExceptionSchema,
  InsufficientPermissionsExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
  describeRoute({
    operationId: 'DeleteRemediationConfiguration',
    description: 'Deletes the remediation configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeleteRemediationConfigurationResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'NoSuchRemediationConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchRemediationConfigurationExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'RemediationInProgressException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RemediationInProgressExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.DeleteRemediationConfiguration'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteRemediationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
