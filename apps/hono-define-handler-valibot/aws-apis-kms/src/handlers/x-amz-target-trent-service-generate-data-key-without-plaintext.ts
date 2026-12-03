import { Hono } from 'hono'
import { postXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextHandler } from '../routes'

export const xAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.GenerateDataKeyWithoutPlaintext',
  postXAmzTargetTrentServiceGenerateDataKeyWithoutPlaintextHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
