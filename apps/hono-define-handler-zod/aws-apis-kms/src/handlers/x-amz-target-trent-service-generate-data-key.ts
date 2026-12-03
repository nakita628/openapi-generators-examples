import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGenerateDataKeyHandler } from '../routes'

export const xAmzTargetTrentServiceGenerateDataKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateDataKey',
  postXAmzTargetTrentServiceGenerateDataKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
