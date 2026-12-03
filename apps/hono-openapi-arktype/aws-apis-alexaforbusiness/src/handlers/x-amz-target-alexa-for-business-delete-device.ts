import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidCertificateAuthorityExceptionSchema,
  DeleteDeviceResponseSchema,
  DeleteDeviceRequestSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessDeleteDeviceHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.DeleteDevice',
  describeRoute({
    operationId: 'DeleteDevice',
    description: 'Removes a device from Alexa For Business.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteDeviceResponseSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidCertificateAuthorityException',
        content: {
          'application/json': { schema: resolver(InvalidCertificateAuthorityExceptionSchema) },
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
      'x-amz-target': "'AlexaForBusiness.DeleteDevice'",
    }),
  ),
  validator('json', DeleteDeviceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
