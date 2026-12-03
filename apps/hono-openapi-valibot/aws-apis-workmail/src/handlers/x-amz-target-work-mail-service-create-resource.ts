import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  NameAvailabilityExceptionSchema,
  ReservedNameExceptionSchema,
  CreateResourceResponseSchema,
  CreateResourceRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateResource',
  describeRoute({
    operationId: 'CreateResource',
    description: 'Creates a new WorkMail resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateResourceResponseSchema) } },
      },
      '480': {
        description: 'DirectoryServiceAuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(DirectoryServiceAuthenticationFailedExceptionSchema),
          },
        },
      },
      '481': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'NameAvailabilityException',
        content: { 'application/json': { schema: resolver(NameAvailabilityExceptionSchema) } },
      },
      '484': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '486': {
        description: 'ReservedNameException',
        content: { 'application/json': { schema: resolver(ReservedNameExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.CreateResource'),
    }),
  ),
  validator('json', CreateResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
