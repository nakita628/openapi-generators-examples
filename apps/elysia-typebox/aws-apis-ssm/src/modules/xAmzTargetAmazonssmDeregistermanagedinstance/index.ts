import { Elysia } from 'elysia'
import {
  DeregisterManagedInstanceRequestSchema,
  DeregisterManagedInstanceResultSchema,
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  ManagedInstanceIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeregistermanagedinstanceModel } from './model'

export const xAmzTargetAmazonssmDeregistermanagedinstance = new Elysia()
  .model({
    DeregisterManagedInstanceRequest: DeregisterManagedInstanceRequestSchema,
    DeregisterManagedInstanceResult: DeregisterManagedInstanceResultSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInstanceId: InvalidInstanceIdSchema,
    ManagedInstanceId: ManagedInstanceIdSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeregisterManagedInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeregistermanagedinstanceModel.DeregisterManagedInstanceHeaders,
    body: 'DeregisterManagedInstanceRequest',
    response: {
      200: 'DeregisterManagedInstanceResult',
      480: 'InvalidInstanceId',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "Removes the server or virtual machine from the list of registered servers. You can reregister the node again at any time. If you don't plan to use Run Command on the server, we suggest uninstalling SSM Agent first.",
      operationId: 'DeregisterManagedInstance',
    },
  })
