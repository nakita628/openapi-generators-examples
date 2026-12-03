import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryServiceAuthenticationFailedExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  NameAvailabilityExceptionSchema,
  ReservedNameExceptionSchema,
  CreateUserResponseSchema,
  CreateUserRequestSchema,
  InvalidPasswordExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateUserHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateUser',
  describeRoute({
    operationId: 'CreateUser',
    description:
      'Creates a user who can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateUserResponseSchema) } },
      },
      '480': {
        description: 'DirectoryServiceAuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(DirectoryServiceAuthenticationFailedExceptionSchema),
          },
        },
      },
      '481': {
        description: 'DirectoryUnavailableException',
        content: { 'application/json': { schema: resolver(DirectoryUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'InvalidPasswordException',
        content: { 'application/json': { schema: resolver(InvalidPasswordExceptionSchema) } },
      },
      '484': {
        description: 'NameAvailabilityException',
        content: { 'application/json': { schema: resolver(NameAvailabilityExceptionSchema) } },
      },
      '485': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '487': {
        description: 'ReservedNameException',
        content: { 'application/json': { schema: resolver(ReservedNameExceptionSchema) } },
      },
      '488': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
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
      'x-amz-target': "'WorkMailService.CreateUser'",
    }),
  ),
  validator('json', CreateUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
