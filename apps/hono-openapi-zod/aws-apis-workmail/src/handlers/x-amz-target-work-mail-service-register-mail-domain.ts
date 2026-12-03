import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  LimitExceededExceptionSchema,
  MailDomainInUseExceptionSchema,
  RegisterMailDomainResponseSchema,
  RegisterMailDomainRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceRegisterMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.RegisterMailDomain',
  describeRoute({
    operationId: 'RegisterMailDomain',
    description:
      "Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RegisterMailDomainResponseSchema) } },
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
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.RegisterMailDomain'),
    }),
  ),
  validator('json', RegisterMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
