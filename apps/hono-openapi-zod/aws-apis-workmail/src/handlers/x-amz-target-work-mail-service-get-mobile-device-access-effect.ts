import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkMailService.GetMobileDeviceAccessEffect'),
    }),
  ),
  validator('json', GetMobileDeviceAccessEffectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
