import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidCertificateAuthorityExceptionSchema,
  InvalidSecretsManagerResourceExceptionSchema,
  NameInUseExceptionSchema,
  UpdateNetworkProfileResponseSchema,
  UpdateNetworkProfileRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessUpdateNetworkProfileHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateNetworkProfile',
  describeRoute({
    operationId: 'UpdateNetworkProfile',
    description: 'Updates a network profile by the network profile ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateNetworkProfileResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'NameInUseException',
        content: { 'application/json': { schema: resolver(NameInUseExceptionSchema) } },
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
        description: 'InvalidSecretsManagerResourceException',
        content: {
          'application/json': { schema: resolver(InvalidSecretsManagerResourceExceptionSchema) },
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
      'x-amz-target': "'AlexaForBusiness.UpdateNetworkProfile'",
    }),
  ),
  validator('json', UpdateNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
