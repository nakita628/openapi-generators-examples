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
  CreateGroupResponseSchema,
  CreateGroupRequestSchema,
  ReservedNameExceptionSchema,
} from '../components'

export const xAmzTargetWorkMailServiceCreateGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateGroup',
  describeRoute({
    operationId: 'CreateGroup',
    description:
      'Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateGroupResponseSchema) } },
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
        description: 'NameAvailabilityException',
        content: { 'application/json': { schema: resolver(NameAvailabilityExceptionSchema) } },
      },
      '484': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
      '486': {
        description: 'ReservedNameException',
        content: { 'application/json': { schema: resolver(ReservedNameExceptionSchema) } },
      },
      '487': {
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
      'x-amz-target': "'WorkMailService.CreateGroup'",
    }),
  ),
  validator('json', CreateGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
