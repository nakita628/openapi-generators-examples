import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EntityNotFoundExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  GetMailboxDetailsResponseSchema,
  GetMailboxDetailsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceGetMailboxDetailsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMailboxDetails',
  describeRoute({
    operationId: 'GetMailboxDetails',
    description: "Requests a user's mailbox details for a specified organization and user.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetMailboxDetailsResponseSchema) } },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.GetMailboxDetails'),
    }),
  ),
  validator('json', GetMailboxDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
