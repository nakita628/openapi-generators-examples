import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  UpdateDefaultMailDomainResponseSchema,
  UpdateDefaultMailDomainRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
  describeRoute({
    operationId: 'UpdateDefaultMailDomain',
    description:
      'Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateDefaultMailDomainResponseSchema) },
        },
      },
      '480': {
        description: 'MailDomainNotFoundException',
        content: { 'application/json': { schema: resolver(MailDomainNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'MailDomainStateException',
        content: { 'application/json': { schema: resolver(MailDomainStateExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.UpdateDefaultMailDomain'),
    }),
  ),
  validator('json', UpdateDefaultMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
