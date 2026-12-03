import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetMailDomain'",
    }),
  ),
  validator('json', GetMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
