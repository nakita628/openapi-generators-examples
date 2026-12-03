import { Hono } from 'hono'
import { postXAmzTargetCloudHsmFrontendServiceListLunaClientsHandler } from '../routes'

export const xAmzTargetCloudHsmFrontendServiceListLunaClientsHandler = new Hono().post(
  '/#X-Amz-Target=CloudHsmFrontendService.ListLunaClients',
  postXAmzTargetCloudHsmFrontendServiceListLunaClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
