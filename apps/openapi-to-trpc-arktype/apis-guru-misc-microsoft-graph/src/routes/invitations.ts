import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphInvitationCollectionResponseSchema,
  MicrosoftGraphInvitationSchema,
  MicrosoftGraphUserSchema,
} from '../components'

const t = initTRPC.create()

export const invitationsRouter = t.router({
  getInvitations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'invitedUserDisplayName',
            'invitedUserDisplayName desc',
            'invitedUserEmailAddress',
            'invitedUserEmailAddress desc',
            'invitedUserMessageInfo',
            'invitedUserMessageInfo desc',
            'invitedUserType',
            'invitedUserType desc',
            'inviteRedeemUrl',
            'inviteRedeemUrl desc',
            'inviteRedirectUrl',
            'inviteRedirectUrl desc',
            'resetRedemption',
            'resetRedemption desc',
            'sendInvitationMessage',
            'sendInvitationMessage desc',
            'status',
            'status desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'invitedUserDisplayName' | 'invitedUserEmailAddress' | 'invitedUserMessageInfo' | 'invitedUserType' | 'inviteRedeemUrl' | 'inviteRedirectUrl' | 'resetRedemption' | 'sendInvitationMessage' | 'status' | 'invitedUser'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'invitedUser'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphInvitationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitations: t.procedure
    .input(MicrosoftGraphInvitationSchema)
    .output(MicrosoftGraphInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsInvitationId: t.procedure
    .input(
      type({
        'invitation-id': 'string',
        '$select?': type(
          "'id' | 'invitedUserDisplayName' | 'invitedUserEmailAddress' | 'invitedUserMessageInfo' | 'invitedUserType' | 'inviteRedeemUrl' | 'inviteRedirectUrl' | 'resetRedemption' | 'sendInvitationMessage' | 'status' | 'invitedUser'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'invitedUser'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitationsInvitationId: t.procedure
    .input(type({ 'invitation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInvitationsInvitationId: t.procedure
    .input(type({ 'invitation-id': 'string', body: MicrosoftGraphInvitationSchema }))
    .output(MicrosoftGraphInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitationsInvitationIdInvitedUser: t.procedure
    .input(
      type({
        'invitation-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'accountEnabled',
            'ageGroup',
            'assignedLicenses',
            'assignedPlans',
            'authorizationInfo',
            'businessPhones',
            'city',
            'companyName',
            'consentProvidedForMinor',
            'country',
            'createdDateTime',
            'creationType',
            'department',
            'displayName',
            'employeeHireDate',
            'employeeId',
            'employeeLeaveDateTime',
            'employeeOrgData',
            'employeeType',
            'externalUserState',
            'externalUserStateChangeDateTime',
            'faxNumber',
            'givenName',
            'identities',
            'imAddresses',
            'isResourceAccount',
            'jobTitle',
            'lastPasswordChangeDateTime',
            'legalAgeGroupClassification',
            'licenseAssignmentStates',
            'mail',
            'mailNickname',
            'mobilePhone',
            'officeLocation',
            'onPremisesDistinguishedName',
            'onPremisesDomainName',
            'onPremisesExtensionAttributes',
            'onPremisesImmutableId',
            'onPremisesLastSyncDateTime',
            'onPremisesProvisioningErrors',
            'onPremisesSamAccountName',
            'onPremisesSecurityIdentifier',
            'onPremisesSyncEnabled',
            'onPremisesUserPrincipalName',
            'otherMails',
            'passwordPolicies',
            'passwordProfile',
            'postalCode',
            'preferredDataLocation',
            'preferredLanguage',
            'provisionedPlans',
            'proxyAddresses',
            'securityIdentifier',
            'showInAddressList',
            'signInSessionsValidFromDateTime',
            'state',
            'streetAddress',
            'surname',
            'usageLocation',
            'userPrincipalName',
            'userType',
            'mailboxSettings',
            'deviceEnrollmentLimit',
            'aboutMe',
            'birthday',
            'hireDate',
            'interests',
            'mySite',
            'pastProjects',
            'preferredName',
            'responsibilities',
            'schools',
            'skills',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          type.enumerated(
            '*',
            'appRoleAssignments',
            'createdObjects',
            'directReports',
            'licenseDetails',
            'manager',
            'memberOf',
            'oauth2PermissionGrants',
            'ownedDevices',
            'ownedObjects',
            'registeredDevices',
            'scopedRoleMemberOf',
            'transitiveMemberOf',
            'calendar',
            'calendarGroups',
            'calendars',
            'calendarView',
            'contactFolders',
            'contacts',
            'events',
            'inferenceClassification',
            'mailFolders',
            'messages',
            'outlook',
            'people',
            'drive',
            'drives',
            'followedSites',
            'extensions',
            'agreementAcceptances',
            'managedDevices',
            'managedAppRegistrations',
            'deviceManagementTroubleshootingEvents',
            'planner',
            'insights',
            'settings',
            'onenote',
            'photo',
            'photos',
            'activities',
            'onlineMeetings',
            'presence',
            'authentication',
            'chats',
            'joinedTeams',
            'teamwork',
            'todo',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
