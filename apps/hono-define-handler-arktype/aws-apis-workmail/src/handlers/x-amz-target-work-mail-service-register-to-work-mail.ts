import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceRegisterToWorkMailHandler } from '../routes'

export const xAmzTargetWorkMailServiceRegisterToWorkMailHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.RegisterToWorkMail',
  postXAmzTargetWorkMailServiceRegisterToWorkMailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
