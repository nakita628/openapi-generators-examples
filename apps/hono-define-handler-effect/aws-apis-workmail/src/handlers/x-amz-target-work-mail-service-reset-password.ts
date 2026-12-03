import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceResetPasswordHandler } from '../routes'

export const xAmzTargetWorkMailServiceResetPasswordHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ResetPassword',
  postXAmzTargetWorkMailServiceResetPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
