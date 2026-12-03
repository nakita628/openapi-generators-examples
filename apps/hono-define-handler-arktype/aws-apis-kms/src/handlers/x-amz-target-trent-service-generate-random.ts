import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGenerateRandomHandler } from '../routes'

export const xAmzTargetTrentServiceGenerateRandomHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateRandom',
  postXAmzTargetTrentServiceGenerateRandomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
