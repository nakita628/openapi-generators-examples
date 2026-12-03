import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGenerateDataKeyPairHandler } from '../routes'

export const xAmzTargetTrentServiceGenerateDataKeyPairHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateDataKeyPair',
  postXAmzTargetTrentServiceGenerateDataKeyPairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
