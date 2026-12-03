import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(DeleteRemediationConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchRemediationConfigurationException',
        content: {
          'application/json': { schema: resolver(NoSuchRemediationConfigurationExceptionSchema) },
        },
      },
      '481': {
        description: 'RemediationInProgressException',
        content: { 'application/json': { schema: resolver(RemediationInProgressExceptionSchema) } },
      },
      '482': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': { schema: resolver(InsufficientPermissionsExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('StarlingDoveService.DeleteRemediationConfiguration'),
    }),
  ),
  validator('json', DeleteRemediationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
