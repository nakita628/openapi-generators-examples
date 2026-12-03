import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { InternalServiceExceptionSchema, GetDeviceRegistrationResultSchema } from '../components'

export const getDeviceRegistrationHandler = new Hono().post(
  '/GetDeviceRegistration',
  describeRoute({
    operationId: 'GetDeviceRegistration',
    description: 'Use to check if a device is registered with SageMaker Edge Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeviceRegistrationResultSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    type({
      DeviceName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The unique name of the device you want to get the registration status from.'),
      DeviceFleetName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the fleet that the device belongs to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
