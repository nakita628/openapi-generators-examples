import { Hono } from 'hono'
import { postXAmzTargetLogs20140328AssociateKmsKeyHandler } from '../routes'

export const xAmzTargetLogs20140328AssociateKmsKeyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.AssociateKmsKey',
  postXAmzTargetLogs20140328AssociateKmsKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
