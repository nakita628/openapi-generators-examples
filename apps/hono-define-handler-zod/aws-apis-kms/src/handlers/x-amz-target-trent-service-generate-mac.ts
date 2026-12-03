import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGenerateMacHandler } from '../routes'

export const xAmzTargetTrentServiceGenerateMacHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateMac',
  postXAmzTargetTrentServiceGenerateMacHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
