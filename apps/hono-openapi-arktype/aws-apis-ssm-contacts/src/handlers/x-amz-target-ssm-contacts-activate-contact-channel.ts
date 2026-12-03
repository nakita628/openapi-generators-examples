import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SSMContacts.ActivateContactChannel'",
    }),
  ),
  validator('json', ActivateContactChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
