import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextHandler } from '../routes'

export const xAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateDataKeyPairWithoutPlaintext',
  postXAmzTargetTrentServiceGenerateDataKeyPairWithoutPlaintextHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
