import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetAccessControlEffectHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetAccessControlEffectHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetAccessControlEffect',
  postXAmzTargetWorkMailServiceGetAccessControlEffectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
