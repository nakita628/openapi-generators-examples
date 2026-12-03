import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DeregisterManagedInstanceResultSchema,
  DeregisterManagedInstanceRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeregisterManagedInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance',
  describeRoute({
    operationId: 'DeregisterManagedInstance',
    description:
      "Removes the server or virtual machine from the list of registered servers. You can reregister the node again at any time. If you don't plan to use Run Command on the server, we suggest uninstalling SSM Agent first.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeregisterManagedInstanceResultSchema) },
        },
      },
      '480': {
        description: 'InvalidInstanceId',
        content: { 'application/json': { schema: resolver(InvalidInstanceIdSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DeregisterManagedInstance'),
    }),
  ),
  validator('json', DeregisterManagedInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
