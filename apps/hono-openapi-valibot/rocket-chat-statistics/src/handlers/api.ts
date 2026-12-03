import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AuthorizationErrorResponse,
  ForbiddenErrorResponse,
  KeyErrorResponse,
  TrueSuccessResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/statistics.list',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Get Statistics List',
      description:
        'Get statistics about the Rocket.Chat workspace. \n\nPermission required: `view-statistics` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters, retired OAuth provider statistics, and the `allowUnsafeQueryAndFieldsApiParamsEnabled` field. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n|8.7.0             | Added the `fips` field to statistics records. |        \n|0.51.0            | Added       |',
      operationId: 'get-api-v1-statistics.list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    statistics: v.array(
                      v.partial(
                        v.object({
                          _id: v.string(),
                          wizard: v.partial(
                            v.object({
                              organizationType: v.string(),
                              industry: v.string(),
                              size: v.string(),
                              country: v.string(),
                              language: v.string(),
                              serverType: v.string(),
                              registerServer: v.boolean(),
                            }),
                          ),
                          uniqueId: v.string(),
                          installedAt: v.string(),
                          deploymentFingerprintHash: v.string(),
                          deploymentFingerprintVerified: v.boolean(),
                          version: v.string(),
                          tag: v.string(),
                          branch: v.string(),
                          totalUsers: v.pipe(v.number(), v.integer()),
                          activeUsers: v.pipe(v.number(), v.integer()),
                          activeGuests: v.pipe(v.number(), v.integer()),
                          nonActiveUsers: v.pipe(v.number(), v.integer()),
                          appUsers: v.pipe(v.number(), v.integer()),
                          onlineUsers: v.pipe(v.number(), v.integer()),
                          awayUsers: v.pipe(v.number(), v.integer()),
                          busyUsers: v.pipe(v.number(), v.integer()),
                          totalConnectedUsers: v.pipe(v.number(), v.integer()),
                          offlineUsers: v.pipe(v.number(), v.integer()),
                          userLanguages: v.partial(
                            v.object({ none: v.pipe(v.number(), v.integer()) }),
                          ),
                          totalRooms: v.pipe(v.number(), v.integer()),
                          totalChannels: v.pipe(v.number(), v.integer()),
                          totalPrivateGroups: v.pipe(v.number(), v.integer()),
                          totalDirect: v.pipe(v.number(), v.integer()),
                          totalLivechat: v.pipe(v.number(), v.integer()),
                          totalDiscussions: v.pipe(v.number(), v.integer()),
                          totalThreads: v.pipe(v.number(), v.integer()),
                          totalLivechatVisitors: v.pipe(v.number(), v.integer()),
                          totalLivechatAgents: v.pipe(v.number(), v.integer()),
                          totalLivechatManagers: v.pipe(v.number(), v.integer()),
                          livechatEnabled: v.boolean(),
                          isDepartmentRemovalEnabled: v.boolean(),
                          omnichannelSources: v.array(v.partial(v.object({}))),
                          totalLivechatRoomsWithDepartment: v.pipe(v.number(), v.integer()),
                          departments: v.pipe(v.number(), v.integer()),
                          totalTriggers: v.pipe(v.number(), v.integer()),
                          archivedDepartments: v.pipe(v.number(), v.integer()),
                          totalCustomFields: v.pipe(v.number(), v.integer()),
                          totalLivechatPublicCustomFields: v.pipe(v.number(), v.integer()),
                          livechatAutomaticForwardingUnansweredChats: v.boolean(),
                          routingAlgorithm: v.string(),
                          onHoldEnabled: v.string(),
                          lastChattedAgentPreferred: v.string(),
                          assignNewConversationsToContactManager: v.string(),
                          visitorAbandonment: v.string(),
                          emailInboxes: v.pipe(v.number(), v.integer()),
                          BusinessHours: v.partial(
                            v.object({
                              total: v.pipe(v.number(), v.integer()),
                              strategy: v.string(),
                            }),
                          ),
                          chatsOnHold: v.pipe(v.number(), v.integer()),
                          uniqueContactsOfLastMonth: v.partial(
                            v.object({
                              contactsCount: v.pipe(v.number(), v.integer()),
                              conversationsCount: v.pipe(v.number(), v.integer()),
                              sources: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          omnichannelContactsBySource: v.partial(
                            v.object({
                              contactsCount: v.pipe(v.number(), v.integer()),
                              conversationsCount: v.pipe(v.number(), v.integer()),
                              sources: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          totalChannelMessages: v.pipe(v.number(), v.integer()),
                          uniqueContactsOfYesterday: v.partial(
                            v.object({
                              contactsCount: v.pipe(v.number(), v.integer()),
                              conversationsCount: v.pipe(v.number(), v.integer()),
                              sources: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueContactsOfLastWeek: v.partial(
                            v.object({
                              contactsCount: v.pipe(v.number(), v.integer()),
                              conversationsCount: v.pipe(v.number(), v.integer()),
                              sources: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          totalPrivateGroupMessages: v.pipe(v.number(), v.integer()),
                          totalDiscussionsMessages: v.pipe(v.number(), v.integer()),
                          totalDirectMessages: v.pipe(v.number(), v.integer()),
                          totalLivechatMessages: v.pipe(v.number(), v.integer()),
                          totalMessages: v.pipe(v.number(), v.integer()),
                          lastLogin: v.string(),
                          lastMessageSentAt: v.string(),
                          lastSeenSubscription: v.string(),
                          os: v.partial(
                            v.object({
                              type: v.string(),
                              platform: v.string(),
                              arch: v.string(),
                              release: v.string(),
                              uptime: v.number(),
                              loadavg: v.array(v.number()),
                              totalmem: v.pipe(v.number(), v.integer()),
                              freemem: v.pipe(v.number(), v.integer()),
                              cpus: v.array(
                                v.partial(
                                  v.object({
                                    model: v.string(),
                                    speed: v.pipe(v.number(), v.integer()),
                                    times: v.partial(
                                      v.object({
                                        user: v.pipe(v.number(), v.integer()),
                                        nice: v.pipe(v.number(), v.integer()),
                                        sys: v.pipe(v.number(), v.integer()),
                                        idle: v.pipe(v.number(), v.integer()),
                                        irq: v.pipe(v.number(), v.integer()),
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          process: v.partial(
                            v.object({
                              nodeVersion: v.string(),
                              pid: v.pipe(v.number(), v.integer()),
                              uptime: v.number(),
                            }),
                          ),
                          deploy: v.partial(v.object({ method: v.string(), platform: v.string() })),
                          fips: v.boolean(),
                          readReceiptsEnabled: v.boolean(),
                          readReceiptsDetailed: v.boolean(),
                          enterpriseReady: v.boolean(),
                          fileStoreType: v.string(),
                          uploadsTotal: v.pipe(v.number(), v.integer()),
                          uploadsTotalSize: v.pipe(v.number(), v.integer()),
                          migration: v.partial(
                            v.object({
                              _id: v.string(),
                              _updatedAt: v.string(),
                              locked: v.boolean(),
                              version: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          instanceCount: v.pipe(v.number(), v.integer()),
                          msEnabled: v.boolean(),
                          oplogEnabled: v.boolean(),
                          mongoVersion: v.string(),
                          mongoStorageEngine: v.string(),
                          apps: v.partial(
                            v.object({
                              engineVersion: v.string(),
                              totalInstalled: v.pipe(v.number(), v.integer()),
                              totalActive: v.pipe(v.number(), v.integer()),
                              totalFailed: v.pipe(v.number(), v.integer()),
                              totalPrivateApps: v.pipe(v.number(), v.integer()),
                              totalPrivateAppsEnabled: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          uniqueUsersOfYesterday: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueDevicesOfYesterday: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueUsersOfLastMonth: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueUsersOfLastWeek: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueOSOfYesterday: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueDevicesOfLastMonth: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueOSOfLastMonth: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueDevicesOfLastWeek: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          uniqueOSOfLastWeek: v.partial(
                            v.object({
                              year: v.pipe(v.number(), v.integer()),
                              month: v.pipe(v.number(), v.integer()),
                              day: v.pipe(v.number(), v.integer()),
                              data: v.array(v.partial(v.object({}))),
                            }),
                          ),
                          services: v.partial(
                            v.object({
                              ldap: v.partial(
                                v.object({
                                  users: v.pipe(v.number(), v.integer()),
                                  enabled: v.boolean(),
                                  loginFallback: v.boolean(),
                                  encryption: v.string(),
                                  mergeUsers: v.boolean(),
                                  syncRoles: v.string(),
                                  syncRolesAutoRemove: v.string(),
                                  syncData: v.string(),
                                  syncChannels: v.string(),
                                  syncAvatar: v.boolean(),
                                  groupFilter: v.boolean(),
                                  backgroundSync: v.partial(
                                    v.object({
                                      enabled: v.string(),
                                      interval: v.string(),
                                      newUsers: v.string(),
                                      existingUsers: v.string(),
                                    }),
                                  ),
                                  ee: v.partial(
                                    v.object({
                                      syncActiveState: v.string(),
                                      syncTeams: v.string(),
                                      syncRoles: v.string(),
                                    }),
                                  ),
                                }),
                              ),
                              saml: v.partial(
                                v.object({
                                  enabled: v.string(),
                                  users: v.pipe(v.number(), v.integer()),
                                  signatureValidationType: v.string(),
                                  generateUsername: v.string(),
                                  updateSubscriptionsOnLogin: v.string(),
                                  syncRoles: v.string(),
                                  userDataCustomFieldMap: v.boolean(),
                                }),
                              ),
                              cas: v.partial(
                                v.object({
                                  enabled: v.boolean(),
                                  users: v.pipe(v.number(), v.integer()),
                                  allowUserCreation: v.boolean(),
                                  alwaysSyncUserData: v.boolean(),
                                }),
                              ),
                              oauth: v.partial(
                                v.object({
                                  apple: v.partial(
                                    v.object({
                                      enabled: v.boolean(),
                                      users: v.pipe(v.number(), v.integer()),
                                    }),
                                  ),
                                  github: v.partial(
                                    v.object({
                                      enabled: v.boolean(),
                                      users: v.pipe(v.number(), v.integer()),
                                    }),
                                  ),
                                  gitlab: v.partial(
                                    v.object({
                                      enabled: v.boolean(),
                                      users: v.pipe(v.number(), v.integer()),
                                    }),
                                  ),
                                  google: v.partial(
                                    v.object({
                                      enabled: v.boolean(),
                                      users: v.pipe(v.number(), v.integer()),
                                    }),
                                  ),
                                  nextcloud: v.partial(
                                    v.object({
                                      enabled: v.boolean(),
                                      users: v.pipe(v.number(), v.integer()),
                                    }),
                                  ),
                                  custom: v.partial(v.object({})),
                                }),
                              ),
                            }),
                          ),
                          importer: v.partial(
                            v.object({
                              totalCSVImportedUsers: v.pipe(v.number(), v.integer()),
                              totalHipchatEnterpriseImportedUsers: v.pipe(v.number(), v.integer()),
                              totalSlackImportedUsers: v.pipe(v.number(), v.integer()),
                              totalSlackUsersImportedUsers: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          videoConf: v.partial(
                            v.object({
                              videoConference: v.partial(
                                v.object({
                                  started: v.pipe(v.number(), v.integer()),
                                  ended: v.pipe(v.number(), v.integer()),
                                }),
                              ),
                              direct: v.partial(
                                v.object({
                                  calling: v.pipe(v.number(), v.integer()),
                                  started: v.pipe(v.number(), v.integer()),
                                  ended: v.pipe(v.number(), v.integer()),
                                }),
                              ),
                              livechat: v.partial(
                                v.object({
                                  started: v.pipe(v.number(), v.integer()),
                                  ended: v.pipe(v.number(), v.integer()),
                                }),
                              ),
                              settings: v.partial(
                                v.object({
                                  provider: v.string(),
                                  dms: v.string(),
                                  channels: v.string(),
                                  groups: v.string(),
                                  teams: v.string(),
                                }),
                              ),
                            }),
                          ),
                          contactVerification: v.partial(
                            v.object({
                              totalContacts: v.pipe(v.number(), v.integer()),
                              totalUnknownContacts: v.pipe(v.number(), v.integer()),
                              totalMergedContacts: v.string(),
                              totalConflicts: v.pipe(v.number(), v.integer()),
                              totalResolvedConflicts: v.string(),
                              totalBlockedContacts: v.pipe(v.number(), v.integer()),
                              totalPartiallyBlockedContacts: v.pipe(v.number(), v.integer()),
                              totalFullyBlockedContacts: v.pipe(v.number(), v.integer()),
                              totalVerifiedContacts: v.pipe(v.number(), v.integer()),
                              avgChannelsPerContact: v.pipe(v.number(), v.integer()),
                              totalContactsWithoutChannels: v.pipe(v.number(), v.integer()),
                              totalImportedContacts: v.string(),
                              totalUpsellViews: v.string(),
                              totalUpsellClicks: v.string(),
                            }),
                          ),
                          dashboardCount: v.pipe(v.number(), v.integer()),
                          messageAuditApply: v.pipe(v.number(), v.integer()),
                          messageAuditLoad: v.pipe(v.number(), v.integer()),
                          joinJitsiButton: v.pipe(v.number(), v.integer()),
                          slashCommandsJitsi: v.pipe(v.number(), v.integer()),
                          settings: v.partial(
                            v.object({
                              accounts: v.partial(v.object({ account2fa: v.boolean() })),
                              cannedResponses: v.partial(
                                v.object({ cannedResponsesEnabled: v.boolean() }),
                              ),
                              e2ee: v.partial(
                                v.object({
                                  e2e: v.boolean(),
                                  e2eDefaultDirectRoom: v.boolean(),
                                  e2eDefaultPrivateRoom: v.boolean(),
                                }),
                              ),
                              email: v.partial(
                                v.object({
                                  smtp: v.partial(
                                    v.object({
                                      smtpHost: v.string(),
                                      smtpPort: v.string(),
                                      fromEmail: v.string(),
                                    }),
                                  ),
                                }),
                              ),
                              fileUpload: v.partial(v.object({ fileUploadEnable: v.boolean() })),
                              general: v.partial(
                                v.object({
                                  apps: v.partial(
                                    v.object({
                                      frameworkDevMode: v.string(),
                                      frameworkEnable: v.string(),
                                    }),
                                  ),
                                  nps: v.partial(v.object({ surveyEnabled: v.boolean() })),
                                  update: v.partial(v.object({ updateChecker: v.boolean() })),
                                }),
                              ),
                              liveStreamAndBroadcasting: v.partial(
                                v.object({ liveStream: v.string(), broadcasting: v.string() }),
                              ),
                              message: v.partial(
                                v.object({
                                  allowEditing: v.boolean(),
                                  allowDeleting: v.boolean(),
                                  allowUnrecognizedSlashCommand: v.boolean(),
                                  allowBadWordsFilter: v.boolean(),
                                  readReceiptEnabled: v.boolean(),
                                  readReceiptStoreUsers: v.boolean(),
                                }),
                              ),
                              push: v.partial(v.object({ pushEnable: v.boolean() })),
                              search: v.partial(
                                v.object({
                                  defaultProvider: v.partial(
                                    v.object({ globalSearchEnabled: v.string() }),
                                  ),
                                }),
                              ),
                              threads: v.partial(v.object({ threadsEnabled: v.boolean() })),
                              webRTC: v.partial(
                                v.object({
                                  webRTCEnableChannel: v.string(),
                                  webRTCEnablePrivate: v.string(),
                                  webRTCEnableDirect: v.string(),
                                }),
                              ),
                            }),
                          ),
                          totalBroadcastRooms: v.pipe(v.number(), v.integer()),
                          totalTriggeredEmails: v.pipe(v.number(), v.integer()),
                          pushQueue: v.pipe(v.number(), v.integer()),
                          integrations: v.partial(
                            v.object({
                              totalIntegrations: v.pipe(v.number(), v.integer()),
                              totalIncoming: v.pipe(v.number(), v.integer()),
                              totalIncomingActive: v.pipe(v.number(), v.integer()),
                              totalOutgoing: v.pipe(v.number(), v.integer()),
                              totalOutgoingActive: v.pipe(v.number(), v.integer()),
                              totalWithScriptEnabled: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          enterprise: v.partial(
                            v.object({
                              modules: v.array(v.string()),
                              tags: v.array(v.string()),
                              seatRequests: v.pipe(v.number(), v.integer()),
                              livechatTags: v.pipe(v.number(), v.integer()),
                              cannedResponses: v.pipe(v.number(), v.integer()),
                              slas: v.pipe(v.number(), v.integer()),
                              omnichannelRoomsWithPriorities: v.pipe(v.number(), v.integer()),
                              omnichannelRoomsWithSlas: v.pipe(v.number(), v.integer()),
                              businessUnits: v.pipe(v.number(), v.integer()),
                              omnichannelPdfTranscriptSucceeded: v.pipe(v.number(), v.integer()),
                              livechatMonitors: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          teams: v.partial(
                            v.object({
                              totalTeams: v.pipe(v.number(), v.integer()),
                              totalRoomsInsideTeams: v.pipe(v.number(), v.integer()),
                              totalDefaultRoomsInsideTeams: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          totalRoomsWithStarred: v.pipe(v.number(), v.integer()),
                          totalRoomsWithPinned: v.pipe(v.number(), v.integer()),
                          totalUserTOTP: v.pipe(v.number(), v.integer()),
                          totalUserEmail2fa: v.pipe(v.number(), v.integer()),
                          totalPinned: v.pipe(v.number(), v.integer()),
                          totalStarred: v.pipe(v.number(), v.integer()),
                          totalLinkInvitation: v.pipe(v.number(), v.integer()),
                          totalLinkInvitationUses: v.pipe(v.number(), v.integer()),
                          totalEmailInvitation: v.pipe(v.number(), v.integer()),
                          totalE2ERooms: v.pipe(v.number(), v.integer()),
                          logoChange: v.boolean(),
                          showHomeButton: v.boolean(),
                          totalEncryptedMessages: v.pipe(v.number(), v.integer()),
                          totalManuallyAddedUsers: v.pipe(v.number(), v.integer()),
                          totalSubscriptionRoles: v.pipe(v.number(), v.integer()),
                          totalUserRoles: v.pipe(v.number(), v.integer()),
                          totalCustomRoles: v.pipe(v.number(), v.integer()),
                          totalWebRTCCalls: v.string(),
                          uncaughtExceptionsCount: v.pipe(v.number(), v.integer()),
                          push: v.pipe(v.number(), v.integer()),
                          pushSecured: v.boolean(),
                          homeTitleChanged: v.boolean(),
                          homeBodyChanged: v.boolean(),
                          customCSSChanged: v.boolean(),
                          onLogoutCustomScriptChanged: v.boolean(),
                          loggedOutCustomScriptChanged: v.boolean(),
                          loggedInCustomScriptChanged: v.boolean(),
                          dailyPeakConnections: v.pipe(v.number(), v.integer()),
                          maxMonthlyPeakConnections: v.pipe(v.number(), v.integer()),
                          matrixFederation: v.partial(
                            v.object({
                              enabled: v.boolean(),
                              maximumSizeOfPublicRoomsUsers: v.boolean(),
                              biggestRoom: v.string(),
                              smallestRoom: v.string(),
                              amountOfExternalUsers: v.pipe(v.number(), v.integer()),
                              amountOfFederatedRooms: v.pipe(v.number(), v.integer()),
                              externalConnectedServers: v.partial(
                                v.object({
                                  quantity: v.pipe(v.number(), v.integer()),
                                  servers: v.array(v.partial(v.object({}))),
                                }),
                              ),
                            }),
                          ),
                          createdAt: v.string(),
                          _updatedAt: v.string(),
                          statsToken: v.string(),
                        }),
                      ),
                    ),
                    count: v.pipe(v.number(), v.integer()),
                    offset: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    statistics: [
                      {
                        _id: '6a708537c8fc3c65b1808baf',
                        wizard: {
                          organizationType: '',
                          industry: '',
                          size: '',
                          country: '',
                          language: '',
                          serverType: '',
                          registerServer: false,
                        },
                        uniqueId: '2d3ad4fb-d515-4f09-8f02-0f186c8cc929',
                        installedAt: '2026-08-03T12:10:10.817Z',
                        deploymentFingerprintHash: '',
                        deploymentFingerprintVerified: true,
                        version: '8.7.0-rc.3',
                        tag: null,
                        branch: null,
                        totalUsers: 0,
                        activeUsers: 0,
                        activeGuests: 0,
                        nonActiveUsers: 0,
                        appUsers: 0,
                        onlineUsers: 0,
                        awayUsers: 0,
                        busyUsers: 0,
                        totalConnectedUsers: 0,
                        offlineUsers: 0,
                        userLanguages: { none: 0 },
                        totalRooms: 0,
                        totalChannels: 0,
                        totalPrivateGroups: 0,
                        totalDirect: 0,
                        totalLivechat: 0,
                        totalDiscussions: 0,
                        totalThreads: 0,
                        totalLivechatVisitors: 0,
                        totalLivechatAgents: 0,
                        totalLivechatManagers: 0,
                        livechatEnabled: true,
                        isDepartmentRemovalEnabled: false,
                        omnichannelSources: [],
                        totalLivechatRoomsWithDepartment: 0,
                        departments: 0,
                        totalTriggers: 0,
                        archivedDepartments: 0,
                        totalCustomFields: 0,
                        totalLivechatPublicCustomFields: 0,
                        livechatAutomaticForwardingUnansweredChats: true,
                        routingAlgorithm: 'Auto_Selection',
                        onHoldEnabled: null,
                        lastChattedAgentPreferred: null,
                        assignNewConversationsToContactManager: null,
                        visitorAbandonment: null,
                        emailInboxes: 0,
                        BusinessHours: { total: 0, strategy: '' },
                        chatsOnHold: 0,
                        uniqueContactsOfLastMonth: {
                          contactsCount: 0,
                          conversationsCount: 0,
                          sources: [],
                        },
                        omnichannelContactsBySource: {
                          contactsCount: 0,
                          conversationsCount: 0,
                          sources: [],
                        },
                        totalChannelMessages: 0,
                        uniqueContactsOfYesterday: {
                          contactsCount: 0,
                          conversationsCount: 0,
                          sources: [],
                        },
                        uniqueContactsOfLastWeek: {
                          contactsCount: 0,
                          conversationsCount: 0,
                          sources: [],
                        },
                        totalPrivateGroupMessages: 0,
                        totalDiscussionsMessages: 0,
                        totalDirectMessages: 0,
                        totalLivechatMessages: 0,
                        totalMessages: 0,
                        lastLogin: '',
                        lastMessageSentAt: null,
                        lastSeenSubscription: '',
                        os: {
                          type: 'Linux',
                          platform: 'linux',
                          arch: 'x64',
                          release: '6.17.0-1017-aws',
                          uptime: 2119.94,
                          loadavg: [6.92, 5.81, 3.52],
                          totalmem: 8220839936,
                          freemem: 3768729600,
                          cpus: [
                            {
                              model: 'AMD EPYC 7571',
                              speed: 0,
                              times: { user: 404110, nice: 0, sys: 206780, idle: 1425940, irq: 0 },
                            },
                            {
                              model: 'AMD EPYC 7571',
                              speed: 0,
                              times: { user: 416850, nice: 0, sys: 203030, idle: 1418740, irq: 0 },
                            },
                          ],
                        },
                        process: { nodeVersion: 'v22.22.3', pid: 1, uptime: 74.175831587 },
                        deploy: { method: 'docker', platform: 'helm-chart' },
                        fips: true,
                        readReceiptsEnabled: false,
                        readReceiptsDetailed: false,
                        enterpriseReady: true,
                        fileStoreType: 'GridFS',
                        uploadsTotal: 0,
                        uploadsTotalSize: 0,
                        migration: {
                          _id: 'control',
                          _updatedAt: '2026-08-03T12:10:13.492Z',
                          locked: false,
                          version: 335,
                        },
                        instanceCount: 0,
                        msEnabled: true,
                        oplogEnabled: false,
                        mongoVersion: '8.0.0',
                        mongoStorageEngine: 'unknown',
                        apps: {
                          engineVersion: '1.65.1-rc.0',
                          totalInstalled: 0,
                          totalActive: 0,
                          totalFailed: 0,
                          totalPrivateApps: 0,
                          totalPrivateAppsEnabled: 0,
                        },
                        uniqueUsersOfYesterday: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueDevicesOfYesterday: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueUsersOfLastMonth: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueUsersOfLastWeek: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueOSOfYesterday: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueDevicesOfLastMonth: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueOSOfLastMonth: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueDevicesOfLastWeek: { year: 2026, month: 8, day: 2, data: [] },
                        uniqueOSOfLastWeek: { year: 2026, month: 8, day: 2, data: [] },
                        services: {
                          ldap: {
                            users: 0,
                            enabled: false,
                            loginFallback: false,
                            encryption: 'plain',
                            mergeUsers: false,
                            syncRoles: null,
                            syncRolesAutoRemove: null,
                            syncData: null,
                            syncChannels: null,
                            syncAvatar: true,
                            groupFilter: false,
                            backgroundSync: {
                              enabled: null,
                              interval: null,
                              newUsers: null,
                              existingUsers: null,
                            },
                            ee: { syncActiveState: null, syncTeams: null, syncRoles: null },
                          },
                          saml: {
                            enabled: null,
                            users: 0,
                            signatureValidationType: null,
                            generateUsername: null,
                            updateSubscriptionsOnLogin: null,
                            syncRoles: null,
                            userDataCustomFieldMap: false,
                          },
                          cas: {
                            enabled: false,
                            users: 0,
                            allowUserCreation: true,
                            alwaysSyncUserData: true,
                          },
                          oauth: {
                            apple: { enabled: false, users: 0 },
                            github: { enabled: false, users: 0 },
                            gitlab: { enabled: false, users: 0 },
                            google: { enabled: false, users: 0 },
                            nextcloud: { enabled: false, users: 0 },
                            custom: {},
                          },
                        },
                        importer: {
                          totalCSVImportedUsers: 0,
                          totalHipchatEnterpriseImportedUsers: 0,
                          totalSlackImportedUsers: 0,
                          totalSlackUsersImportedUsers: 0,
                        },
                        videoConf: {
                          videoConference: { started: 0, ended: 0 },
                          direct: { calling: 0, started: 0, ended: 0 },
                          livechat: { started: 0, ended: 0 },
                          settings: {
                            provider: '',
                            dms: null,
                            channels: null,
                            groups: null,
                            teams: null,
                          },
                        },
                        contactVerification: {
                          totalContacts: 0,
                          totalUnknownContacts: 0,
                          totalMergedContacts: null,
                          totalConflicts: 0,
                          totalResolvedConflicts: null,
                          totalBlockedContacts: 0,
                          totalPartiallyBlockedContacts: 0,
                          totalFullyBlockedContacts: 0,
                          totalVerifiedContacts: 0,
                          avgChannelsPerContact: 0,
                          totalContactsWithoutChannels: 0,
                          totalImportedContacts: null,
                          totalUpsellViews: null,
                          totalUpsellClicks: null,
                        },
                        dashboardCount: 0,
                        messageAuditApply: 0,
                        messageAuditLoad: 0,
                        joinJitsiButton: 0,
                        slashCommandsJitsi: 0,
                        settings: {
                          accounts: { account2fa: true },
                          cannedResponses: { cannedResponsesEnabled: true },
                          e2ee: {
                            e2e: false,
                            e2eDefaultDirectRoom: false,
                            e2eDefaultPrivateRoom: false,
                          },
                          email: { smtp: { smtpHost: '', smtpPort: '', fromEmail: '' } },
                          fileUpload: { fileUploadEnable: true },
                          general: {
                            apps: { frameworkDevMode: null, frameworkEnable: null },
                            nps: { surveyEnabled: true },
                            update: { updateChecker: true },
                          },
                          liveStreamAndBroadcasting: { liveStream: null, broadcasting: null },
                          message: {
                            allowEditing: true,
                            allowDeleting: true,
                            allowUnrecognizedSlashCommand: false,
                            allowBadWordsFilter: false,
                            readReceiptEnabled: false,
                            readReceiptStoreUsers: false,
                          },
                          push: { pushEnable: true },
                          search: { defaultProvider: { globalSearchEnabled: null } },
                          threads: { threadsEnabled: true },
                          webRTC: {
                            webRTCEnableChannel: null,
                            webRTCEnablePrivate: null,
                            webRTCEnableDirect: null,
                          },
                        },
                        totalBroadcastRooms: 0,
                        totalTriggeredEmails: 0,
                        pushQueue: 0,
                        integrations: {
                          totalIntegrations: 0,
                          totalIncoming: 0,
                          totalIncomingActive: 0,
                          totalOutgoing: 0,
                          totalOutgoingActive: 0,
                          totalWithScriptEnabled: 0,
                        },
                        enterprise: {
                          modules: [
                            'auditing',
                            'canned-responses',
                            'ldap-enterprise',
                            'livechat-enterprise',
                            'voip-enterprise',
                            'omnichannel-mobile-enterprise',
                            'engagement-dashboard',
                            'push-privacy',
                            'scalability',
                            'teams-mention',
                            'saml-enterprise',
                            'oauth-enterprise',
                            'device-management',
                            'federation',
                            'videoconference-enterprise',
                            'message-read-receipt',
                            'outlook-calendar',
                            'hide-watermark',
                            'custom-roles',
                            'accessibility-certification',
                            'fips',
                          ],
                          tags: ['Commercial'],
                          seatRequests: 0,
                          livechatTags: 0,
                          cannedResponses: 0,
                          slas: 0,
                          omnichannelRoomsWithPriorities: 0,
                          omnichannelRoomsWithSlas: 0,
                          businessUnits: 0,
                          omnichannelPdfTranscriptSucceeded: 0,
                          livechatMonitors: 0,
                        },
                        teams: {
                          totalTeams: 0,
                          totalRoomsInsideTeams: 0,
                          totalDefaultRoomsInsideTeams: 0,
                        },
                        totalRoomsWithStarred: 0,
                        totalRoomsWithPinned: 0,
                        totalUserTOTP: 0,
                        totalUserEmail2fa: 0,
                        totalPinned: 0,
                        totalStarred: 0,
                        totalLinkInvitation: 0,
                        totalLinkInvitationUses: 0,
                        totalEmailInvitation: 0,
                        totalE2ERooms: 0,
                        logoChange: false,
                        showHomeButton: true,
                        totalEncryptedMessages: 0,
                        totalManuallyAddedUsers: 0,
                        totalSubscriptionRoles: 3,
                        totalUserRoles: 11,
                        totalCustomRoles: 0,
                        totalWebRTCCalls: null,
                        uncaughtExceptionsCount: 0,
                        push: 3,
                        pushSecured: false,
                        homeTitleChanged: false,
                        homeBodyChanged: false,
                        customCSSChanged: false,
                        onLogoutCustomScriptChanged: false,
                        loggedOutCustomScriptChanged: false,
                        loggedInCustomScriptChanged: false,
                        dailyPeakConnections: 0,
                        maxMonthlyPeakConnections: 0,
                        matrixFederation: {
                          enabled: false,
                          maximumSizeOfPublicRoomsUsers: false,
                          biggestRoom: null,
                          smallestRoom: null,
                          amountOfExternalUsers: 0,
                          amountOfFederatedRooms: 0,
                          externalConnectedServers: { quantity: 0, servers: [] },
                        },
                        createdAt: '2026-08-03T12:10:31.265Z',
                        _updatedAt: '2026-08-03T12:10:31.426Z',
                        statsToken:
                          'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ3b3Jrc3BhY2VJZCI6IiIsInVuaXF1ZUlkIjoiMmQzYWQ0ZmItZDUxNS00ZjA5LThmMDItMGYxODZjOGNjOTI5IiwicmVjb3JkSWQiOiI2YTcwODUzN2M4ZmMzYzY1YjE4MDhiYWYiLCJ0aW1lc3RhbXAiOiIyMDI2LTA4LTAzVDEyOjEwOjMxLjQwNzk5NzEyOFoiLCJpbmZvIjp7InRvdGFsVXNlcnMiOjAsImFjdGl2ZVVzZXJzIjowLCJ0b3RhbENvbm5lY3RlZFVzZXJzIjowLCJvbW5pQ2hhbm5lbENvbnZlcnNhdGlvbnMiOjAsInRvdGFsUm9vbXMiOjAsInRvdGFsTWVzc2FnZXMiOjAsInVwbG9hZHNUb3RhbFNpemUiOjAsIm1pY3Jvc2VydmljZUVuYWJsZWQiOnRydWUsImZpbGVTdG9yZVR5cGUiOiJHcmlkRlMifX0.JnBb7z--brY2k00kIkC_Rp502P8wdKVcC2kAxEKK0OBFJlAgLM4ezZ5m_xG2w1wX3wCTNKnrjO3D5Mi-bzYNmNNBcJQbujP2uUGWMnr42UUAbyPY9VWKCf4L3H9cgzB9WjJX94KiVlwLjnbqle9TE0wAubP-NR1lzZn06GrnD9bAFSdz2E5lI4s6qozfUW5z8ZmSgXs5MBSbhBQczUbmQkQoj2XjKs5Mkqow0qLeBsCrc0F2m_92YeO1S6StRGvLIVyce-qvm0DLT8hXhpoJyRRgLz_3JyOzOE6hfxcgWI43YUZ4o4n7QruSYDhSFnAjuAlZjHasBCKPfs9ht9vRtQ',
                      },
                    ],
                    count: 1,
                    offset: 0,
                    total: 1,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/statistics',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Get Last Statistics',
      description:
        'Statistics about the Rocket.Chat workspace. \n\nPermission required: `view-statistics` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed retired OAuth provider statistics and the `allowUnsafeQueryAndFieldsApiParamsEnabled` field. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n|8.7.0             | Added the `fips` field to statistics records. |        \n|0.51.0            | Added       |',
      operationId: 'get-api-v1-statistics',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    _id: v.string(),
                    wizard: v.partial(
                      v.object({
                        organizationType: v.string(),
                        industry: v.string(),
                        size: v.string(),
                        country: v.string(),
                        language: v.string(),
                        serverType: v.string(),
                        registerServer: v.boolean(),
                      }),
                    ),
                    uniqueId: v.string(),
                    installedAt: v.string(),
                    deploymentFingerprintHash: v.string(),
                    deploymentFingerprintVerified: v.boolean(),
                    version: v.string(),
                    tag: v.string(),
                    branch: v.string(),
                    totalUsers: v.pipe(v.number(), v.integer()),
                    activeUsers: v.pipe(v.number(), v.integer()),
                    activeGuests: v.pipe(v.number(), v.integer()),
                    nonActiveUsers: v.pipe(v.number(), v.integer()),
                    appUsers: v.pipe(v.number(), v.integer()),
                    onlineUsers: v.pipe(v.number(), v.integer()),
                    awayUsers: v.pipe(v.number(), v.integer()),
                    busyUsers: v.pipe(v.number(), v.integer()),
                    totalConnectedUsers: v.pipe(v.number(), v.integer()),
                    offlineUsers: v.pipe(v.number(), v.integer()),
                    userLanguages: v.partial(v.object({ none: v.pipe(v.number(), v.integer()) })),
                    totalRooms: v.pipe(v.number(), v.integer()),
                    totalChannels: v.pipe(v.number(), v.integer()),
                    totalPrivateGroups: v.pipe(v.number(), v.integer()),
                    totalDirect: v.pipe(v.number(), v.integer()),
                    totalLivechat: v.pipe(v.number(), v.integer()),
                    totalDiscussions: v.pipe(v.number(), v.integer()),
                    totalThreads: v.pipe(v.number(), v.integer()),
                    totalLivechatVisitors: v.pipe(v.number(), v.integer()),
                    totalLivechatAgents: v.pipe(v.number(), v.integer()),
                    totalLivechatManagers: v.pipe(v.number(), v.integer()),
                    livechatEnabled: v.boolean(),
                    isDepartmentRemovalEnabled: v.boolean(),
                    omnichannelSources: v.array(v.partial(v.object({}))),
                    totalLivechatRoomsWithDepartment: v.pipe(v.number(), v.integer()),
                    departments: v.pipe(v.number(), v.integer()),
                    totalTriggers: v.pipe(v.number(), v.integer()),
                    archivedDepartments: v.pipe(v.number(), v.integer()),
                    totalCustomFields: v.pipe(v.number(), v.integer()),
                    totalLivechatPublicCustomFields: v.pipe(v.number(), v.integer()),
                    livechatAutomaticForwardingUnansweredChats: v.boolean(),
                    routingAlgorithm: v.string(),
                    onHoldEnabled: v.string(),
                    lastChattedAgentPreferred: v.string(),
                    assignNewConversationsToContactManager: v.string(),
                    visitorAbandonment: v.string(),
                    emailInboxes: v.pipe(v.number(), v.integer()),
                    BusinessHours: v.partial(
                      v.object({ total: v.pipe(v.number(), v.integer()), strategy: v.string() }),
                    ),
                    chatsOnHold: v.pipe(v.number(), v.integer()),
                    uniqueContactsOfLastMonth: v.partial(
                      v.object({
                        contactsCount: v.pipe(v.number(), v.integer()),
                        conversationsCount: v.pipe(v.number(), v.integer()),
                        sources: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    omnichannelContactsBySource: v.partial(
                      v.object({
                        contactsCount: v.pipe(v.number(), v.integer()),
                        conversationsCount: v.pipe(v.number(), v.integer()),
                        sources: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    totalChannelMessages: v.pipe(v.number(), v.integer()),
                    uniqueContactsOfYesterday: v.partial(
                      v.object({
                        contactsCount: v.pipe(v.number(), v.integer()),
                        conversationsCount: v.pipe(v.number(), v.integer()),
                        sources: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueContactsOfLastWeek: v.partial(
                      v.object({
                        contactsCount: v.pipe(v.number(), v.integer()),
                        conversationsCount: v.pipe(v.number(), v.integer()),
                        sources: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    totalPrivateGroupMessages: v.pipe(v.number(), v.integer()),
                    totalDiscussionsMessages: v.pipe(v.number(), v.integer()),
                    totalDirectMessages: v.pipe(v.number(), v.integer()),
                    totalLivechatMessages: v.pipe(v.number(), v.integer()),
                    totalMessages: v.pipe(v.number(), v.integer()),
                    lastLogin: v.string(),
                    lastMessageSentAt: v.string(),
                    lastSeenSubscription: v.string(),
                    os: v.partial(
                      v.object({
                        type: v.string(),
                        platform: v.string(),
                        arch: v.string(),
                        release: v.string(),
                        uptime: v.number(),
                        loadavg: v.array(v.number()),
                        totalmem: v.pipe(v.number(), v.integer()),
                        freemem: v.pipe(v.number(), v.integer()),
                        cpus: v.array(
                          v.partial(
                            v.object({
                              model: v.string(),
                              speed: v.pipe(v.number(), v.integer()),
                              times: v.partial(
                                v.object({
                                  user: v.pipe(v.number(), v.integer()),
                                  nice: v.pipe(v.number(), v.integer()),
                                  sys: v.pipe(v.number(), v.integer()),
                                  idle: v.pipe(v.number(), v.integer()),
                                  irq: v.pipe(v.number(), v.integer()),
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    process: v.partial(
                      v.object({
                        nodeVersion: v.string(),
                        pid: v.pipe(v.number(), v.integer()),
                        uptime: v.number(),
                      }),
                    ),
                    deploy: v.partial(v.object({ method: v.string(), platform: v.string() })),
                    fips: v.boolean(),
                    readReceiptsEnabled: v.boolean(),
                    readReceiptsDetailed: v.boolean(),
                    enterpriseReady: v.boolean(),
                    fileStoreType: v.string(),
                    uploadsTotal: v.pipe(v.number(), v.integer()),
                    uploadsTotalSize: v.pipe(v.number(), v.integer()),
                    migration: v.partial(
                      v.object({
                        _id: v.string(),
                        _updatedAt: v.string(),
                        locked: v.boolean(),
                        version: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    instanceCount: v.pipe(v.number(), v.integer()),
                    msEnabled: v.boolean(),
                    oplogEnabled: v.boolean(),
                    mongoVersion: v.string(),
                    mongoStorageEngine: v.string(),
                    apps: v.partial(
                      v.object({
                        engineVersion: v.string(),
                        totalInstalled: v.pipe(v.number(), v.integer()),
                        totalActive: v.pipe(v.number(), v.integer()),
                        totalFailed: v.pipe(v.number(), v.integer()),
                        totalPrivateApps: v.pipe(v.number(), v.integer()),
                        totalPrivateAppsEnabled: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    uniqueUsersOfYesterday: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueDevicesOfYesterday: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueUsersOfLastMonth: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueUsersOfLastWeek: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueOSOfYesterday: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueDevicesOfLastMonth: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueOSOfLastMonth: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueDevicesOfLastWeek: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    uniqueOSOfLastWeek: v.partial(
                      v.object({
                        year: v.pipe(v.number(), v.integer()),
                        month: v.pipe(v.number(), v.integer()),
                        day: v.pipe(v.number(), v.integer()),
                        data: v.array(v.partial(v.object({}))),
                      }),
                    ),
                    services: v.partial(
                      v.object({
                        ldap: v.partial(
                          v.object({
                            users: v.pipe(v.number(), v.integer()),
                            enabled: v.boolean(),
                            loginFallback: v.boolean(),
                            encryption: v.string(),
                            mergeUsers: v.boolean(),
                            syncRoles: v.string(),
                            syncRolesAutoRemove: v.string(),
                            syncData: v.string(),
                            syncChannels: v.string(),
                            syncAvatar: v.boolean(),
                            groupFilter: v.boolean(),
                            backgroundSync: v.partial(
                              v.object({
                                enabled: v.string(),
                                interval: v.string(),
                                newUsers: v.string(),
                                existingUsers: v.string(),
                              }),
                            ),
                            ee: v.partial(
                              v.object({
                                syncActiveState: v.string(),
                                syncTeams: v.string(),
                                syncRoles: v.string(),
                              }),
                            ),
                          }),
                        ),
                        saml: v.partial(
                          v.object({
                            enabled: v.string(),
                            users: v.pipe(v.number(), v.integer()),
                            signatureValidationType: v.string(),
                            generateUsername: v.string(),
                            updateSubscriptionsOnLogin: v.string(),
                            syncRoles: v.string(),
                            userDataCustomFieldMap: v.boolean(),
                          }),
                        ),
                        cas: v.partial(
                          v.object({
                            enabled: v.boolean(),
                            users: v.pipe(v.number(), v.integer()),
                            allowUserCreation: v.boolean(),
                            alwaysSyncUserData: v.boolean(),
                          }),
                        ),
                        oauth: v.partial(
                          v.object({
                            apple: v.partial(
                              v.object({
                                enabled: v.boolean(),
                                users: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            github: v.partial(
                              v.object({
                                enabled: v.boolean(),
                                users: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            gitlab: v.partial(
                              v.object({
                                enabled: v.boolean(),
                                users: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            google: v.partial(
                              v.object({
                                enabled: v.boolean(),
                                users: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            nextcloud: v.partial(
                              v.object({
                                enabled: v.boolean(),
                                users: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                            custom: v.partial(v.object({})),
                          }),
                        ),
                      }),
                    ),
                    importer: v.partial(
                      v.object({
                        totalCSVImportedUsers: v.pipe(v.number(), v.integer()),
                        totalHipchatEnterpriseImportedUsers: v.pipe(v.number(), v.integer()),
                        totalSlackImportedUsers: v.pipe(v.number(), v.integer()),
                        totalSlackUsersImportedUsers: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    videoConf: v.partial(
                      v.object({
                        videoConference: v.partial(
                          v.object({
                            started: v.pipe(v.number(), v.integer()),
                            ended: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        direct: v.partial(
                          v.object({
                            calling: v.pipe(v.number(), v.integer()),
                            started: v.pipe(v.number(), v.integer()),
                            ended: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        livechat: v.partial(
                          v.object({
                            started: v.pipe(v.number(), v.integer()),
                            ended: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        settings: v.partial(
                          v.object({
                            provider: v.string(),
                            dms: v.string(),
                            channels: v.string(),
                            groups: v.string(),
                            teams: v.string(),
                          }),
                        ),
                      }),
                    ),
                    contactVerification: v.partial(
                      v.object({
                        totalContacts: v.pipe(v.number(), v.integer()),
                        totalUnknownContacts: v.pipe(v.number(), v.integer()),
                        totalMergedContacts: v.string(),
                        totalConflicts: v.pipe(v.number(), v.integer()),
                        totalResolvedConflicts: v.string(),
                        totalBlockedContacts: v.pipe(v.number(), v.integer()),
                        totalPartiallyBlockedContacts: v.pipe(v.number(), v.integer()),
                        totalFullyBlockedContacts: v.pipe(v.number(), v.integer()),
                        totalVerifiedContacts: v.pipe(v.number(), v.integer()),
                        avgChannelsPerContact: v.pipe(v.number(), v.integer()),
                        totalContactsWithoutChannels: v.pipe(v.number(), v.integer()),
                        totalImportedContacts: v.string(),
                        totalUpsellViews: v.string(),
                        totalUpsellClicks: v.string(),
                      }),
                    ),
                    dashboardCount: v.pipe(v.number(), v.integer()),
                    messageAuditApply: v.pipe(v.number(), v.integer()),
                    messageAuditLoad: v.pipe(v.number(), v.integer()),
                    joinJitsiButton: v.pipe(v.number(), v.integer()),
                    slashCommandsJitsi: v.pipe(v.number(), v.integer()),
                    settings: v.partial(
                      v.object({
                        accounts: v.partial(v.object({ account2fa: v.boolean() })),
                        cannedResponses: v.partial(
                          v.object({ cannedResponsesEnabled: v.boolean() }),
                        ),
                        e2ee: v.partial(
                          v.object({
                            e2e: v.boolean(),
                            e2eDefaultDirectRoom: v.boolean(),
                            e2eDefaultPrivateRoom: v.boolean(),
                          }),
                        ),
                        email: v.partial(
                          v.object({
                            smtp: v.partial(
                              v.object({
                                smtpHost: v.string(),
                                smtpPort: v.string(),
                                fromEmail: v.string(),
                              }),
                            ),
                          }),
                        ),
                        fileUpload: v.partial(v.object({ fileUploadEnable: v.boolean() })),
                        general: v.partial(
                          v.object({
                            apps: v.partial(
                              v.object({
                                frameworkDevMode: v.string(),
                                frameworkEnable: v.string(),
                              }),
                            ),
                            nps: v.partial(v.object({ surveyEnabled: v.boolean() })),
                            update: v.partial(v.object({ updateChecker: v.boolean() })),
                          }),
                        ),
                        liveStreamAndBroadcasting: v.partial(
                          v.object({ liveStream: v.string(), broadcasting: v.string() }),
                        ),
                        message: v.partial(
                          v.object({
                            allowEditing: v.boolean(),
                            allowDeleting: v.boolean(),
                            allowUnrecognizedSlashCommand: v.boolean(),
                            allowBadWordsFilter: v.boolean(),
                            readReceiptEnabled: v.boolean(),
                            readReceiptStoreUsers: v.boolean(),
                          }),
                        ),
                        push: v.partial(v.object({ pushEnable: v.boolean() })),
                        search: v.partial(
                          v.object({
                            defaultProvider: v.partial(
                              v.object({ globalSearchEnabled: v.string() }),
                            ),
                          }),
                        ),
                        threads: v.partial(v.object({ threadsEnabled: v.boolean() })),
                        webRTC: v.partial(
                          v.object({
                            webRTCEnableChannel: v.string(),
                            webRTCEnablePrivate: v.string(),
                            webRTCEnableDirect: v.string(),
                          }),
                        ),
                      }),
                    ),
                    totalBroadcastRooms: v.pipe(v.number(), v.integer()),
                    totalTriggeredEmails: v.pipe(v.number(), v.integer()),
                    pushQueue: v.pipe(v.number(), v.integer()),
                    integrations: v.partial(
                      v.object({
                        totalIntegrations: v.pipe(v.number(), v.integer()),
                        totalIncoming: v.pipe(v.number(), v.integer()),
                        totalIncomingActive: v.pipe(v.number(), v.integer()),
                        totalOutgoing: v.pipe(v.number(), v.integer()),
                        totalOutgoingActive: v.pipe(v.number(), v.integer()),
                        totalWithScriptEnabled: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    enterprise: v.partial(
                      v.object({
                        modules: v.array(v.string()),
                        tags: v.array(v.string()),
                        seatRequests: v.pipe(v.number(), v.integer()),
                        livechatTags: v.pipe(v.number(), v.integer()),
                        cannedResponses: v.pipe(v.number(), v.integer()),
                        slas: v.pipe(v.number(), v.integer()),
                        omnichannelRoomsWithPriorities: v.pipe(v.number(), v.integer()),
                        omnichannelRoomsWithSlas: v.pipe(v.number(), v.integer()),
                        businessUnits: v.pipe(v.number(), v.integer()),
                        omnichannelPdfTranscriptSucceeded: v.pipe(v.number(), v.integer()),
                        livechatMonitors: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    teams: v.partial(
                      v.object({
                        totalTeams: v.pipe(v.number(), v.integer()),
                        totalRoomsInsideTeams: v.pipe(v.number(), v.integer()),
                        totalDefaultRoomsInsideTeams: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    totalRoomsWithStarred: v.pipe(v.number(), v.integer()),
                    totalRoomsWithPinned: v.pipe(v.number(), v.integer()),
                    totalUserTOTP: v.pipe(v.number(), v.integer()),
                    totalUserEmail2fa: v.pipe(v.number(), v.integer()),
                    totalPinned: v.pipe(v.number(), v.integer()),
                    totalStarred: v.pipe(v.number(), v.integer()),
                    totalLinkInvitation: v.pipe(v.number(), v.integer()),
                    totalLinkInvitationUses: v.pipe(v.number(), v.integer()),
                    totalEmailInvitation: v.pipe(v.number(), v.integer()),
                    totalE2ERooms: v.pipe(v.number(), v.integer()),
                    logoChange: v.boolean(),
                    showHomeButton: v.boolean(),
                    totalEncryptedMessages: v.pipe(v.number(), v.integer()),
                    totalManuallyAddedUsers: v.pipe(v.number(), v.integer()),
                    totalSubscriptionRoles: v.pipe(v.number(), v.integer()),
                    totalUserRoles: v.pipe(v.number(), v.integer()),
                    totalCustomRoles: v.pipe(v.number(), v.integer()),
                    totalWebRTCCalls: v.string(),
                    uncaughtExceptionsCount: v.pipe(v.number(), v.integer()),
                    push: v.pipe(v.number(), v.integer()),
                    pushSecured: v.boolean(),
                    homeTitleChanged: v.boolean(),
                    homeBodyChanged: v.boolean(),
                    customCSSChanged: v.boolean(),
                    onLogoutCustomScriptChanged: v.boolean(),
                    loggedOutCustomScriptChanged: v.boolean(),
                    loggedInCustomScriptChanged: v.boolean(),
                    dailyPeakConnections: v.pipe(v.number(), v.integer()),
                    maxMonthlyPeakConnections: v.pipe(v.number(), v.integer()),
                    matrixFederation: v.partial(
                      v.object({
                        enabled: v.boolean(),
                        maximumSizeOfPublicRoomsUsers: v.boolean(),
                        biggestRoom: v.string(),
                        smallestRoom: v.string(),
                        amountOfExternalUsers: v.pipe(v.number(), v.integer()),
                        amountOfFederatedRooms: v.pipe(v.number(), v.integer()),
                        externalConnectedServers: v.partial(
                          v.object({
                            quantity: v.pipe(v.number(), v.integer()),
                            servers: v.array(v.partial(v.object({}))),
                          }),
                        ),
                      }),
                    ),
                    createdAt: v.string(),
                    _updatedAt: v.string(),
                    statsToken: v.string(),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: {
                    _id: '6a708537c8fc3c65b1808baf',
                    wizard: {
                      organizationType: '',
                      industry: '',
                      size: '',
                      country: '',
                      language: '',
                      serverType: '',
                      registerServer: false,
                    },
                    uniqueId: '2d3ad4fb-d515-4f09-8f02-0f186c8cc929',
                    installedAt: '2026-08-03T12:10:10.817Z',
                    deploymentFingerprintHash: '',
                    deploymentFingerprintVerified: true,
                    version: '8.7.0',
                    tag: null,
                    branch: null,
                    totalUsers: 0,
                    activeUsers: 0,
                    activeGuests: 0,
                    nonActiveUsers: 0,
                    appUsers: 0,
                    onlineUsers: 0,
                    awayUsers: 0,
                    busyUsers: 0,
                    totalConnectedUsers: 0,
                    offlineUsers: 0,
                    userLanguages: { none: 0 },
                    totalRooms: 0,
                    totalChannels: 0,
                    totalPrivateGroups: 0,
                    totalDirect: 0,
                    totalLivechat: 0,
                    totalDiscussions: 0,
                    totalThreads: 0,
                    totalLivechatVisitors: 0,
                    totalLivechatAgents: 0,
                    totalLivechatManagers: 0,
                    livechatEnabled: true,
                    isDepartmentRemovalEnabled: false,
                    omnichannelSources: [],
                    totalLivechatRoomsWithDepartment: 0,
                    departments: 0,
                    totalTriggers: 0,
                    archivedDepartments: 0,
                    totalCustomFields: 0,
                    totalLivechatPublicCustomFields: 0,
                    livechatAutomaticForwardingUnansweredChats: true,
                    routingAlgorithm: 'Auto_Selection',
                    onHoldEnabled: null,
                    lastChattedAgentPreferred: null,
                    assignNewConversationsToContactManager: null,
                    visitorAbandonment: null,
                    emailInboxes: 0,
                    BusinessHours: { total: 0, strategy: '' },
                    chatsOnHold: 0,
                    uniqueContactsOfLastMonth: {
                      contactsCount: 0,
                      conversationsCount: 0,
                      sources: [],
                    },
                    omnichannelContactsBySource: {
                      contactsCount: 0,
                      conversationsCount: 0,
                      sources: [],
                    },
                    totalChannelMessages: 0,
                    uniqueContactsOfYesterday: {
                      contactsCount: 0,
                      conversationsCount: 0,
                      sources: [],
                    },
                    uniqueContactsOfLastWeek: {
                      contactsCount: 0,
                      conversationsCount: 0,
                      sources: [],
                    },
                    totalPrivateGroupMessages: 0,
                    totalDiscussionsMessages: 0,
                    totalDirectMessages: 0,
                    totalLivechatMessages: 0,
                    totalMessages: 0,
                    lastLogin: '',
                    lastMessageSentAt: null,
                    lastSeenSubscription: '',
                    os: {
                      type: 'Linux',
                      platform: 'linux',
                      arch: 'x64',
                      release: '6.17.0-1017-aws',
                      uptime: 2119.94,
                      loadavg: [6.92, 5.81, 3.52],
                      totalmem: 8220839936,
                      freemem: 3768729600,
                      cpus: [
                        {
                          model: 'AMD EPYC 7571',
                          speed: 0,
                          times: { user: 404110, nice: 0, sys: 206780, idle: 1425940, irq: 0 },
                        },
                        {
                          model: 'AMD EPYC 7571',
                          speed: 0,
                          times: { user: 416850, nice: 0, sys: 203030, idle: 1418740, irq: 0 },
                        },
                      ],
                    },
                    process: { nodeVersion: 'v22.22.3', pid: 1, uptime: 74.175831587 },
                    deploy: { method: 'docker', platform: 'helm-chart' },
                    fips: true,
                    readReceiptsEnabled: false,
                    readReceiptsDetailed: false,
                    enterpriseReady: true,
                    fileStoreType: 'GridFS',
                    uploadsTotal: 0,
                    uploadsTotalSize: 0,
                    migration: {
                      _id: 'control',
                      _updatedAt: '2026-08-03T12:10:13.492Z',
                      locked: false,
                      version: 335,
                    },
                    instanceCount: 0,
                    msEnabled: true,
                    oplogEnabled: false,
                    mongoVersion: '8.0.0',
                    mongoStorageEngine: 'unknown',
                    apps: {
                      engineVersion: '1.65.1-rc.0',
                      totalInstalled: 0,
                      totalActive: 0,
                      totalFailed: 0,
                      totalPrivateApps: 0,
                      totalPrivateAppsEnabled: 0,
                    },
                    uniqueUsersOfYesterday: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueDevicesOfYesterday: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueUsersOfLastMonth: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueUsersOfLastWeek: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueOSOfYesterday: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueDevicesOfLastMonth: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueOSOfLastMonth: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueDevicesOfLastWeek: { year: 2026, month: 8, day: 2, data: [] },
                    uniqueOSOfLastWeek: { year: 2026, month: 8, day: 2, data: [] },
                    services: {
                      ldap: {
                        users: 0,
                        enabled: false,
                        loginFallback: false,
                        encryption: 'plain',
                        mergeUsers: false,
                        syncRoles: null,
                        syncRolesAutoRemove: null,
                        syncData: null,
                        syncChannels: null,
                        syncAvatar: true,
                        groupFilter: false,
                        backgroundSync: {
                          enabled: null,
                          interval: null,
                          newUsers: null,
                          existingUsers: null,
                        },
                        ee: { syncActiveState: null, syncTeams: null, syncRoles: null },
                      },
                      saml: {
                        enabled: null,
                        users: 0,
                        signatureValidationType: null,
                        generateUsername: null,
                        updateSubscriptionsOnLogin: null,
                        syncRoles: null,
                        userDataCustomFieldMap: false,
                      },
                      cas: {
                        enabled: false,
                        users: 0,
                        allowUserCreation: true,
                        alwaysSyncUserData: true,
                      },
                      oauth: {
                        apple: { enabled: false, users: 0 },
                        github: { enabled: false, users: 0 },
                        gitlab: { enabled: false, users: 0 },
                        google: { enabled: false, users: 0 },
                        nextcloud: { enabled: false, users: 0 },
                        custom: {},
                      },
                    },
                    importer: {
                      totalCSVImportedUsers: 0,
                      totalHipchatEnterpriseImportedUsers: 0,
                      totalSlackImportedUsers: 0,
                      totalSlackUsersImportedUsers: 0,
                    },
                    videoConf: {
                      videoConference: { started: 0, ended: 0 },
                      direct: { calling: 0, started: 0, ended: 0 },
                      livechat: { started: 0, ended: 0 },
                      settings: {
                        provider: '',
                        dms: null,
                        channels: null,
                        groups: null,
                        teams: null,
                      },
                    },
                    contactVerification: {
                      totalContacts: 0,
                      totalUnknownContacts: 0,
                      totalMergedContacts: null,
                      totalConflicts: 0,
                      totalResolvedConflicts: null,
                      totalBlockedContacts: 0,
                      totalPartiallyBlockedContacts: 0,
                      totalFullyBlockedContacts: 0,
                      totalVerifiedContacts: 0,
                      avgChannelsPerContact: 0,
                      totalContactsWithoutChannels: 0,
                      totalImportedContacts: null,
                      totalUpsellViews: null,
                      totalUpsellClicks: null,
                    },
                    dashboardCount: 0,
                    messageAuditApply: 0,
                    messageAuditLoad: 0,
                    joinJitsiButton: 0,
                    slashCommandsJitsi: 0,
                    settings: {
                      accounts: { account2fa: true },
                      cannedResponses: { cannedResponsesEnabled: true },
                      e2ee: {
                        e2e: false,
                        e2eDefaultDirectRoom: false,
                        e2eDefaultPrivateRoom: false,
                      },
                      email: { smtp: { smtpHost: '', smtpPort: '', fromEmail: '' } },
                      fileUpload: { fileUploadEnable: true },
                      general: {
                        apps: { frameworkDevMode: null, frameworkEnable: null },
                        nps: { surveyEnabled: true },
                        update: { updateChecker: true },
                      },
                      liveStreamAndBroadcasting: { liveStream: null, broadcasting: null },
                      message: {
                        allowEditing: true,
                        allowDeleting: true,
                        allowUnrecognizedSlashCommand: false,
                        allowBadWordsFilter: false,
                        readReceiptEnabled: false,
                        readReceiptStoreUsers: false,
                      },
                      push: { pushEnable: true },
                      search: { defaultProvider: { globalSearchEnabled: null } },
                      threads: { threadsEnabled: true },
                      webRTC: {
                        webRTCEnableChannel: null,
                        webRTCEnablePrivate: null,
                        webRTCEnableDirect: null,
                      },
                    },
                    totalBroadcastRooms: 0,
                    totalTriggeredEmails: 0,
                    pushQueue: 0,
                    integrations: {
                      totalIntegrations: 0,
                      totalIncoming: 0,
                      totalIncomingActive: 0,
                      totalOutgoing: 0,
                      totalOutgoingActive: 0,
                      totalWithScriptEnabled: 0,
                    },
                    enterprise: {
                      modules: [
                        'auditing',
                        'canned-responses',
                        'ldap-enterprise',
                        'livechat-enterprise',
                        'voip-enterprise',
                        'omnichannel-mobile-enterprise',
                        'engagement-dashboard',
                        'push-privacy',
                        'scalability',
                        'teams-mention',
                        'saml-enterprise',
                        'oauth-enterprise',
                        'device-management',
                        'federation',
                        'videoconference-enterprise',
                        'message-read-receipt',
                        'outlook-calendar',
                        'hide-watermark',
                        'custom-roles',
                        'accessibility-certification',
                        'fips',
                      ],
                      tags: ['Commercial'],
                      seatRequests: 0,
                      livechatTags: 0,
                      cannedResponses: 0,
                      slas: 0,
                      omnichannelRoomsWithPriorities: 0,
                      omnichannelRoomsWithSlas: 0,
                      businessUnits: 0,
                      omnichannelPdfTranscriptSucceeded: 0,
                      livechatMonitors: 0,
                    },
                    teams: {
                      totalTeams: 0,
                      totalRoomsInsideTeams: 0,
                      totalDefaultRoomsInsideTeams: 0,
                    },
                    totalRoomsWithStarred: 0,
                    totalRoomsWithPinned: 0,
                    totalUserTOTP: 0,
                    totalUserEmail2fa: 0,
                    totalPinned: 0,
                    totalStarred: 0,
                    totalLinkInvitation: 0,
                    totalLinkInvitationUses: 0,
                    totalEmailInvitation: 0,
                    totalE2ERooms: 0,
                    logoChange: false,
                    showHomeButton: true,
                    totalEncryptedMessages: 0,
                    totalManuallyAddedUsers: 0,
                    totalSubscriptionRoles: 3,
                    totalUserRoles: 11,
                    totalCustomRoles: 0,
                    totalWebRTCCalls: null,
                    uncaughtExceptionsCount: 0,
                    push: 3,
                    pushSecured: false,
                    homeTitleChanged: false,
                    homeBodyChanged: false,
                    customCSSChanged: false,
                    onLogoutCustomScriptChanged: false,
                    loggedOutCustomScriptChanged: false,
                    loggedInCustomScriptChanged: false,
                    dailyPeakConnections: 0,
                    maxMonthlyPeakConnections: 0,
                    matrixFederation: {
                      enabled: false,
                      maximumSizeOfPublicRoomsUsers: false,
                      biggestRoom: null,
                      smallestRoom: null,
                      amountOfExternalUsers: 0,
                      amountOfFederatedRooms: 0,
                      externalConnectedServers: { quantity: 0, servers: [] },
                    },
                    createdAt: '2026-08-03T12:10:31.265Z',
                    _updatedAt: '2026-08-03T12:10:31.426Z',
                    statsToken:
                      'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ3b3Jrc3BhY2VJZCI6IiIsInVuaXF1ZUlkIjoiMmQzYWQ0ZmItZDUxNS00ZjA5LThmMDItMGYxODZjOGNjOTI5IiwicmVjb3JkSWQiOiI2YTcwODUzN2M4ZmMzYzY1YjE4MDhiYWYiLCJ0aW1lc3RhbXAiOiIyMDI2LTA4LTAzVDEyOjEwOjMxLjQwNzk5NzEyOFoiLCJpbmZvIjp7InRvdGFsVXNlcnMiOjAsImFjdGl2ZVVzZXJzIjowLCJ0b3RhbENvbm5lY3RlZFVzZXJzIjowLCJvbW5pQ2hhbm5lbENvbnZlcnNhdGlvbnMiOjAsInRvdGFsUm9vbXMiOjAsInRvdGFsTWVzc2FnZXMiOjAsInVwbG9hZHNUb3RhbFNpemUiOjAsIm1pY3Jvc2VydmljZUVuYWJsZWQiOnRydWUsImZpbGVTdG9yZVR5cGUiOiJHcmlkRlMifX0.JnBb7z--brY2k00kIkC_Rp502P8wdKVcC2kAxEKK0OBFJlAgLM4ezZ5m_xG2w1wX3wCTNKnrjO3D5Mi-bzYNmNNBcJQbujP2uUGWMnr42UUAbyPY9VWKCf4L3H9cgzB9WjJX94KiVlwLjnbqle9TE0wAubP-NR1lzZn06GrnD9bAFSdz2E5lI4s6qozfUW5z8ZmSgXs5MBSbhBQczUbmQkQoj2XjKs5Mkqow0qLeBsCrc0F2m_92YeO1S6StRGvLIVyce-qvm0DLT8hXhpoJyRRgLz_3JyOzOE6hfxcgWI43YUZ4o4n7QruSYDhSFnAjuAlZjHasBCKPfs9ht9vRtQ',
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Permission Error': {
                  value: {
                    success: false,
                    error: 'error-not-allowed',
                    errorType: 'error-forbidden',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          refresh: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/statistics.telemetry',
    describeRoute({
      tags: ['Statistics'],
      summary: 'Send Telemetry Events',
      description:
        'Send one or more telemetry events to the workspace. Each event increases a usage counter that is stored as a workspace setting.\n\nThe workspace processes the events in the order you send them. If an event has an unknown `eventName`, the request fails with `event not found`, but the events before it in the list are still processed.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 4.6.0   | Added       |',
      operationId: 'post-api-v1-statistics.telemetry',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ success: v.boolean(), error: v.string(), errorType: v.string() }),
                ),
              ),
              examples: {
                'Missing Params': {
                  value: {
                    success: false,
                    error: "must have required property 'params'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Params Type': {
                  value: {
                    success: false,
                    error: 'must be array',
                    errorType: 'error-invalid-params',
                  },
                },
                'Missing Event Name': {
                  value: {
                    success: false,
                    error: "must have required property 'eventName'",
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid Timestamp Type': {
                  value: {
                    success: false,
                    error: 'must be number',
                    errorType: 'error-invalid-params',
                  },
                },
                'Unknown Body Property': {
                  value: {
                    success: false,
                    error: 'must NOT have additional properties',
                    errorType: 'error-invalid-params',
                  },
                },
                'Unknown Event': { value: { success: false, error: 'event not found' } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    validator(
      'json',
      v.object({
        params: v.pipe(
          v.array(
            v.object({
              eventName: v.pipe(
                v.picklist(['slashCommandsStats', 'updateCounter']),
                v.description('The event type. Either `slashCommandsStats` or `updateCounter`.'),
                v.metadata({ examples: ['slashCommandsStats'] }),
              ),
              timestamp: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The time the event happened, as a Unix timestamp in milliseconds.',
                  ),
                  v.metadata({ examples: [1759920000000] }),
                ),
              ),
              command: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  ),
                  v.metadata({ examples: ['jitsi'] }),
                ),
              ),
              settingsId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  ),
                  v.metadata({ examples: ['Engagement_Dashboard_Load_Count'] }),
                ),
              ),
            }),
          ),
          v.description('The list of telemetry events to send. Each event is an object.'),
          v.metadata({ examples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/new-users',
    describeRoute({
      tags: ['Users Engagement'],
      summary: 'Get New Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of newly registered users during a specific period.\n\nPermission required: `view-engagement-dashboard`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-new-users',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    days: v.array(
                      v.partial(
                        v.object({ day: v.string(), users: v.pipe(v.number(), v.integer()) }),
                      ),
                    ),
                    period: v.partial(
                      v.object({
                        count: v.pipe(v.number(), v.integer()),
                        variation: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    yesterday: v.partial(
                      v.object({
                        count: v.pipe(v.number(), v.integer()),
                        variation: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    days: [
                      { day: '2023-02-09T00:00:00.000Z', users: 1 },
                      { day: '2023-02-06T00:00:00.000Z', users: 6 },
                      { day: '2023-02-01T00:00:00.000Z', users: 1 },
                      { day: '2023-01-24T00:00:00.000Z', users: 1 },
                      { day: '2023-01-17T00:00:00.000Z', users: 1 },
                    ],
                    period: { count: 27, variation: 27 },
                    yesterday: { count: 0, variation: 0 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string(), end: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/active-users',
    describeRoute({
      tags: ['Users Engagement'],
      summary: 'Get Active Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of active users in the workspace during a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-active-users',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    month: v.array(
                      v.partial(
                        v.object({
                          usersList: v.array(v.string()),
                          users: v.pipe(v.number(), v.integer()),
                          day: v.pipe(v.number(), v.integer()),
                          month: v.pipe(v.number(), v.integer()),
                          year: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    month: [
                      { usersList: ['rYhzFRd2QZjNwAAXX'], users: 1, day: 5, month: 5, year: 2023 },
                      { usersList: ['rYhzFRd2QZjNwAAXX'], users: 1, day: 4, month: 5, year: 2023 },
                      { usersList: ['rYhzFRd2QZjNwAAXX'], users: 1, day: 3, month: 5, year: 2023 },
                      { usersList: ['rYhzFRd2QZjNwAAXX'], users: 1, day: 2, month: 5, year: 2023 },
                      {
                        usersList: ['rbAXPnMktTFbNpwtJ', '9iN96PXnDK7XAYESA'],
                        users: 2,
                        day: 17,
                        month: 4,
                        year: 2023,
                      },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': { description: 'Forbidden' },
      },
    }),
    validator('query', v.object({ start: v.string(), end: v.string() })),
    validator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
    describeRoute({
      tags: ['Users Engagement'],
      summary: 'Get User By Time of the Day',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve users by hours at a particular time of the day in a week.\n\nPermission required: `view-engagement-dashboard`  \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-users-by-time-of-the-day-in-a-week',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    week: v.array(
                      v.partial(
                        v.object({
                          users: v.pipe(v.number(), v.integer()),
                          hour: v.pipe(v.number(), v.integer()),
                          day: v.pipe(v.number(), v.integer()),
                          month: v.pipe(v.number(), v.integer()),
                          year: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    week: [
                      { users: 1, hour: 23, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 22, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 21, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 20, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 19, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 18, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 17, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 16, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 15, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 14, day: 2, month: 5, year: 2023 },
                      { users: 1, hour: 1, day: 1, month: 5, year: 2023 },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string(), end: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/hourly-data',
    describeRoute({
      tags: ['Users Engagement'],
      summary: 'Get Hourly Data When Chat is Busier',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve hourly data when chat is busier.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-chat-busier-hourly-data',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    hours: v.array(
                      v.partial(
                        v.object({
                          users: v.pipe(v.number(), v.integer()),
                          hour: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    hours: [
                      { users: 3, hour: 22 },
                      { users: 3, hour: 20 },
                      { users: 4, hour: 18 },
                      { users: 2, hour: 16 },
                      { users: 4, hour: 14 },
                      { users: 4, hour: 12 },
                      { users: 2, hour: 10 },
                      { users: 1, hour: 8 },
                      { users: 1, hour: 6 },
                      { users: 1, hour: 4 },
                      { users: 0, hour: 2 },
                      { users: 0, hour: 0 },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/users/chat-busier/weekly-data',
    describeRoute({
      tags: ['Users Engagement'],
      summary: 'Get Weekly Data When Chat is Busier',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves weekly data when chat is busier. \n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-users-chat-busier-weekly-data',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    month: v.array(
                      v.partial(
                        v.object({
                          users: v.pipe(v.number(), v.integer()),
                          day: v.pipe(v.number(), v.integer()),
                          month: v.pipe(v.number(), v.integer()),
                          year: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    days: [
                      { day: '2023-02-01T00:00:00.000Z', users: 1 },
                      { day: '2023-01-24T00:00:00.000Z', users: 1 },
                      { day: '2023-01-17T00:00:00.000Z', users: 1 },
                    ],
                    period: { count: 27, variation: 27 },
                    yesterday: { count: 0, variation: 0 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/messages-sent',
    describeRoute({
      tags: ['Messages Engagement'],
      summary: 'Get Number of Sent Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the number of messages sent daily during a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-messages-messages-sent',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    days: v.array(
                      v.partial(
                        v.object({ day: v.string(), messages: v.pipe(v.number(), v.integer()) }),
                      ),
                    ),
                    period: v.partial(
                      v.object({
                        count: v.pipe(v.number(), v.integer()),
                        variation: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    yesterday: v.partial(
                      v.object({
                        count: v.pipe(v.number(), v.integer()),
                        variation: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    days: [
                      { day: '2023-05-22T00:00:00.000Z', messages: 22 },
                      { day: '2023-05-21T00:00:00.000Z', messages: 5 },
                    ],
                    period: { count: 760, variation: 716 },
                    yesterday: { count: 101, variation: 82 },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string(), end: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/origin',
    describeRoute({
      tags: ['Messages Engagement'],
      summary: 'Get Origin of Message Sent',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the origin of messages sent during a specific period. It highlights the number of messages sent in private channels, private chats, and public channels.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-messages-origin',
      responses: {
        '200': {
          description:
            '`t` denotes the type of room where the messages are sent. The types of rooms can be any of the following:\n  - `d` represents Private Chats\n  - `c` represents Public Channels\n  - `p` represents Private Channels',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    origins: v.array(
                      v.partial(
                        v.object({ messages: v.pipe(v.number(), v.integer()), t: v.string() }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    origins: [
                      { messages: 7302, t: 'c' },
                      { messages: 1147, t: 'd' },
                      { messages: 122, t: 'p' },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string(), end: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
    describeRoute({
      tags: ['Messages Engagement'],
      summary: 'Get the Most Popular Channels',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves the top 5 popular channels in your workspace by the number of messages sent. It highlights the number of messages sent in private channels, private chats, and public channels. \n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-messages-top-five-popular-channels',
      responses: {
        '200': {
          description:
            '`t` denotes the type of room where the messages are sent. The types of rooms can be any of the following:\n  - `d` represents Private Chats\n  - `c` represents Public Channels\n  - `p` represents Private Channels"',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    channels: v.array(
                      v.partial(
                        v.object({
                          messages: v.pipe(v.number(), v.integer()),
                          t: v.string(),
                          name: v.string(),
                          usernames: v.array(v.object({})),
                        }),
                      ),
                    ),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    channels: [
                      { messages: 727, t: 'd', usernames: ['google-calendar.bot', 'pavi.kim'] },
                      { messages: 26, t: 'd', usernames: ['fun.baek', 'google-calendar.bot'] },
                      { messages: 2, t: 'd', usernames: ['test.test', 'rocket.cat'] },
                      { messages: 1, t: 'd', usernames: ['ria.mit', 'rocket.cat'] },
                      { messages: 1, t: 'd', usernames: ['janna.coelho', 'rocket.cat'] },
                    ],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator('query', v.object({ start: v.string(), end: v.string() })),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/engagement-dashboard/channels/list',
    describeRoute({
      tags: ['Channels Engagement'],
      summary: 'Get Channels Engagement',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve all active channels and the number of messages in each channel within a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      operationId: 'get-api-v1-engagement-dashboard-channels-list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    channels: v.array(
                      v.partial(
                        v.object({
                          room: v.partial(
                            v.object({
                              _id: v.string(),
                              name: v.string(),
                              ts: v.string(),
                              t: v.string(),
                              _updatedAt: v.string(),
                            }),
                          ),
                          messages: v.pipe(v.number(), v.integer()),
                          lastWeekMessages: v.pipe(v.number(), v.integer()),
                          diffFromLastWeek: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    total: v.pipe(v.number(), v.integer()),
                    offset: v.pipe(v.number(), v.integer()),
                    count: v.pipe(v.number(), v.integer()),
                    success: v.boolean(),
                  }),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    channels: [
                      {
                        room: {
                          _id: 'string',
                          name: 'string',
                          ts: 'string',
                          t: 'string',
                          _updatedAt: 'string',
                        },
                        messages: 0,
                        lastWeekMessages: 0,
                        diffFromLastWeek: 0,
                      },
                    ],
                    total: 0,
                    offset: 0,
                    count: 0,
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': KeyErrorResponse,
        '401': AuthorizationErrorResponse,
        '403': ForbiddenErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        start: v.string(),
        end: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
