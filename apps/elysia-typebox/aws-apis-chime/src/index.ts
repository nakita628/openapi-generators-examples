import { Elysia } from 'elysia'
import { meetings } from './modules/meetings'
import { channels } from './modules/channels'
import { accounts } from './modules/accounts'
import { phoneNumbersOperationBatchDelete } from './modules/phoneNumbersOperationBatchDelete'
import { phoneNumbersOperationBatchUpdate } from './modules/phoneNumbersOperationBatchUpdate'
import { appInstances } from './modules/appInstances'
import { appInstanceUsers } from './modules/appInstanceUsers'
import { mediaCapturePipelines } from './modules/mediaCapturePipelines'
import { meetingsOperationCreateAttendees } from './modules/meetingsOperationCreateAttendees'
import { phoneNumberOrders } from './modules/phoneNumberOrders'
import { voiceConnectors } from './modules/voiceConnectors'
import { sipMediaApplications } from './modules/sipMediaApplications'
import { sipRules } from './modules/sipRules'
import { voiceConnectorGroups } from './modules/voiceConnectorGroups'
import { phoneNumbers } from './modules/phoneNumbers'
import { settings } from './modules/settings'
import { endpoints } from './modules/endpoints'
import { appInstanceUsersAppInstanceArn } from './modules/appInstanceUsersAppInstanceArn'
import { channelsScopeAppInstanceUserMemberships } from './modules/channelsScopeAppInstanceUserMemberships'
import { channelsAppInstanceArn } from './modules/channelsAppInstanceArn'
import { channelsScopeAppInstanceUserModeratedChannels } from './modules/channelsScopeAppInstanceUserModeratedChannels'
import { phoneNumberCountriesProductType } from './modules/phoneNumberCountriesProductType'
import { tagsArn } from './modules/tagsArn'
import { searchTypePhoneNumbers } from './modules/searchTypePhoneNumbers'
import { tagsOperationTagResource } from './modules/tagsOperationTagResource'
import { tagsOperationUntagResource } from './modules/tagsOperationUntagResource'
import { emergencyCalling } from './modules/emergencyCalling'

export const app = new Elysia()
  .use(meetings)
  .use(channels)
  .use(accounts)
  .use(phoneNumbersOperationBatchDelete)
  .use(phoneNumbersOperationBatchUpdate)
  .use(appInstances)
  .use(appInstanceUsers)
  .use(mediaCapturePipelines)
  .use(meetingsOperationCreateAttendees)
  .use(phoneNumberOrders)
  .use(voiceConnectors)
  .use(sipMediaApplications)
  .use(sipRules)
  .use(voiceConnectorGroups)
  .use(phoneNumbers)
  .use(settings)
  .use(endpoints)
  .use(appInstanceUsersAppInstanceArn)
  .use(channelsScopeAppInstanceUserMemberships)
  .use(channelsAppInstanceArn)
  .use(channelsScopeAppInstanceUserModeratedChannels)
  .use(phoneNumberCountriesProductType)
  .use(tagsArn)
  .use(searchTypePhoneNumbers)
  .use(tagsOperationTagResource)
  .use(tagsOperationUntagResource)
  .use(emergencyCalling)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
