import { Hono } from 'hono'
import { postXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryHandler } from '../routes'

export const xAmzTargetOvertureServiceListVirtualInterfaceTestHistoryHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory',
  postXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
