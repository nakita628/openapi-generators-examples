import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  UpdateMobileDeviceAccessRuleResponseSchema,
  UpdateMobileDeviceAccessRuleRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
  describeRoute({
    operationId: 'UpdateMobileDeviceAccessRule',
    description: 'Updates a mobile device access rule for the specified WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateMobileDeviceAccessRuleResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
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
      'x-amz-target': "'WorkMailService.UpdateMobileDeviceAccessRule'",
    }),
  ),
  validator('json', UpdateMobileDeviceAccessRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
