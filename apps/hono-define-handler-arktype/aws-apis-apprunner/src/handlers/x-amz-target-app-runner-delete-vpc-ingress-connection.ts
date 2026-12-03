import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDeleteVpcIngressConnectionHandler } from '../routes'

export const xAmzTargetAppRunnerDeleteVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteVpcIngressConnection',
  postXAmzTargetAppRunnerDeleteVpcIngressConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
