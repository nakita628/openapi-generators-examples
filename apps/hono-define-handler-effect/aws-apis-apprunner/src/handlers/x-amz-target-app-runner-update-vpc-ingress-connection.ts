import { Hono } from 'hono'
import { postXAmzTargetAppRunnerUpdateVpcIngressConnectionHandler } from '../routes'

export const xAmzTargetAppRunnerUpdateVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.UpdateVpcIngressConnection',
  postXAmzTargetAppRunnerUpdateVpcIngressConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
