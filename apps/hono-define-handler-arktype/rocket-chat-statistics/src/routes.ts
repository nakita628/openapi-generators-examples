import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StartParamsSchema = type('string')
export const EndParamsSchema = type('string')
export const AuthTokenParamsSchema = type('string')
export const UserIdParamsSchema = type('string')
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}
export const KeyErrorResponse = {
  description: 'Bad Request',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
      examples: {
        'Missing key': {
          value: {
            success: false,
            error: "must have required property 'start'",
            errorType: 'error-invalid-params',
          },
        },
        'Invalid date format': {
          value: {
            success: false,
            error: 'must match format "date-time"',
            errorType: 'error-invalid-params',
          },
        },
        'Unknown parameter': {
          value: {
            success: false,
            error: 'must NOT have additional properties',
            errorType: 'error-invalid-params',
          },
        },
      },
    },
  },
}
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { 'Example 1': { value: { success: true } } },
    },
  },
}

export const getApiV1StatisticsListHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'statistics?': type(
        type({
          '_id?': 'string',
          'wizard?': type({
            'organizationType?': 'string',
            'industry?': 'string',
            'size?': 'string',
            'country?': 'string',
            'language?': 'string',
            'serverType?': 'string',
            'registerServer?': 'boolean',
          }),
          'uniqueId?': 'string',
          'installedAt?': 'string',
          'deploymentFingerprintHash?': 'string',
          'deploymentFingerprintVerified?': 'boolean',
          'version?': 'string',
          'tag?': 'string',
          'branch?': 'string',
          'totalUsers?': 'number.integer',
          'activeUsers?': 'number.integer',
          'activeGuests?': 'number.integer',
          'nonActiveUsers?': 'number.integer',
          'appUsers?': 'number.integer',
          'onlineUsers?': 'number.integer',
          'awayUsers?': 'number.integer',
          'busyUsers?': 'number.integer',
          'totalConnectedUsers?': 'number.integer',
          'offlineUsers?': 'number.integer',
          'userLanguages?': type({ 'none?': 'number.integer' }),
          'totalRooms?': 'number.integer',
          'totalChannels?': 'number.integer',
          'totalPrivateGroups?': 'number.integer',
          'totalDirect?': 'number.integer',
          'totalLivechat?': 'number.integer',
          'totalDiscussions?': 'number.integer',
          'totalThreads?': 'number.integer',
          'totalLivechatVisitors?': 'number.integer',
          'totalLivechatAgents?': 'number.integer',
          'totalLivechatManagers?': 'number.integer',
          'livechatEnabled?': 'boolean',
          'isDepartmentRemovalEnabled?': 'boolean',
          'omnichannelSources?': type(type({})).array(),
          'totalLivechatRoomsWithDepartment?': 'number.integer',
          'departments?': 'number.integer',
          'totalTriggers?': 'number.integer',
          'archivedDepartments?': 'number.integer',
          'totalCustomFields?': 'number.integer',
          'totalLivechatPublicCustomFields?': 'number.integer',
          'livechatAutomaticForwardingUnansweredChats?': 'boolean',
          'routingAlgorithm?': 'string',
          'onHoldEnabled?': 'string',
          'lastChattedAgentPreferred?': 'string',
          'assignNewConversationsToContactManager?': 'string',
          'visitorAbandonment?': 'string',
          'emailInboxes?': 'number.integer',
          'BusinessHours?': type({ 'total?': 'number.integer', 'strategy?': 'string' }),
          'chatsOnHold?': 'number.integer',
          'uniqueContactsOfLastMonth?': type({
            'contactsCount?': 'number.integer',
            'conversationsCount?': 'number.integer',
            'sources?': type(type({})).array(),
          }),
          'omnichannelContactsBySource?': type({
            'contactsCount?': 'number.integer',
            'conversationsCount?': 'number.integer',
            'sources?': type(type({})).array(),
          }),
          'totalChannelMessages?': 'number.integer',
          'uniqueContactsOfYesterday?': type({
            'contactsCount?': 'number.integer',
            'conversationsCount?': 'number.integer',
            'sources?': type(type({})).array(),
          }),
          'uniqueContactsOfLastWeek?': type({
            'contactsCount?': 'number.integer',
            'conversationsCount?': 'number.integer',
            'sources?': type(type({})).array(),
          }),
          'totalPrivateGroupMessages?': 'number.integer',
          'totalDiscussionsMessages?': 'number.integer',
          'totalDirectMessages?': 'number.integer',
          'totalLivechatMessages?': 'number.integer',
          'totalMessages?': 'number.integer',
          'lastLogin?': 'string',
          'lastMessageSentAt?': 'string',
          'lastSeenSubscription?': 'string',
          'os?': type({
            'type?': 'string',
            'platform?': 'string',
            'arch?': 'string',
            'release?': 'string',
            'uptime?': 'number',
            'loadavg?': 'number[]',
            'totalmem?': 'number.integer',
            'freemem?': 'number.integer',
            'cpus?': type(
              type({
                'model?': 'string',
                'speed?': 'number.integer',
                'times?': type({
                  'user?': 'number.integer',
                  'nice?': 'number.integer',
                  'sys?': 'number.integer',
                  'idle?': 'number.integer',
                  'irq?': 'number.integer',
                }),
              }),
            ).array(),
          }),
          'process?': type({
            'nodeVersion?': 'string',
            'pid?': 'number.integer',
            'uptime?': 'number',
          }),
          'deploy?': type({ 'method?': 'string', 'platform?': 'string' }),
          'fips?': 'boolean',
          'readReceiptsEnabled?': 'boolean',
          'readReceiptsDetailed?': 'boolean',
          'enterpriseReady?': 'boolean',
          'fileStoreType?': 'string',
          'uploadsTotal?': 'number.integer',
          'uploadsTotalSize?': 'number.integer',
          'migration?': type({
            '_id?': 'string',
            '_updatedAt?': 'string',
            'locked?': 'boolean',
            'version?': 'number.integer',
          }),
          'instanceCount?': 'number.integer',
          'msEnabled?': 'boolean',
          'oplogEnabled?': 'boolean',
          'mongoVersion?': 'string',
          'mongoStorageEngine?': 'string',
          'apps?': type({
            'engineVersion?': 'string',
            'totalInstalled?': 'number.integer',
            'totalActive?': 'number.integer',
            'totalFailed?': 'number.integer',
            'totalPrivateApps?': 'number.integer',
            'totalPrivateAppsEnabled?': 'number.integer',
          }),
          'uniqueUsersOfYesterday?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueDevicesOfYesterday?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueUsersOfLastMonth?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueUsersOfLastWeek?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueOSOfYesterday?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueDevicesOfLastMonth?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueOSOfLastMonth?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueDevicesOfLastWeek?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'uniqueOSOfLastWeek?': type({
            'year?': 'number.integer',
            'month?': 'number.integer',
            'day?': 'number.integer',
            'data?': type(type({})).array(),
          }),
          'services?': type({
            'ldap?': type({
              'users?': 'number.integer',
              'enabled?': 'boolean',
              'loginFallback?': 'boolean',
              'encryption?': 'string',
              'mergeUsers?': 'boolean',
              'syncRoles?': 'string',
              'syncRolesAutoRemove?': 'string',
              'syncData?': 'string',
              'syncChannels?': 'string',
              'syncAvatar?': 'boolean',
              'groupFilter?': 'boolean',
              'backgroundSync?': type({
                'enabled?': 'string',
                'interval?': 'string',
                'newUsers?': 'string',
                'existingUsers?': 'string',
              }),
              'ee?': type({
                'syncActiveState?': 'string',
                'syncTeams?': 'string',
                'syncRoles?': 'string',
              }),
            }),
            'saml?': type({
              'enabled?': 'string',
              'users?': 'number.integer',
              'signatureValidationType?': 'string',
              'generateUsername?': 'string',
              'updateSubscriptionsOnLogin?': 'string',
              'syncRoles?': 'string',
              'userDataCustomFieldMap?': 'boolean',
            }),
            'cas?': type({
              'enabled?': 'boolean',
              'users?': 'number.integer',
              'allowUserCreation?': 'boolean',
              'alwaysSyncUserData?': 'boolean',
            }),
            'oauth?': type({
              'apple?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
              'github?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
              'gitlab?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
              'google?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
              'nextcloud?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
              'custom?': type({}),
            }),
          }),
          'importer?': type({
            'totalCSVImportedUsers?': 'number.integer',
            'totalHipchatEnterpriseImportedUsers?': 'number.integer',
            'totalSlackImportedUsers?': 'number.integer',
            'totalSlackUsersImportedUsers?': 'number.integer',
          }),
          'videoConf?': type({
            'videoConference?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
            'direct?': type({
              'calling?': 'number.integer',
              'started?': 'number.integer',
              'ended?': 'number.integer',
            }),
            'livechat?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
            'settings?': type({
              'provider?': 'string',
              'dms?': 'string',
              'channels?': 'string',
              'groups?': 'string',
              'teams?': 'string',
            }),
          }),
          'contactVerification?': type({
            'totalContacts?': 'number.integer',
            'totalUnknownContacts?': 'number.integer',
            'totalMergedContacts?': 'string',
            'totalConflicts?': 'number.integer',
            'totalResolvedConflicts?': 'string',
            'totalBlockedContacts?': 'number.integer',
            'totalPartiallyBlockedContacts?': 'number.integer',
            'totalFullyBlockedContacts?': 'number.integer',
            'totalVerifiedContacts?': 'number.integer',
            'avgChannelsPerContact?': 'number.integer',
            'totalContactsWithoutChannels?': 'number.integer',
            'totalImportedContacts?': 'string',
            'totalUpsellViews?': 'string',
            'totalUpsellClicks?': 'string',
          }),
          'dashboardCount?': 'number.integer',
          'messageAuditApply?': 'number.integer',
          'messageAuditLoad?': 'number.integer',
          'joinJitsiButton?': 'number.integer',
          'slashCommandsJitsi?': 'number.integer',
          'settings?': type({
            'accounts?': type({ 'account2fa?': 'boolean' }),
            'cannedResponses?': type({ 'cannedResponsesEnabled?': 'boolean' }),
            'e2ee?': type({
              'e2e?': 'boolean',
              'e2eDefaultDirectRoom?': 'boolean',
              'e2eDefaultPrivateRoom?': 'boolean',
            }),
            'email?': type({
              'smtp?': type({
                'smtpHost?': 'string',
                'smtpPort?': 'string',
                'fromEmail?': 'string',
              }),
            }),
            'fileUpload?': type({ 'fileUploadEnable?': 'boolean' }),
            'general?': type({
              'apps?': type({ 'frameworkDevMode?': 'string', 'frameworkEnable?': 'string' }),
              'nps?': type({ 'surveyEnabled?': 'boolean' }),
              'update?': type({ 'updateChecker?': 'boolean' }),
            }),
            'liveStreamAndBroadcasting?': type({
              'liveStream?': 'string',
              'broadcasting?': 'string',
            }),
            'message?': type({
              'allowEditing?': 'boolean',
              'allowDeleting?': 'boolean',
              'allowUnrecognizedSlashCommand?': 'boolean',
              'allowBadWordsFilter?': 'boolean',
              'readReceiptEnabled?': 'boolean',
              'readReceiptStoreUsers?': 'boolean',
            }),
            'push?': type({ 'pushEnable?': 'boolean' }),
            'search?': type({ 'defaultProvider?': type({ 'globalSearchEnabled?': 'string' }) }),
            'threads?': type({ 'threadsEnabled?': 'boolean' }),
            'webRTC?': type({
              'webRTCEnableChannel?': 'string',
              'webRTCEnablePrivate?': 'string',
              'webRTCEnableDirect?': 'string',
            }),
          }),
          'totalBroadcastRooms?': 'number.integer',
          'totalTriggeredEmails?': 'number.integer',
          'pushQueue?': 'number.integer',
          'integrations?': type({
            'totalIntegrations?': 'number.integer',
            'totalIncoming?': 'number.integer',
            'totalIncomingActive?': 'number.integer',
            'totalOutgoing?': 'number.integer',
            'totalOutgoingActive?': 'number.integer',
            'totalWithScriptEnabled?': 'number.integer',
          }),
          'enterprise?': type({
            'modules?': 'string[]',
            'tags?': 'string[]',
            'seatRequests?': 'number.integer',
            'livechatTags?': 'number.integer',
            'cannedResponses?': 'number.integer',
            'slas?': 'number.integer',
            'omnichannelRoomsWithPriorities?': 'number.integer',
            'omnichannelRoomsWithSlas?': 'number.integer',
            'businessUnits?': 'number.integer',
            'omnichannelPdfTranscriptSucceeded?': 'number.integer',
            'livechatMonitors?': 'number.integer',
          }),
          'teams?': type({
            'totalTeams?': 'number.integer',
            'totalRoomsInsideTeams?': 'number.integer',
            'totalDefaultRoomsInsideTeams?': 'number.integer',
          }),
          'totalRoomsWithStarred?': 'number.integer',
          'totalRoomsWithPinned?': 'number.integer',
          'totalUserTOTP?': 'number.integer',
          'totalUserEmail2fa?': 'number.integer',
          'totalPinned?': 'number.integer',
          'totalStarred?': 'number.integer',
          'totalLinkInvitation?': 'number.integer',
          'totalLinkInvitationUses?': 'number.integer',
          'totalEmailInvitation?': 'number.integer',
          'totalE2ERooms?': 'number.integer',
          'logoChange?': 'boolean',
          'showHomeButton?': 'boolean',
          'totalEncryptedMessages?': 'number.integer',
          'totalManuallyAddedUsers?': 'number.integer',
          'totalSubscriptionRoles?': 'number.integer',
          'totalUserRoles?': 'number.integer',
          'totalCustomRoles?': 'number.integer',
          'totalWebRTCCalls?': 'string',
          'uncaughtExceptionsCount?': 'number.integer',
          'push?': 'number.integer',
          'pushSecured?': 'boolean',
          'homeTitleChanged?': 'boolean',
          'homeBodyChanged?': 'boolean',
          'customCSSChanged?': 'boolean',
          'onLogoutCustomScriptChanged?': 'boolean',
          'loggedOutCustomScriptChanged?': 'boolean',
          'loggedInCustomScriptChanged?': 'boolean',
          'dailyPeakConnections?': 'number.integer',
          'maxMonthlyPeakConnections?': 'number.integer',
          'matrixFederation?': type({
            'enabled?': 'boolean',
            'maximumSizeOfPublicRoomsUsers?': 'boolean',
            'biggestRoom?': 'string',
            'smallestRoom?': 'string',
            'amountOfExternalUsers?': 'number.integer',
            'amountOfFederatedRooms?': 'number.integer',
            'externalConnectedServers?': type({
              'quantity?': 'number.integer',
              'servers?': type(type({})).array(),
            }),
          }),
          'createdAt?': 'string',
          '_updatedAt?': 'string',
          'statsToken?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1StatisticsHandler = defineHandler({
  query: {
    '~standard': type({
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'wizard?': type({
        'organizationType?': 'string',
        'industry?': 'string',
        'size?': 'string',
        'country?': 'string',
        'language?': 'string',
        'serverType?': 'string',
        'registerServer?': 'boolean',
      }),
      'uniqueId?': 'string',
      'installedAt?': 'string',
      'deploymentFingerprintHash?': 'string',
      'deploymentFingerprintVerified?': 'boolean',
      'version?': 'string',
      'tag?': 'string',
      'branch?': 'string',
      'totalUsers?': 'number.integer',
      'activeUsers?': 'number.integer',
      'activeGuests?': 'number.integer',
      'nonActiveUsers?': 'number.integer',
      'appUsers?': 'number.integer',
      'onlineUsers?': 'number.integer',
      'awayUsers?': 'number.integer',
      'busyUsers?': 'number.integer',
      'totalConnectedUsers?': 'number.integer',
      'offlineUsers?': 'number.integer',
      'userLanguages?': type({ 'none?': 'number.integer' }),
      'totalRooms?': 'number.integer',
      'totalChannels?': 'number.integer',
      'totalPrivateGroups?': 'number.integer',
      'totalDirect?': 'number.integer',
      'totalLivechat?': 'number.integer',
      'totalDiscussions?': 'number.integer',
      'totalThreads?': 'number.integer',
      'totalLivechatVisitors?': 'number.integer',
      'totalLivechatAgents?': 'number.integer',
      'totalLivechatManagers?': 'number.integer',
      'livechatEnabled?': 'boolean',
      'isDepartmentRemovalEnabled?': 'boolean',
      'omnichannelSources?': type(type({})).array(),
      'totalLivechatRoomsWithDepartment?': 'number.integer',
      'departments?': 'number.integer',
      'totalTriggers?': 'number.integer',
      'archivedDepartments?': 'number.integer',
      'totalCustomFields?': 'number.integer',
      'totalLivechatPublicCustomFields?': 'number.integer',
      'livechatAutomaticForwardingUnansweredChats?': 'boolean',
      'routingAlgorithm?': 'string',
      'onHoldEnabled?': 'string',
      'lastChattedAgentPreferred?': 'string',
      'assignNewConversationsToContactManager?': 'string',
      'visitorAbandonment?': 'string',
      'emailInboxes?': 'number.integer',
      'BusinessHours?': type({ 'total?': 'number.integer', 'strategy?': 'string' }),
      'chatsOnHold?': 'number.integer',
      'uniqueContactsOfLastMonth?': type({
        'contactsCount?': 'number.integer',
        'conversationsCount?': 'number.integer',
        'sources?': type(type({})).array(),
      }),
      'omnichannelContactsBySource?': type({
        'contactsCount?': 'number.integer',
        'conversationsCount?': 'number.integer',
        'sources?': type(type({})).array(),
      }),
      'totalChannelMessages?': 'number.integer',
      'uniqueContactsOfYesterday?': type({
        'contactsCount?': 'number.integer',
        'conversationsCount?': 'number.integer',
        'sources?': type(type({})).array(),
      }),
      'uniqueContactsOfLastWeek?': type({
        'contactsCount?': 'number.integer',
        'conversationsCount?': 'number.integer',
        'sources?': type(type({})).array(),
      }),
      'totalPrivateGroupMessages?': 'number.integer',
      'totalDiscussionsMessages?': 'number.integer',
      'totalDirectMessages?': 'number.integer',
      'totalLivechatMessages?': 'number.integer',
      'totalMessages?': 'number.integer',
      'lastLogin?': 'string',
      'lastMessageSentAt?': 'string',
      'lastSeenSubscription?': 'string',
      'os?': type({
        'type?': 'string',
        'platform?': 'string',
        'arch?': 'string',
        'release?': 'string',
        'uptime?': 'number',
        'loadavg?': 'number[]',
        'totalmem?': 'number.integer',
        'freemem?': 'number.integer',
        'cpus?': type(
          type({
            'model?': 'string',
            'speed?': 'number.integer',
            'times?': type({
              'user?': 'number.integer',
              'nice?': 'number.integer',
              'sys?': 'number.integer',
              'idle?': 'number.integer',
              'irq?': 'number.integer',
            }),
          }),
        ).array(),
      }),
      'process?': type({ 'nodeVersion?': 'string', 'pid?': 'number.integer', 'uptime?': 'number' }),
      'deploy?': type({ 'method?': 'string', 'platform?': 'string' }),
      'fips?': 'boolean',
      'readReceiptsEnabled?': 'boolean',
      'readReceiptsDetailed?': 'boolean',
      'enterpriseReady?': 'boolean',
      'fileStoreType?': 'string',
      'uploadsTotal?': 'number.integer',
      'uploadsTotalSize?': 'number.integer',
      'migration?': type({
        '_id?': 'string',
        '_updatedAt?': 'string',
        'locked?': 'boolean',
        'version?': 'number.integer',
      }),
      'instanceCount?': 'number.integer',
      'msEnabled?': 'boolean',
      'oplogEnabled?': 'boolean',
      'mongoVersion?': 'string',
      'mongoStorageEngine?': 'string',
      'apps?': type({
        'engineVersion?': 'string',
        'totalInstalled?': 'number.integer',
        'totalActive?': 'number.integer',
        'totalFailed?': 'number.integer',
        'totalPrivateApps?': 'number.integer',
        'totalPrivateAppsEnabled?': 'number.integer',
      }),
      'uniqueUsersOfYesterday?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueDevicesOfYesterday?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueUsersOfLastMonth?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueUsersOfLastWeek?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueOSOfYesterday?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueDevicesOfLastMonth?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueOSOfLastMonth?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueDevicesOfLastWeek?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'uniqueOSOfLastWeek?': type({
        'year?': 'number.integer',
        'month?': 'number.integer',
        'day?': 'number.integer',
        'data?': type(type({})).array(),
      }),
      'services?': type({
        'ldap?': type({
          'users?': 'number.integer',
          'enabled?': 'boolean',
          'loginFallback?': 'boolean',
          'encryption?': 'string',
          'mergeUsers?': 'boolean',
          'syncRoles?': 'string',
          'syncRolesAutoRemove?': 'string',
          'syncData?': 'string',
          'syncChannels?': 'string',
          'syncAvatar?': 'boolean',
          'groupFilter?': 'boolean',
          'backgroundSync?': type({
            'enabled?': 'string',
            'interval?': 'string',
            'newUsers?': 'string',
            'existingUsers?': 'string',
          }),
          'ee?': type({
            'syncActiveState?': 'string',
            'syncTeams?': 'string',
            'syncRoles?': 'string',
          }),
        }),
        'saml?': type({
          'enabled?': 'string',
          'users?': 'number.integer',
          'signatureValidationType?': 'string',
          'generateUsername?': 'string',
          'updateSubscriptionsOnLogin?': 'string',
          'syncRoles?': 'string',
          'userDataCustomFieldMap?': 'boolean',
        }),
        'cas?': type({
          'enabled?': 'boolean',
          'users?': 'number.integer',
          'allowUserCreation?': 'boolean',
          'alwaysSyncUserData?': 'boolean',
        }),
        'oauth?': type({
          'apple?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
          'github?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
          'gitlab?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
          'google?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
          'nextcloud?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
          'custom?': type({}),
        }),
      }),
      'importer?': type({
        'totalCSVImportedUsers?': 'number.integer',
        'totalHipchatEnterpriseImportedUsers?': 'number.integer',
        'totalSlackImportedUsers?': 'number.integer',
        'totalSlackUsersImportedUsers?': 'number.integer',
      }),
      'videoConf?': type({
        'videoConference?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
        'direct?': type({
          'calling?': 'number.integer',
          'started?': 'number.integer',
          'ended?': 'number.integer',
        }),
        'livechat?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
        'settings?': type({
          'provider?': 'string',
          'dms?': 'string',
          'channels?': 'string',
          'groups?': 'string',
          'teams?': 'string',
        }),
      }),
      'contactVerification?': type({
        'totalContacts?': 'number.integer',
        'totalUnknownContacts?': 'number.integer',
        'totalMergedContacts?': 'string',
        'totalConflicts?': 'number.integer',
        'totalResolvedConflicts?': 'string',
        'totalBlockedContacts?': 'number.integer',
        'totalPartiallyBlockedContacts?': 'number.integer',
        'totalFullyBlockedContacts?': 'number.integer',
        'totalVerifiedContacts?': 'number.integer',
        'avgChannelsPerContact?': 'number.integer',
        'totalContactsWithoutChannels?': 'number.integer',
        'totalImportedContacts?': 'string',
        'totalUpsellViews?': 'string',
        'totalUpsellClicks?': 'string',
      }),
      'dashboardCount?': 'number.integer',
      'messageAuditApply?': 'number.integer',
      'messageAuditLoad?': 'number.integer',
      'joinJitsiButton?': 'number.integer',
      'slashCommandsJitsi?': 'number.integer',
      'settings?': type({
        'accounts?': type({ 'account2fa?': 'boolean' }),
        'cannedResponses?': type({ 'cannedResponsesEnabled?': 'boolean' }),
        'e2ee?': type({
          'e2e?': 'boolean',
          'e2eDefaultDirectRoom?': 'boolean',
          'e2eDefaultPrivateRoom?': 'boolean',
        }),
        'email?': type({
          'smtp?': type({ 'smtpHost?': 'string', 'smtpPort?': 'string', 'fromEmail?': 'string' }),
        }),
        'fileUpload?': type({ 'fileUploadEnable?': 'boolean' }),
        'general?': type({
          'apps?': type({ 'frameworkDevMode?': 'string', 'frameworkEnable?': 'string' }),
          'nps?': type({ 'surveyEnabled?': 'boolean' }),
          'update?': type({ 'updateChecker?': 'boolean' }),
        }),
        'liveStreamAndBroadcasting?': type({ 'liveStream?': 'string', 'broadcasting?': 'string' }),
        'message?': type({
          'allowEditing?': 'boolean',
          'allowDeleting?': 'boolean',
          'allowUnrecognizedSlashCommand?': 'boolean',
          'allowBadWordsFilter?': 'boolean',
          'readReceiptEnabled?': 'boolean',
          'readReceiptStoreUsers?': 'boolean',
        }),
        'push?': type({ 'pushEnable?': 'boolean' }),
        'search?': type({ 'defaultProvider?': type({ 'globalSearchEnabled?': 'string' }) }),
        'threads?': type({ 'threadsEnabled?': 'boolean' }),
        'webRTC?': type({
          'webRTCEnableChannel?': 'string',
          'webRTCEnablePrivate?': 'string',
          'webRTCEnableDirect?': 'string',
        }),
      }),
      'totalBroadcastRooms?': 'number.integer',
      'totalTriggeredEmails?': 'number.integer',
      'pushQueue?': 'number.integer',
      'integrations?': type({
        'totalIntegrations?': 'number.integer',
        'totalIncoming?': 'number.integer',
        'totalIncomingActive?': 'number.integer',
        'totalOutgoing?': 'number.integer',
        'totalOutgoingActive?': 'number.integer',
        'totalWithScriptEnabled?': 'number.integer',
      }),
      'enterprise?': type({
        'modules?': 'string[]',
        'tags?': 'string[]',
        'seatRequests?': 'number.integer',
        'livechatTags?': 'number.integer',
        'cannedResponses?': 'number.integer',
        'slas?': 'number.integer',
        'omnichannelRoomsWithPriorities?': 'number.integer',
        'omnichannelRoomsWithSlas?': 'number.integer',
        'businessUnits?': 'number.integer',
        'omnichannelPdfTranscriptSucceeded?': 'number.integer',
        'livechatMonitors?': 'number.integer',
      }),
      'teams?': type({
        'totalTeams?': 'number.integer',
        'totalRoomsInsideTeams?': 'number.integer',
        'totalDefaultRoomsInsideTeams?': 'number.integer',
      }),
      'totalRoomsWithStarred?': 'number.integer',
      'totalRoomsWithPinned?': 'number.integer',
      'totalUserTOTP?': 'number.integer',
      'totalUserEmail2fa?': 'number.integer',
      'totalPinned?': 'number.integer',
      'totalStarred?': 'number.integer',
      'totalLinkInvitation?': 'number.integer',
      'totalLinkInvitationUses?': 'number.integer',
      'totalEmailInvitation?': 'number.integer',
      'totalE2ERooms?': 'number.integer',
      'logoChange?': 'boolean',
      'showHomeButton?': 'boolean',
      'totalEncryptedMessages?': 'number.integer',
      'totalManuallyAddedUsers?': 'number.integer',
      'totalSubscriptionRoles?': 'number.integer',
      'totalUserRoles?': 'number.integer',
      'totalCustomRoles?': 'number.integer',
      'totalWebRTCCalls?': 'string',
      'uncaughtExceptionsCount?': 'number.integer',
      'push?': 'number.integer',
      'pushSecured?': 'boolean',
      'homeTitleChanged?': 'boolean',
      'homeBodyChanged?': 'boolean',
      'customCSSChanged?': 'boolean',
      'onLogoutCustomScriptChanged?': 'boolean',
      'loggedOutCustomScriptChanged?': 'boolean',
      'loggedInCustomScriptChanged?': 'boolean',
      'dailyPeakConnections?': 'number.integer',
      'maxMonthlyPeakConnections?': 'number.integer',
      'matrixFederation?': type({
        'enabled?': 'boolean',
        'maximumSizeOfPublicRoomsUsers?': 'boolean',
        'biggestRoom?': 'string',
        'smallestRoom?': 'string',
        'amountOfExternalUsers?': 'number.integer',
        'amountOfFederatedRooms?': 'number.integer',
        'externalConnectedServers?': type({
          'quantity?': 'number.integer',
          'servers?': type(type({})).array(),
        }),
      }),
      'createdAt?': 'string',
      '_updatedAt?': 'string',
      'statsToken?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1StatisticsTelemetryHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      params: type(
        type({
          eventName: type("'slashCommandsStats' | 'updateCounter'").describe(
            'The event type. Either `slashCommandsStats` or `updateCounter`.',
          ),
          'timestamp?': type('number').describe(
            'The time the event happened, as a Unix timestamp in milliseconds.',
          ),
          'command?': type('string').describe(
            "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
          ),
          'settingsId?': type('string').describe(
            'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
          ),
        }),
      )
        .array()
        .describe('The list of telemetry events to send. Each event is an object.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1EngagementDashboardUsersNewUsersHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'days?': type(type({ 'day?': 'string', 'users?': 'number.integer' })).array(),
      'period?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
      'yesterday?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardUsersActiveUsersHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'month?': type(
        type({
          'usersList?': 'string[]',
          'users?': 'number.integer',
          'day?': 'number.integer',
          'month?': 'number.integer',
          'year?': 'number.integer',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'week?': type(
        type({
          'users?': 'number.integer',
          'hour?': 'number.integer',
          'day?': 'number.integer',
          'month?': 'number.integer',
          'year?': 'number.integer',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardUsersChatBusierHourlyDataHandler = defineHandler({
  query: { '~standard': type({ start: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'hours?': type(type({ 'users?': 'number.integer', 'hour?': 'number.integer' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardUsersChatBusierWeeklyDataHandler = defineHandler({
  query: { '~standard': type({ start: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'month?': type(
        type({
          'users?': 'number.integer',
          'day?': 'number.integer',
          'month?': 'number.integer',
          'year?': 'number.integer',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardMessagesMessagesSentHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'days?': type(type({ 'day?': 'string', 'messages?': 'number.integer' })).array(),
      'period?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
      'yesterday?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardMessagesOriginHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'origins?': type(type({ 'messages?': 'number.integer', 't?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardMessagesTopFivePopularChannelsHandler = defineHandler({
  query: { '~standard': type({ start: 'string', end: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'channels?': type(
        type({
          'messages?': 'number.integer',
          't?': 'string',
          'name?': 'string',
          'usernames?': type(type({})).array(),
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1EngagementDashboardChannelsListHandler = defineHandler({
  query: {
    '~standard': type({
      start: 'string',
      end: 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'channels?': type(
        type({
          'room?': type({
            '_id?': 'string',
            'name?': 'string',
            'ts?': 'string',
            't?': 'string',
            '_updatedAt?': 'string',
          }),
          'messages?': 'number.integer',
          'lastWeekMessages?': 'number.integer',
          'diffFromLastWeek?': 'number.integer',
        }),
      ).array(),
      'total?': 'number.integer',
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})
