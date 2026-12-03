import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessSendInvitationHandler } from '../routes'

export const xAmzTargetAlexaForBusinessSendInvitationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.SendInvitation',
  postXAmzTargetAlexaForBusinessSendInvitationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
