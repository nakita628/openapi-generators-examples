import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource',
  postXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
