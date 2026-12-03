import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EmailAddressInUseExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  NameAvailabilityExceptionSchema,
  UpdateResourceResponseSchema,
  UpdateResourceRequestSchema,
  InvalidConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateResource',
  describeRoute({
    operationId: 'UpdateResource',
    description:
      'Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateResourceResponseSchema) } },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'EntityStateException',
        content: { 'application/json': { schema: resolver(EntityStateExceptionSchema) } },
      },
      '483': {
        description: 'InvalidConfigurationException',
        content: { 'application/json': { schema: resolver(InvalidConfigurationExceptionSchema) } },
      },
      '484': {
        description: 'EmailAddressInUseException',
        content: { 'application/json': { schema: resolver(EmailAddressInUseExceptionSchema) } },
      },
      '485': {
        description: 'MailDomainNotFoundException',
        content: { 'application/json': { schema: resolver(MailDomainNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'MailDomainStateException',
        content: { 'application/json': { schema: resolver(MailDomainStateExceptionSchema) } },
      },
      '487': {
        description: 'NameAvailabilityException',
        content: { 'application/json': { schema: resolver(NameAvailabilityExceptionSchema) } },
      },
      '488': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '489': {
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
      'x-amz-target': "'WorkMailService.UpdateResource'",
    }),
  ),
  validator('json', UpdateResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
