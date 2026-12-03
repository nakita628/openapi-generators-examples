import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListMobileDeviceAccessOverridesResponseSchema,
  ListMobileDeviceAccessOverridesRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListMobileDeviceAccessOverridesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
  describeRoute({
    operationId: 'ListMobileDeviceAccessOverrides',
    description:
      'Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListMobileDeviceAccessOverridesResponseSchema) },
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
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'WorkMailService.ListMobileDeviceAccessOverrides'",
    }),
  ),
  validator('json', ListMobileDeviceAccessOverridesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
