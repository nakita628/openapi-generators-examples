import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  LimitExceededExceptionSchema,
  ConcurrentModificationExceptionSchema,
  AlreadyExistsExceptionSchema,
  CreateNetworkProfileResponseSchema,
  CreateNetworkProfileRequestSchema,
  InvalidCertificateAuthorityExceptionSchema,
  InvalidServiceLinkedRoleStateExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessCreateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.CreateNetworkProfile',
  describeRoute({
    operationId: 'CreateNetworkProfile',
    description: 'Creates a network profile with the specified details.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateNetworkProfileResponseSchema) } },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidCertificateAuthorityException',
        content: {
          'application/json': { schema: resolver(InvalidCertificateAuthorityExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidServiceLinkedRoleStateException',
        content: {
          'application/json': { schema: resolver(InvalidServiceLinkedRoleStateExceptionSchema) },
        },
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
      'x-amz-target': "'AlexaForBusiness.CreateNetworkProfile'",
    }),
  ),
  validator('json', CreateNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
