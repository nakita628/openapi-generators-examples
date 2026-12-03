import { Hono } from 'hono'
import { postXAmzTargetSSMContactsSendActivationCodeHandler } from '../routes'

export const xAmzTargetSsmContactsSendActivationCodeHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.SendActivationCode',
  postXAmzTargetSSMContactsSendActivationCodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
