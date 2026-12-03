import { Hono } from 'hono'
import { postXAmzTargetAlexaForBusinessPutInvitationConfigurationHandler } from '../routes'

export const xAmzTargetAlexaForBusinessPutInvitationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutInvitationConfiguration',
  postXAmzTargetAlexaForBusinessPutInvitationConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
