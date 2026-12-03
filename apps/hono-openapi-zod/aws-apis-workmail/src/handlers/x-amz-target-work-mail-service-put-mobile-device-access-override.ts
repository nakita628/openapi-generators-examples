import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  PutMobileDeviceAccessOverrideResponseSchema,
  PutMobileDeviceAccessOverrideRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServicePutMobileDeviceAccessOverrideHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
  describeRoute({
    operationId: 'PutMobileDeviceAccessOverride',
    description:
      'Creates or updates a mobile device access override for the given WorkMail organization, user, and device.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutMobileDeviceAccessOverrideResponseSchema) },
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
      '483': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'EntityStateException',
        content: { 'application/json': { schema: resolver(EntityStateExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.PutMobileDeviceAccessOverride'),
    }),
  ),
  validator('json', PutMobileDeviceAccessOverrideRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
