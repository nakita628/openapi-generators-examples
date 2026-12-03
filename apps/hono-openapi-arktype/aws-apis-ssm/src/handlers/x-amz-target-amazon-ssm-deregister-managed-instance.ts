import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeregisterManagedInstance'",
    }),
  ),
  validator('json', DeregisterManagedInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
