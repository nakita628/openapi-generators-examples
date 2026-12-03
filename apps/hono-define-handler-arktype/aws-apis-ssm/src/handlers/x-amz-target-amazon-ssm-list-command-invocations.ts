import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListCommandInvocationsHandler } from '../routes'

export const xAmzTargetAmazonSsmListCommandInvocationsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListCommandInvocations',
  postXAmzTargetAmazonSSMListCommandInvocationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
