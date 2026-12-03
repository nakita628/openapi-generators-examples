import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkMailService.GetMailboxDetails'",
    }),
  ),
  validator('json', GetMailboxDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
