import { Hono } from 'hono'
import { postXAmzTargetTrentServiceReplicateKeyHandler } from '../routes'

export const xAmzTargetTrentServiceReplicateKeyHandler = new Hono().post(
  '/#X-Amz-Target=TrentService.ReplicateKey',
  postXAmzTargetTrentServiceReplicateKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
