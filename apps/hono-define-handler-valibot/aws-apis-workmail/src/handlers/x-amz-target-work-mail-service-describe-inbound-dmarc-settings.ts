import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsHandler } from '../routes'

export const xAmzTargetWorkMailServiceDescribeInboundDmarcSettingsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
  postXAmzTargetWorkMailServiceDescribeInboundDmarcSettingsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
