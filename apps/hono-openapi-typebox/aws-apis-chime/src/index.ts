import { Hono } from 'hono'
import {
  accountsHandler,
  appInstanceUsersHandler,
  appInstanceUsersAppInstanceArnHandler,
  appInstancesHandler,
  channelsHandler,
  channelsAppInstanceArnHandler,
  channelsScopeAppInstanceUserMembershipsHandler,
  channelsScopeAppInstanceUserModeratedChannelsHandler,
  emergencyCallingHandler,
  endpointsHandler,
  mediaCapturePipelinesHandler,
  meetingsHandler,
  meetingsOperationCreateAttendeesHandler,
  phoneNumberCountriesProductTypeHandler,
  phoneNumberOrdersHandler,
  phoneNumbersHandler,
  phoneNumbersOperationBatchDeleteHandler,
  phoneNumbersOperationBatchUpdateHandler,
  searchTypePhoneNumbersHandler,
  settingsHandler,
  sipMediaApplicationsHandler,
  sipRulesHandler,
  tagsArnHandler,
  tagsOperationTagResourceHandler,
  tagsOperationUntagResourceHandler,
  voiceConnectorGroupsHandler,
  voiceConnectorsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accountsHandler)
  .route('/', appInstanceUsersHandler)
  .route('/', appInstanceUsersAppInstanceArnHandler)
  .route('/', appInstancesHandler)
  .route('/', channelsHandler)
  .route('/', channelsAppInstanceArnHandler)
  .route('/', channelsScopeAppInstanceUserMembershipsHandler)
  .route('/', channelsScopeAppInstanceUserModeratedChannelsHandler)
  .route('/', emergencyCallingHandler)
  .route('/', endpointsHandler)
  .route('/', mediaCapturePipelinesHandler)
  .route('/', meetingsHandler)
  .route('/', meetingsOperationCreateAttendeesHandler)
  .route('/', phoneNumberCountriesProductTypeHandler)
  .route('/', phoneNumberOrdersHandler)
  .route('/', phoneNumbersHandler)
  .route('/', phoneNumbersOperationBatchDeleteHandler)
  .route('/', phoneNumbersOperationBatchUpdateHandler)
  .route('/', searchTypePhoneNumbersHandler)
  .route('/', settingsHandler)
  .route('/', sipMediaApplicationsHandler)
  .route('/', sipRulesHandler)
  .route('/', tagsArnHandler)
  .route('/', tagsOperationTagResourceHandler)
  .route('/', tagsOperationUntagResourceHandler)
  .route('/', voiceConnectorGroupsHandler)
  .route('/', voiceConnectorsHandler)

export default app
