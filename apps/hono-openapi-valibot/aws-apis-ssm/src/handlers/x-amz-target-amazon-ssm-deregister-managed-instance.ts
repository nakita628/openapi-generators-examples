import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.DeregisterManagedInstance'),
    }),
  ),
  validator('json', DeregisterManagedInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
