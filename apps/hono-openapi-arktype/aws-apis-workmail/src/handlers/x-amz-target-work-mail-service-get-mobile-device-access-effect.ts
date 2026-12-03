import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  GetMobileDeviceAccessEffectResponseSchema,
  GetMobileDeviceAccessEffectRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceGetMobileDeviceAccessEffectHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect',
  describeRoute({
    operationId: 'GetMobileDeviceAccessEffect',
    description:
      "Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetMobileDeviceAccessEffectResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'WorkMailService.GetMobileDeviceAccessEffect'",
    }),
  ),
  validator('json', GetMobileDeviceAccessEffectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
