import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.DeleteRemediationConfiguration'),
    }),
  ),
  validator('json', DeleteRemediationConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
