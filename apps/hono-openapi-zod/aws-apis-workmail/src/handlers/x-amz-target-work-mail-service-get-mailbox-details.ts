import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('WorkMailService.GetMailboxDetails'),
    }),
  ),
  validator('json', GetMailboxDetailsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
