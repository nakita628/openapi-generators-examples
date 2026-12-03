import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  CreateAliasResponseSchema,
  CreateAliasRequestSchema,
  EmailAddressInUseExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAlias',
  describeRoute({
    operationId: 'CreateAlias',
    description: 'Adds an alias to the set of a given member (user or group) of WorkMail.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateAliasResponseSchema) } },
      },
      '480': {
        description: 'EmailAddressInUseException',
        content: { 'application/json': { schema: resolver(EmailAddressInUseExceptionSchema) } },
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
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '484': {
        description: 'MailDomainNotFoundException',
        content: { 'application/json': { schema: resolver(MailDomainNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'MailDomainStateException',
        content: { 'application/json': { schema: resolver(MailDomainStateExceptionSchema) } },
      },
      '486': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '487': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '488': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.CreateAlias'),
    }),
  ),
  validator('json', CreateAliasRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
