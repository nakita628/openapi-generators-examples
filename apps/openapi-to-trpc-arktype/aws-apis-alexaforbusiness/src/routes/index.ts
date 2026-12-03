import { initTRPC } from '@trpc/server'
import { XAmzTargetAlexaForBusinessApproveSkillRouter } from './x-amz-target-alexa-for-business-approve-skill'
import { XAmzTargetAlexaForBusinessAssociateContactWithAddressBookRouter } from './x-amz-target-alexa-for-business-associate-contact-with-address-book'
import { XAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileRouter } from './x-amz-target-alexa-for-business-associate-device-with-network-profile'
import { XAmzTargetAlexaForBusinessAssociateDeviceWithRoomRouter } from './x-amz-target-alexa-for-business-associate-device-with-room'
import { XAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomRouter } from './x-amz-target-alexa-for-business-associate-skill-group-with-room'
import { XAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupRouter } from './x-amz-target-alexa-for-business-associate-skill-with-skill-group'
import { XAmzTargetAlexaForBusinessAssociateSkillWithUsersRouter } from './x-amz-target-alexa-for-business-associate-skill-with-users'
import { XAmzTargetAlexaForBusinessCreateAddressBookRouter } from './x-amz-target-alexa-for-business-create-address-book'
import { XAmzTargetAlexaForBusinessCreateBusinessReportScheduleRouter } from './x-amz-target-alexa-for-business-create-business-report-schedule'
import { XAmzTargetAlexaForBusinessCreateConferenceProviderRouter } from './x-amz-target-alexa-for-business-create-conference-provider'
import { XAmzTargetAlexaForBusinessCreateContactRouter } from './x-amz-target-alexa-for-business-create-contact'
import { XAmzTargetAlexaForBusinessCreateGatewayGroupRouter } from './x-amz-target-alexa-for-business-create-gateway-group'
import { XAmzTargetAlexaForBusinessCreateNetworkProfileRouter } from './x-amz-target-alexa-for-business-create-network-profile'
import { XAmzTargetAlexaForBusinessCreateProfileRouter } from './x-amz-target-alexa-for-business-create-profile'
import { XAmzTargetAlexaForBusinessCreateRoomRouter } from './x-amz-target-alexa-for-business-create-room'
import { XAmzTargetAlexaForBusinessCreateSkillGroupRouter } from './x-amz-target-alexa-for-business-create-skill-group'
import { XAmzTargetAlexaForBusinessCreateUserRouter } from './x-amz-target-alexa-for-business-create-user'
import { XAmzTargetAlexaForBusinessDeleteAddressBookRouter } from './x-amz-target-alexa-for-business-delete-address-book'
import { XAmzTargetAlexaForBusinessDeleteBusinessReportScheduleRouter } from './x-amz-target-alexa-for-business-delete-business-report-schedule'
import { XAmzTargetAlexaForBusinessDeleteConferenceProviderRouter } from './x-amz-target-alexa-for-business-delete-conference-provider'
import { XAmzTargetAlexaForBusinessDeleteContactRouter } from './x-amz-target-alexa-for-business-delete-contact'
import { XAmzTargetAlexaForBusinessDeleteDeviceRouter } from './x-amz-target-alexa-for-business-delete-device'
import { XAmzTargetAlexaForBusinessDeleteDeviceUsageDataRouter } from './x-amz-target-alexa-for-business-delete-device-usage-data'
import { XAmzTargetAlexaForBusinessDeleteGatewayGroupRouter } from './x-amz-target-alexa-for-business-delete-gateway-group'
import { XAmzTargetAlexaForBusinessDeleteNetworkProfileRouter } from './x-amz-target-alexa-for-business-delete-network-profile'
import { XAmzTargetAlexaForBusinessDeleteProfileRouter } from './x-amz-target-alexa-for-business-delete-profile'
import { XAmzTargetAlexaForBusinessDeleteRoomRouter } from './x-amz-target-alexa-for-business-delete-room'
import { XAmzTargetAlexaForBusinessDeleteRoomSkillParameterRouter } from './x-amz-target-alexa-for-business-delete-room-skill-parameter'
import { XAmzTargetAlexaForBusinessDeleteSkillAuthorizationRouter } from './x-amz-target-alexa-for-business-delete-skill-authorization'
import { XAmzTargetAlexaForBusinessDeleteSkillGroupRouter } from './x-amz-target-alexa-for-business-delete-skill-group'
import { XAmzTargetAlexaForBusinessDeleteUserRouter } from './x-amz-target-alexa-for-business-delete-user'
import { XAmzTargetAlexaForBusinessDisassociateContactFromAddressBookRouter } from './x-amz-target-alexa-for-business-disassociate-contact-from-address-book'
import { XAmzTargetAlexaForBusinessDisassociateDeviceFromRoomRouter } from './x-amz-target-alexa-for-business-disassociate-device-from-room'
import { XAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupRouter } from './x-amz-target-alexa-for-business-disassociate-skill-from-skill-group'
import { XAmzTargetAlexaForBusinessDisassociateSkillFromUsersRouter } from './x-amz-target-alexa-for-business-disassociate-skill-from-users'
import { XAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomRouter } from './x-amz-target-alexa-for-business-disassociate-skill-group-from-room'
import { XAmzTargetAlexaForBusinessForgetSmartHomeAppliancesRouter } from './x-amz-target-alexa-for-business-forget-smart-home-appliances'
import { XAmzTargetAlexaForBusinessGetAddressBookRouter } from './x-amz-target-alexa-for-business-get-address-book'
import { XAmzTargetAlexaForBusinessGetConferencePreferenceRouter } from './x-amz-target-alexa-for-business-get-conference-preference'
import { XAmzTargetAlexaForBusinessGetConferenceProviderRouter } from './x-amz-target-alexa-for-business-get-conference-provider'
import { XAmzTargetAlexaForBusinessGetContactRouter } from './x-amz-target-alexa-for-business-get-contact'
import { XAmzTargetAlexaForBusinessGetDeviceRouter } from './x-amz-target-alexa-for-business-get-device'
import { XAmzTargetAlexaForBusinessGetGatewayRouter } from './x-amz-target-alexa-for-business-get-gateway'
import { XAmzTargetAlexaForBusinessGetGatewayGroupRouter } from './x-amz-target-alexa-for-business-get-gateway-group'
import { XAmzTargetAlexaForBusinessGetInvitationConfigurationRouter } from './x-amz-target-alexa-for-business-get-invitation-configuration'
import { XAmzTargetAlexaForBusinessGetNetworkProfileRouter } from './x-amz-target-alexa-for-business-get-network-profile'
import { XAmzTargetAlexaForBusinessGetProfileRouter } from './x-amz-target-alexa-for-business-get-profile'
import { XAmzTargetAlexaForBusinessGetRoomRouter } from './x-amz-target-alexa-for-business-get-room'
import { XAmzTargetAlexaForBusinessGetRoomSkillParameterRouter } from './x-amz-target-alexa-for-business-get-room-skill-parameter'
import { XAmzTargetAlexaForBusinessGetSkillGroupRouter } from './x-amz-target-alexa-for-business-get-skill-group'
import { XAmzTargetAlexaForBusinessListBusinessReportSchedulesRouter } from './x-amz-target-alexa-for-business-list-business-report-schedules'
import { XAmzTargetAlexaForBusinessListConferenceProvidersRouter } from './x-amz-target-alexa-for-business-list-conference-providers'
import { XAmzTargetAlexaForBusinessListDeviceEventsRouter } from './x-amz-target-alexa-for-business-list-device-events'
import { XAmzTargetAlexaForBusinessListGatewayGroupsRouter } from './x-amz-target-alexa-for-business-list-gateway-groups'
import { XAmzTargetAlexaForBusinessListGatewaysRouter } from './x-amz-target-alexa-for-business-list-gateways'
import { XAmzTargetAlexaForBusinessListSkillsRouter } from './x-amz-target-alexa-for-business-list-skills'
import { XAmzTargetAlexaForBusinessListSkillsStoreCategoriesRouter } from './x-amz-target-alexa-for-business-list-skills-store-categories'
import { XAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryRouter } from './x-amz-target-alexa-for-business-list-skills-store-skills-by-category'
import { XAmzTargetAlexaForBusinessListSmartHomeAppliancesRouter } from './x-amz-target-alexa-for-business-list-smart-home-appliances'
import { XAmzTargetAlexaForBusinessListTagsRouter } from './x-amz-target-alexa-for-business-list-tags'
import { XAmzTargetAlexaForBusinessPutConferencePreferenceRouter } from './x-amz-target-alexa-for-business-put-conference-preference'
import { XAmzTargetAlexaForBusinessPutInvitationConfigurationRouter } from './x-amz-target-alexa-for-business-put-invitation-configuration'
import { XAmzTargetAlexaForBusinessPutRoomSkillParameterRouter } from './x-amz-target-alexa-for-business-put-room-skill-parameter'
import { XAmzTargetAlexaForBusinessPutSkillAuthorizationRouter } from './x-amz-target-alexa-for-business-put-skill-authorization'
import { XAmzTargetAlexaForBusinessRegisterAVSDeviceRouter } from './x-amz-target-alexa-for-business-register-avs-device'
import { XAmzTargetAlexaForBusinessRejectSkillRouter } from './x-amz-target-alexa-for-business-reject-skill'
import { XAmzTargetAlexaForBusinessResolveRoomRouter } from './x-amz-target-alexa-for-business-resolve-room'
import { XAmzTargetAlexaForBusinessRevokeInvitationRouter } from './x-amz-target-alexa-for-business-revoke-invitation'
import { XAmzTargetAlexaForBusinessSearchAddressBooksRouter } from './x-amz-target-alexa-for-business-search-address-books'
import { XAmzTargetAlexaForBusinessSearchContactsRouter } from './x-amz-target-alexa-for-business-search-contacts'
import { XAmzTargetAlexaForBusinessSearchDevicesRouter } from './x-amz-target-alexa-for-business-search-devices'
import { XAmzTargetAlexaForBusinessSearchNetworkProfilesRouter } from './x-amz-target-alexa-for-business-search-network-profiles'
import { XAmzTargetAlexaForBusinessSearchProfilesRouter } from './x-amz-target-alexa-for-business-search-profiles'
import { XAmzTargetAlexaForBusinessSearchRoomsRouter } from './x-amz-target-alexa-for-business-search-rooms'
import { XAmzTargetAlexaForBusinessSearchSkillGroupsRouter } from './x-amz-target-alexa-for-business-search-skill-groups'
import { XAmzTargetAlexaForBusinessSearchUsersRouter } from './x-amz-target-alexa-for-business-search-users'
import { XAmzTargetAlexaForBusinessSendAnnouncementRouter } from './x-amz-target-alexa-for-business-send-announcement'
import { XAmzTargetAlexaForBusinessSendInvitationRouter } from './x-amz-target-alexa-for-business-send-invitation'
import { XAmzTargetAlexaForBusinessStartDeviceSyncRouter } from './x-amz-target-alexa-for-business-start-device-sync'
import { XAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryRouter } from './x-amz-target-alexa-for-business-start-smart-home-appliance-discovery'
import { XAmzTargetAlexaForBusinessTagResourceRouter } from './x-amz-target-alexa-for-business-tag-resource'
import { XAmzTargetAlexaForBusinessUntagResourceRouter } from './x-amz-target-alexa-for-business-untag-resource'
import { XAmzTargetAlexaForBusinessUpdateAddressBookRouter } from './x-amz-target-alexa-for-business-update-address-book'
import { XAmzTargetAlexaForBusinessUpdateBusinessReportScheduleRouter } from './x-amz-target-alexa-for-business-update-business-report-schedule'
import { XAmzTargetAlexaForBusinessUpdateConferenceProviderRouter } from './x-amz-target-alexa-for-business-update-conference-provider'
import { XAmzTargetAlexaForBusinessUpdateContactRouter } from './x-amz-target-alexa-for-business-update-contact'
import { XAmzTargetAlexaForBusinessUpdateDeviceRouter } from './x-amz-target-alexa-for-business-update-device'
import { XAmzTargetAlexaForBusinessUpdateGatewayRouter } from './x-amz-target-alexa-for-business-update-gateway'
import { XAmzTargetAlexaForBusinessUpdateGatewayGroupRouter } from './x-amz-target-alexa-for-business-update-gateway-group'
import { XAmzTargetAlexaForBusinessUpdateNetworkProfileRouter } from './x-amz-target-alexa-for-business-update-network-profile'
import { XAmzTargetAlexaForBusinessUpdateProfileRouter } from './x-amz-target-alexa-for-business-update-profile'
import { XAmzTargetAlexaForBusinessUpdateRoomRouter } from './x-amz-target-alexa-for-business-update-room'
import { XAmzTargetAlexaForBusinessUpdateSkillGroupRouter } from './x-amz-target-alexa-for-business-update-skill-group'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAlexaForBusinessApproveSkill: XAmzTargetAlexaForBusinessApproveSkillRouter,
  XAmzTargetAlexaForBusinessAssociateContactWithAddressBook:
    XAmzTargetAlexaForBusinessAssociateContactWithAddressBookRouter,
  XAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfile:
    XAmzTargetAlexaForBusinessAssociateDeviceWithNetworkProfileRouter,
  XAmzTargetAlexaForBusinessAssociateDeviceWithRoom:
    XAmzTargetAlexaForBusinessAssociateDeviceWithRoomRouter,
  XAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom:
    XAmzTargetAlexaForBusinessAssociateSkillGroupWithRoomRouter,
  XAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup:
    XAmzTargetAlexaForBusinessAssociateSkillWithSkillGroupRouter,
  XAmzTargetAlexaForBusinessAssociateSkillWithUsers:
    XAmzTargetAlexaForBusinessAssociateSkillWithUsersRouter,
  XAmzTargetAlexaForBusinessCreateAddressBook: XAmzTargetAlexaForBusinessCreateAddressBookRouter,
  XAmzTargetAlexaForBusinessCreateBusinessReportSchedule:
    XAmzTargetAlexaForBusinessCreateBusinessReportScheduleRouter,
  XAmzTargetAlexaForBusinessCreateConferenceProvider:
    XAmzTargetAlexaForBusinessCreateConferenceProviderRouter,
  XAmzTargetAlexaForBusinessCreateContact: XAmzTargetAlexaForBusinessCreateContactRouter,
  XAmzTargetAlexaForBusinessCreateGatewayGroup: XAmzTargetAlexaForBusinessCreateGatewayGroupRouter,
  XAmzTargetAlexaForBusinessCreateNetworkProfile:
    XAmzTargetAlexaForBusinessCreateNetworkProfileRouter,
  XAmzTargetAlexaForBusinessCreateProfile: XAmzTargetAlexaForBusinessCreateProfileRouter,
  XAmzTargetAlexaForBusinessCreateRoom: XAmzTargetAlexaForBusinessCreateRoomRouter,
  XAmzTargetAlexaForBusinessCreateSkillGroup: XAmzTargetAlexaForBusinessCreateSkillGroupRouter,
  XAmzTargetAlexaForBusinessCreateUser: XAmzTargetAlexaForBusinessCreateUserRouter,
  XAmzTargetAlexaForBusinessDeleteAddressBook: XAmzTargetAlexaForBusinessDeleteAddressBookRouter,
  XAmzTargetAlexaForBusinessDeleteBusinessReportSchedule:
    XAmzTargetAlexaForBusinessDeleteBusinessReportScheduleRouter,
  XAmzTargetAlexaForBusinessDeleteConferenceProvider:
    XAmzTargetAlexaForBusinessDeleteConferenceProviderRouter,
  XAmzTargetAlexaForBusinessDeleteContact: XAmzTargetAlexaForBusinessDeleteContactRouter,
  XAmzTargetAlexaForBusinessDeleteDevice: XAmzTargetAlexaForBusinessDeleteDeviceRouter,
  XAmzTargetAlexaForBusinessDeleteDeviceUsageData:
    XAmzTargetAlexaForBusinessDeleteDeviceUsageDataRouter,
  XAmzTargetAlexaForBusinessDeleteGatewayGroup: XAmzTargetAlexaForBusinessDeleteGatewayGroupRouter,
  XAmzTargetAlexaForBusinessDeleteNetworkProfile:
    XAmzTargetAlexaForBusinessDeleteNetworkProfileRouter,
  XAmzTargetAlexaForBusinessDeleteProfile: XAmzTargetAlexaForBusinessDeleteProfileRouter,
  XAmzTargetAlexaForBusinessDeleteRoom: XAmzTargetAlexaForBusinessDeleteRoomRouter,
  XAmzTargetAlexaForBusinessDeleteRoomSkillParameter:
    XAmzTargetAlexaForBusinessDeleteRoomSkillParameterRouter,
  XAmzTargetAlexaForBusinessDeleteSkillAuthorization:
    XAmzTargetAlexaForBusinessDeleteSkillAuthorizationRouter,
  XAmzTargetAlexaForBusinessDeleteSkillGroup: XAmzTargetAlexaForBusinessDeleteSkillGroupRouter,
  XAmzTargetAlexaForBusinessDeleteUser: XAmzTargetAlexaForBusinessDeleteUserRouter,
  XAmzTargetAlexaForBusinessDisassociateContactFromAddressBook:
    XAmzTargetAlexaForBusinessDisassociateContactFromAddressBookRouter,
  XAmzTargetAlexaForBusinessDisassociateDeviceFromRoom:
    XAmzTargetAlexaForBusinessDisassociateDeviceFromRoomRouter,
  XAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup:
    XAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroupRouter,
  XAmzTargetAlexaForBusinessDisassociateSkillFromUsers:
    XAmzTargetAlexaForBusinessDisassociateSkillFromUsersRouter,
  XAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom:
    XAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoomRouter,
  XAmzTargetAlexaForBusinessForgetSmartHomeAppliances:
    XAmzTargetAlexaForBusinessForgetSmartHomeAppliancesRouter,
  XAmzTargetAlexaForBusinessGetAddressBook: XAmzTargetAlexaForBusinessGetAddressBookRouter,
  XAmzTargetAlexaForBusinessGetConferencePreference:
    XAmzTargetAlexaForBusinessGetConferencePreferenceRouter,
  XAmzTargetAlexaForBusinessGetConferenceProvider:
    XAmzTargetAlexaForBusinessGetConferenceProviderRouter,
  XAmzTargetAlexaForBusinessGetContact: XAmzTargetAlexaForBusinessGetContactRouter,
  XAmzTargetAlexaForBusinessGetDevice: XAmzTargetAlexaForBusinessGetDeviceRouter,
  XAmzTargetAlexaForBusinessGetGateway: XAmzTargetAlexaForBusinessGetGatewayRouter,
  XAmzTargetAlexaForBusinessGetGatewayGroup: XAmzTargetAlexaForBusinessGetGatewayGroupRouter,
  XAmzTargetAlexaForBusinessGetInvitationConfiguration:
    XAmzTargetAlexaForBusinessGetInvitationConfigurationRouter,
  XAmzTargetAlexaForBusinessGetNetworkProfile: XAmzTargetAlexaForBusinessGetNetworkProfileRouter,
  XAmzTargetAlexaForBusinessGetProfile: XAmzTargetAlexaForBusinessGetProfileRouter,
  XAmzTargetAlexaForBusinessGetRoom: XAmzTargetAlexaForBusinessGetRoomRouter,
  XAmzTargetAlexaForBusinessGetRoomSkillParameter:
    XAmzTargetAlexaForBusinessGetRoomSkillParameterRouter,
  XAmzTargetAlexaForBusinessGetSkillGroup: XAmzTargetAlexaForBusinessGetSkillGroupRouter,
  XAmzTargetAlexaForBusinessListBusinessReportSchedules:
    XAmzTargetAlexaForBusinessListBusinessReportSchedulesRouter,
  XAmzTargetAlexaForBusinessListConferenceProviders:
    XAmzTargetAlexaForBusinessListConferenceProvidersRouter,
  XAmzTargetAlexaForBusinessListDeviceEvents: XAmzTargetAlexaForBusinessListDeviceEventsRouter,
  XAmzTargetAlexaForBusinessListGatewayGroups: XAmzTargetAlexaForBusinessListGatewayGroupsRouter,
  XAmzTargetAlexaForBusinessListGateways: XAmzTargetAlexaForBusinessListGatewaysRouter,
  XAmzTargetAlexaForBusinessListSkills: XAmzTargetAlexaForBusinessListSkillsRouter,
  XAmzTargetAlexaForBusinessListSkillsStoreCategories:
    XAmzTargetAlexaForBusinessListSkillsStoreCategoriesRouter,
  XAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory:
    XAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategoryRouter,
  XAmzTargetAlexaForBusinessListSmartHomeAppliances:
    XAmzTargetAlexaForBusinessListSmartHomeAppliancesRouter,
  XAmzTargetAlexaForBusinessListTags: XAmzTargetAlexaForBusinessListTagsRouter,
  XAmzTargetAlexaForBusinessPutConferencePreference:
    XAmzTargetAlexaForBusinessPutConferencePreferenceRouter,
  XAmzTargetAlexaForBusinessPutInvitationConfiguration:
    XAmzTargetAlexaForBusinessPutInvitationConfigurationRouter,
  XAmzTargetAlexaForBusinessPutRoomSkillParameter:
    XAmzTargetAlexaForBusinessPutRoomSkillParameterRouter,
  XAmzTargetAlexaForBusinessPutSkillAuthorization:
    XAmzTargetAlexaForBusinessPutSkillAuthorizationRouter,
  XAmzTargetAlexaForBusinessRegisterAVSDevice: XAmzTargetAlexaForBusinessRegisterAVSDeviceRouter,
  XAmzTargetAlexaForBusinessRejectSkill: XAmzTargetAlexaForBusinessRejectSkillRouter,
  XAmzTargetAlexaForBusinessResolveRoom: XAmzTargetAlexaForBusinessResolveRoomRouter,
  XAmzTargetAlexaForBusinessRevokeInvitation: XAmzTargetAlexaForBusinessRevokeInvitationRouter,
  XAmzTargetAlexaForBusinessSearchAddressBooks: XAmzTargetAlexaForBusinessSearchAddressBooksRouter,
  XAmzTargetAlexaForBusinessSearchContacts: XAmzTargetAlexaForBusinessSearchContactsRouter,
  XAmzTargetAlexaForBusinessSearchDevices: XAmzTargetAlexaForBusinessSearchDevicesRouter,
  XAmzTargetAlexaForBusinessSearchNetworkProfiles:
    XAmzTargetAlexaForBusinessSearchNetworkProfilesRouter,
  XAmzTargetAlexaForBusinessSearchProfiles: XAmzTargetAlexaForBusinessSearchProfilesRouter,
  XAmzTargetAlexaForBusinessSearchRooms: XAmzTargetAlexaForBusinessSearchRoomsRouter,
  XAmzTargetAlexaForBusinessSearchSkillGroups: XAmzTargetAlexaForBusinessSearchSkillGroupsRouter,
  XAmzTargetAlexaForBusinessSearchUsers: XAmzTargetAlexaForBusinessSearchUsersRouter,
  XAmzTargetAlexaForBusinessSendAnnouncement: XAmzTargetAlexaForBusinessSendAnnouncementRouter,
  XAmzTargetAlexaForBusinessSendInvitation: XAmzTargetAlexaForBusinessSendInvitationRouter,
  XAmzTargetAlexaForBusinessStartDeviceSync: XAmzTargetAlexaForBusinessStartDeviceSyncRouter,
  XAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscovery:
    XAmzTargetAlexaForBusinessStartSmartHomeApplianceDiscoveryRouter,
  XAmzTargetAlexaForBusinessTagResource: XAmzTargetAlexaForBusinessTagResourceRouter,
  XAmzTargetAlexaForBusinessUntagResource: XAmzTargetAlexaForBusinessUntagResourceRouter,
  XAmzTargetAlexaForBusinessUpdateAddressBook: XAmzTargetAlexaForBusinessUpdateAddressBookRouter,
  XAmzTargetAlexaForBusinessUpdateBusinessReportSchedule:
    XAmzTargetAlexaForBusinessUpdateBusinessReportScheduleRouter,
  XAmzTargetAlexaForBusinessUpdateConferenceProvider:
    XAmzTargetAlexaForBusinessUpdateConferenceProviderRouter,
  XAmzTargetAlexaForBusinessUpdateContact: XAmzTargetAlexaForBusinessUpdateContactRouter,
  XAmzTargetAlexaForBusinessUpdateDevice: XAmzTargetAlexaForBusinessUpdateDeviceRouter,
  XAmzTargetAlexaForBusinessUpdateGateway: XAmzTargetAlexaForBusinessUpdateGatewayRouter,
  XAmzTargetAlexaForBusinessUpdateGatewayGroup: XAmzTargetAlexaForBusinessUpdateGatewayGroupRouter,
  XAmzTargetAlexaForBusinessUpdateNetworkProfile:
    XAmzTargetAlexaForBusinessUpdateNetworkProfileRouter,
  XAmzTargetAlexaForBusinessUpdateProfile: XAmzTargetAlexaForBusinessUpdateProfileRouter,
  XAmzTargetAlexaForBusinessUpdateRoom: XAmzTargetAlexaForBusinessUpdateRoomRouter,
  XAmzTargetAlexaForBusinessUpdateSkillGroup: XAmzTargetAlexaForBusinessUpdateSkillGroupRouter,
})
