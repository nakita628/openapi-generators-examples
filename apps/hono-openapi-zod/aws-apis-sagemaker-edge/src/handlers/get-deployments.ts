import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      DeviceName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({
          description:
            'The unique name of the device you want to get the configuration of active deployments from.',
        }),
      DeviceFleetName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the fleet that the device belongs to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
