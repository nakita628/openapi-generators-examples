import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  DataEncryptionExceptionSchema,
  CreateContactChannelResultSchema,
  CreateContactChannelRequestSchema,
} from '../components'

export const xAmzTargetSsmContactsCreateContactChannelHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.CreateContactChannel',
  describeRoute({
    operationId: 'CreateContactChannel',
    description:
      'A contact channel is the method that Incident Manager uses to engage your contact.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateContactChannelResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '482': {
        description: 'DataEncryptionException',
        content: { 'application/json': { schema: resolver(DataEncryptionExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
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
      'x-amz-target': "'SSMContacts.CreateContactChannel'",
    }),
  ),
  validator('json', CreateContactChannelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
