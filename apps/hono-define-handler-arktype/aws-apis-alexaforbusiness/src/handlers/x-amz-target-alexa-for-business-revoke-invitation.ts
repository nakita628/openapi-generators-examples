import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessRevokeInvitationHandler } from '../routes'

export const xAmzTargetAlexaForBusinessRevokeInvitationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.RevokeInvitation',
  postXAmzTargetAlexaForBusinessRevokeInvitationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
