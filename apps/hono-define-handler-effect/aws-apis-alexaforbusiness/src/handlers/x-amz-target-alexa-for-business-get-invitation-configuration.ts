import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessGetInvitationConfigurationHandler } from '../routes'

export const xAmzTargetAlexaForBusinessGetInvitationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.GetInvitationConfiguration',
  postXAmzTargetAlexaForBusinessGetInvitationConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
