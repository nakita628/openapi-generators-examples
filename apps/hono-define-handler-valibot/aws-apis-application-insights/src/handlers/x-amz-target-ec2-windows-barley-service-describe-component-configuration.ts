import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
