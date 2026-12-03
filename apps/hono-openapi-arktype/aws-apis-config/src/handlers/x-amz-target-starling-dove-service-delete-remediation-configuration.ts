import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.DeleteRemediationConfiguration'",
    }),
  ),
  validator('json', DeleteRemediationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
