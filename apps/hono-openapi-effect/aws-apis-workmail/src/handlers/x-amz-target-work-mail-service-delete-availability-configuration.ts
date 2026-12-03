import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DeleteAvailabilityConfigurationResponseSchema,
  DeleteAvailabilityConfigurationRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDeleteAvailabilityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration',
  describeRoute({
    operationId: 'DeleteAvailabilityConfiguration',
    description:
      'Deletes the <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeleteAvailabilityConfigurationResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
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
        'x-amz-target': Schema.Literal('WorkMailService.DeleteAvailabilityConfiguration'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAvailabilityConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
