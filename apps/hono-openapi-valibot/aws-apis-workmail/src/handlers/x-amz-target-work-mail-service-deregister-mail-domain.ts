import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DeregisterMailDomainResponseSchema,
  DeregisterMailDomainRequestSchema,
  MailDomainInUseExceptionSchema,
  InvalidCustomSesConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDeregisterMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
  describeRoute({
    operationId: 'DeregisterMailDomain',
    description:
      'Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeregisterMailDomainResponseSchema) } },
      },
      '480': {
        description: 'MailDomainInUseException',
        content: { 'application/json': { schema: resolver(MailDomainInUseExceptionSchema) } },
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
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'InvalidCustomSesConfigurationException',
        content: {
          'application/json': { schema: resolver(InvalidCustomSesConfigurationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('WorkMailService.DeregisterMailDomain'),
    }),
  ),
  validator('json', DeregisterMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
