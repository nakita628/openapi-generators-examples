import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeMaintenanceWindowExecutionTaskInvocationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
