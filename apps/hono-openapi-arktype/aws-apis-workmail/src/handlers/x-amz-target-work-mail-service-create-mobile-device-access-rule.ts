import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  LimitExceededExceptionSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
  CreateMobileDeviceAccessRuleRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
  describeRoute({
    operationId: 'CreateMobileDeviceAccessRule',
    description: 'Creates a new mobile device access rule for the specified WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateMobileDeviceAccessRuleResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'WorkMailService.CreateMobileDeviceAccessRule'",
    }),
  ),
  validator('json', CreateMobileDeviceAccessRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
