import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeObservationHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeObservationHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
  postXAmzTargetEC2WindowsBarleyServiceDescribeObservationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
