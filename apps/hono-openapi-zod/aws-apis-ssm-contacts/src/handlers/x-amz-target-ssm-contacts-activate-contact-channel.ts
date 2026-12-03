import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ActivateContactChannelResultSchema,
  ActivateContactChannelRequestSchema,
} from '../components'

export const xAmzTargetSsmContactsActivateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ActivateContactChannel',
  describeRoute({
    operationId: 'ActivateContactChannel',
    description:
      "Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ActivateContactChannelResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('SSMContacts.ActivateContactChannel'),
    }),
  ),
  validator('json', ActivateContactChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
