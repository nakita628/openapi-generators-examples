import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GetDeploymentsResultSchema, InternalServiceExceptionSchema } from '../components'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
  describeRoute({
    operationId: 'GetDeployments',
    description: 'Use to get the active deployments from a device.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeploymentsResultSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      DeviceName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description(
          'The unique name of the device you want to get the configuration of active deployments from.',
        ),
      ),
      DeviceFleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the fleet that the device belongs to.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
