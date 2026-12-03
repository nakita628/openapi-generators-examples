import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceListApplicationsHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
  postXAmzTargetEC2WindowsBarleyServiceListApplicationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
