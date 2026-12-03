import { Hono } from 'hono'
import { postXAmzTargetLogs20140328DisassociateKmsKeyHandler } from '../routes'

export const xAmzTargetLogs20140328DisassociateKmsKeyHandler = new Hono().post(
  '/#X-Amz-Target=Logs_20140328.DisassociateKmsKey',
  postXAmzTargetLogs20140328DisassociateKmsKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
