import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DescribeStackProvisioningParametersHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeStackProvisioningParameters',
  postXAmzTargetOpsWorks20130218DescribeStackProvisioningParametersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
