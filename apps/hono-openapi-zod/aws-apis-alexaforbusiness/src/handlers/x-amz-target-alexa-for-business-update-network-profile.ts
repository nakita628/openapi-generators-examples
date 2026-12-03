import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AlexaForBusiness.UpdateNetworkProfile'),
    }),
  ),
  validator('json', UpdateNetworkProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
