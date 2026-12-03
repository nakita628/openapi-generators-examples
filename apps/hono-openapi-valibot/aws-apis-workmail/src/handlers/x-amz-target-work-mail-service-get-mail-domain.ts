import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  GetMailDomainResponseSchema,
  GetMailDomainRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceGetMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMailDomain',
  describeRoute({
    operationId: 'GetMailDomain',
    description:
      'Gets details for a mail domain, including domain records required to configure your domain with recommended security.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetMailDomainResponseSchema) } },
      },
      '480': {
        description: 'MailDomainNotFoundException',
        content: { 'application/json': { schema: resolver(MailDomainNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.GetMailDomain'),
    }),
  ),
  validator('json', GetMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
