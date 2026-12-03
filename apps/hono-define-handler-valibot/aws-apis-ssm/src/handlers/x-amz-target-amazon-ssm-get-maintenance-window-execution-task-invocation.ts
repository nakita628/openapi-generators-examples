import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationHandler } from '../routes'

export const xAmzTargetAmazonSsmGetMaintenanceWindowExecutionTaskInvocationHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.GetMaintenanceWindowExecutionTaskInvocation',
    postXAmzTargetAmazonSSMGetMaintenanceWindowExecutionTaskInvocationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
