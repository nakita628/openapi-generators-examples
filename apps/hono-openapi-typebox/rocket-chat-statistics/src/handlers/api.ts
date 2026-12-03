import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthorizationErrorResponse,
  ForbiddenErrorResponse,
  KeyErrorResponse,
  TrueSuccessResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    statistics: Type.Optional(
                      Type.Array(
                        Type.Object({
                          _id: Type.Optional(Type.String()),
                          wizard: Type.Optional(
                            Type.Object({
                              organizationType: Type.Optional(Type.String()),
                              industry: Type.Optional(Type.String()),
                              size: Type.Optional(Type.String()),
                              country: Type.Optional(Type.String()),
                              language: Type.Optional(Type.String()),
                              serverType: Type.Optional(Type.String()),
                              registerServer: Type.Optional(Type.Boolean()),
                            }),
                          ),
                          uniqueId: Type.Optional(Type.String()),
                          installedAt: Type.Optional(Type.String()),
                          deploymentFingerprintHash: Type.Optional(Type.String()),
                          deploymentFingerprintVerified: Type.Optional(Type.Boolean()),
                          version: Type.Optional(Type.String()),
                          tag: Type.Optional(Type.String()),
                          branch: Type.Optional(Type.String()),
                          totalUsers: Type.Optional(Type.Integer()),
                          activeUsers: Type.Optional(Type.Integer()),
                          activeGuests: Type.Optional(Type.Integer()),
                          nonActiveUsers: Type.Optional(Type.Integer()),
                          appUsers: Type.Optional(Type.Integer()),
                          onlineUsers: Type.Optional(Type.Integer()),
                          awayUsers: Type.Optional(Type.Integer()),
                          busyUsers: Type.Optional(Type.Integer()),
                          totalConnectedUsers: Type.Optional(Type.Integer()),
                          offlineUsers: Type.Optional(Type.Integer()),
                          userLanguages: Type.Optional(
                            Type.Object({ none: Type.Optional(Type.Integer()) }),
                          ),
                          totalRooms: Type.Optional(Type.Integer()),
                          totalChannels: Type.Optional(Type.Integer()),
                          totalPrivateGroups: Type.Optional(Type.Integer()),
                          totalDirect: Type.Optional(Type.Integer()),
                          totalLivechat: Type.Optional(Type.Integer()),
                          totalDiscussions: Type.Optional(Type.Integer()),
                          totalThreads: Type.Optional(Type.Integer()),
                          totalLivechatVisitors: Type.Optional(Type.Integer()),
                          totalLivechatAgents: Type.Optional(Type.Integer()),
                          totalLivechatManagers: Type.Optional(Type.Integer()),
                          livechatEnabled: Type.Optional(Type.Boolean()),
                          isDepartmentRemovalEnabled: Type.Optional(Type.Boolean()),
                          omnichannelSources: Type.Optional(Type.Array(Type.Object({}))),
                          totalLivechatRoomsWithDepartment: Type.Optional(Type.Integer()),
                          departments: Type.Optional(Type.Integer()),
                          totalTriggers: Type.Optional(Type.Integer()),
                          archivedDepartments: Type.Optional(Type.Integer()),
                          totalCustomFields: Type.Optional(Type.Integer()),
                          totalLivechatPublicCustomFields: Type.Optional(Type.Integer()),
                          livechatAutomaticForwardingUnansweredChats: Type.Optional(Type.Boolean()),
                          routingAlgorithm: Type.Optional(Type.String()),
                          onHoldEnabled: Type.Optional(Type.String()),
                          lastChattedAgentPreferred: Type.Optional(Type.String()),
                          assignNewConversationsToContactManager: Type.Optional(Type.String()),
                          visitorAbandonment: Type.Optional(Type.String()),
                          emailInboxes: Type.Optional(Type.Integer()),
                          BusinessHours: Type.Optional(
                            Type.Object({
                              total: Type.Optional(Type.Integer()),
                              strategy: Type.Optional(Type.String()),
                            }),
                          ),
                          chatsOnHold: Type.Optional(Type.Integer()),
                          uniqueContactsOfLastMonth: Type.Optional(
                            Type.Object({
                              contactsCount: Type.Optional(Type.Integer()),
                              conversationsCount: Type.Optional(Type.Integer()),
                              sources: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          omnichannelContactsBySource: Type.Optional(
                            Type.Object({
                              contactsCount: Type.Optional(Type.Integer()),
                              conversationsCount: Type.Optional(Type.Integer()),
                              sources: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          totalChannelMessages: Type.Optional(Type.Integer()),
                          uniqueContactsOfYesterday: Type.Optional(
                            Type.Object({
                              contactsCount: Type.Optional(Type.Integer()),
                              conversationsCount: Type.Optional(Type.Integer()),
                              sources: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueContactsOfLastWeek: Type.Optional(
                            Type.Object({
                              contactsCount: Type.Optional(Type.Integer()),
                              conversationsCount: Type.Optional(Type.Integer()),
                              sources: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          totalPrivateGroupMessages: Type.Optional(Type.Integer()),
                          totalDiscussionsMessages: Type.Optional(Type.Integer()),
                          totalDirectMessages: Type.Optional(Type.Integer()),
                          totalLivechatMessages: Type.Optional(Type.Integer()),
                          totalMessages: Type.Optional(Type.Integer()),
                          lastLogin: Type.Optional(Type.String()),
                          lastMessageSentAt: Type.Optional(Type.String()),
                          lastSeenSubscription: Type.Optional(Type.String()),
                          os: Type.Optional(
                            Type.Object({
                              type: Type.Optional(Type.String()),
                              platform: Type.Optional(Type.String()),
                              arch: Type.Optional(Type.String()),
                              release: Type.Optional(Type.String()),
                              uptime: Type.Optional(Type.Number()),
                              loadavg: Type.Optional(Type.Array(Type.Number())),
                              totalmem: Type.Optional(Type.Integer()),
                              freemem: Type.Optional(Type.Integer()),
                              cpus: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    model: Type.Optional(Type.String()),
                                    speed: Type.Optional(Type.Integer()),
                                    times: Type.Optional(
                                      Type.Object({
                                        user: Type.Optional(Type.Integer()),
                                        nice: Type.Optional(Type.Integer()),
                                        sys: Type.Optional(Type.Integer()),
                                        idle: Type.Optional(Type.Integer()),
                                        irq: Type.Optional(Type.Integer()),
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          process: Type.Optional(
                            Type.Object({
                              nodeVersion: Type.Optional(Type.String()),
                              pid: Type.Optional(Type.Integer()),
                              uptime: Type.Optional(Type.Number()),
                            }),
                          ),
                          deploy: Type.Optional(
                            Type.Object({
                              method: Type.Optional(Type.String()),
                              platform: Type.Optional(Type.String()),
                            }),
                          ),
                          fips: Type.Optional(Type.Boolean()),
                          readReceiptsEnabled: Type.Optional(Type.Boolean()),
                          readReceiptsDetailed: Type.Optional(Type.Boolean()),
                          enterpriseReady: Type.Optional(Type.Boolean()),
                          fileStoreType: Type.Optional(Type.String()),
                          uploadsTotal: Type.Optional(Type.Integer()),
                          uploadsTotalSize: Type.Optional(Type.Integer()),
                          migration: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                              locked: Type.Optional(Type.Boolean()),
                              version: Type.Optional(Type.Integer()),
                            }),
                          ),
                          instanceCount: Type.Optional(Type.Integer()),
                          msEnabled: Type.Optional(Type.Boolean()),
                          oplogEnabled: Type.Optional(Type.Boolean()),
                          mongoVersion: Type.Optional(Type.String()),
                          mongoStorageEngine: Type.Optional(Type.String()),
                          apps: Type.Optional(
                            Type.Object({
                              engineVersion: Type.Optional(Type.String()),
                              totalInstalled: Type.Optional(Type.Integer()),
                              totalActive: Type.Optional(Type.Integer()),
                              totalFailed: Type.Optional(Type.Integer()),
                              totalPrivateApps: Type.Optional(Type.Integer()),
                              totalPrivateAppsEnabled: Type.Optional(Type.Integer()),
                            }),
                          ),
                          uniqueUsersOfYesterday: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueDevicesOfYesterday: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueUsersOfLastMonth: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueUsersOfLastWeek: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueOSOfYesterday: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueDevicesOfLastMonth: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueOSOfLastMonth: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueDevicesOfLastWeek: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          uniqueOSOfLastWeek: Type.Optional(
                            Type.Object({
                              year: Type.Optional(Type.Integer()),
                              month: Type.Optional(Type.Integer()),
                              day: Type.Optional(Type.Integer()),
                              data: Type.Optional(Type.Array(Type.Object({}))),
                            }),
                          ),
                          services: Type.Optional(
                            Type.Object({
                              ldap: Type.Optional(
                                Type.Object({
                                  users: Type.Optional(Type.Integer()),
                                  enabled: Type.Optional(Type.Boolean()),
                                  loginFallback: Type.Optional(Type.Boolean()),
                                  encryption: Type.Optional(Type.String()),
                                  mergeUsers: Type.Optional(Type.Boolean()),
                                  syncRoles: Type.Optional(Type.String()),
                                  syncRolesAutoRemove: Type.Optional(Type.String()),
                                  syncData: Type.Optional(Type.String()),
                                  syncChannels: Type.Optional(Type.String()),
                                  syncAvatar: Type.Optional(Type.Boolean()),
                                  groupFilter: Type.Optional(Type.Boolean()),
                                  backgroundSync: Type.Optional(
                                    Type.Object({
                                      enabled: Type.Optional(Type.String()),
                                      interval: Type.Optional(Type.String()),
                                      newUsers: Type.Optional(Type.String()),
                                      existingUsers: Type.Optional(Type.String()),
                                    }),
                                  ),
                                  ee: Type.Optional(
                                    Type.Object({
                                      syncActiveState: Type.Optional(Type.String()),
                                      syncTeams: Type.Optional(Type.String()),
                                      syncRoles: Type.Optional(Type.String()),
                                    }),
                                  ),
                                }),
                              ),
                              saml: Type.Optional(
                                Type.Object({
                                  enabled: Type.Optional(Type.String()),
                                  users: Type.Optional(Type.Integer()),
                                  signatureValidationType: Type.Optional(Type.String()),
                                  generateUsername: Type.Optional(Type.String()),
                                  updateSubscriptionsOnLogin: Type.Optional(Type.String()),
                                  syncRoles: Type.Optional(Type.String()),
                                  userDataCustomFieldMap: Type.Optional(Type.Boolean()),
                                }),
                              ),
                              cas: Type.Optional(
                                Type.Object({
                                  enabled: Type.Optional(Type.Boolean()),
                                  users: Type.Optional(Type.Integer()),
                                  allowUserCreation: Type.Optional(Type.Boolean()),
                                  alwaysSyncUserData: Type.Optional(Type.Boolean()),
                                }),
                              ),
                              oauth: Type.Optional(
                                Type.Object({
                                  apple: Type.Optional(
                                    Type.Object({
                                      enabled: Type.Optional(Type.Boolean()),
                                      users: Type.Optional(Type.Integer()),
                                    }),
                                  ),
                                  github: Type.Optional(
                                    Type.Object({
                                      enabled: Type.Optional(Type.Boolean()),
                                      users: Type.Optional(Type.Integer()),
                                    }),
                                  ),
                                  gitlab: Type.Optional(
                                    Type.Object({
                                      enabled: Type.Optional(Type.Boolean()),
                                      users: Type.Optional(Type.Integer()),
                                    }),
                                  ),
                                  google: Type.Optional(
                                    Type.Object({
                                      enabled: Type.Optional(Type.Boolean()),
                                      users: Type.Optional(Type.Integer()),
                                    }),
                                  ),
                                  nextcloud: Type.Optional(
                                    Type.Object({
                                      enabled: Type.Optional(Type.Boolean()),
                                      users: Type.Optional(Type.Integer()),
                                    }),
                                  ),
                                  custom: Type.Optional(Type.Object({})),
                                }),
                              ),
                            }),
                          ),
                          importer: Type.Optional(
                            Type.Object({
                              totalCSVImportedUsers: Type.Optional(Type.Integer()),
                              totalHipchatEnterpriseImportedUsers: Type.Optional(Type.Integer()),
                              totalSlackImportedUsers: Type.Optional(Type.Integer()),
                              totalSlackUsersImportedUsers: Type.Optional(Type.Integer()),
                            }),
                          ),
                          videoConf: Type.Optional(
                            Type.Object({
                              videoConference: Type.Optional(
                                Type.Object({
                                  started: Type.Optional(Type.Integer()),
                                  ended: Type.Optional(Type.Integer()),
                                }),
                              ),
                              direct: Type.Optional(
                                Type.Object({
                                  calling: Type.Optional(Type.Integer()),
                                  started: Type.Optional(Type.Integer()),
                                  ended: Type.Optional(Type.Integer()),
                                }),
                              ),
                              livechat: Type.Optional(
                                Type.Object({
                                  started: Type.Optional(Type.Integer()),
                                  ended: Type.Optional(Type.Integer()),
                                }),
                              ),
                              settings: Type.Optional(
                                Type.Object({
                                  provider: Type.Optional(Type.String()),
                                  dms: Type.Optional(Type.String()),
                                  channels: Type.Optional(Type.String()),
                                  groups: Type.Optional(Type.String()),
                                  teams: Type.Optional(Type.String()),
                                }),
                              ),
                            }),
                          ),
                          contactVerification: Type.Optional(
                            Type.Object({
                              totalContacts: Type.Optional(Type.Integer()),
                              totalUnknownContacts: Type.Optional(Type.Integer()),
                              totalMergedContacts: Type.Optional(Type.String()),
                              totalConflicts: Type.Optional(Type.Integer()),
                              totalResolvedConflicts: Type.Optional(Type.String()),
                              totalBlockedContacts: Type.Optional(Type.Integer()),
                              totalPartiallyBlockedContacts: Type.Optional(Type.Integer()),
                              totalFullyBlockedContacts: Type.Optional(Type.Integer()),
                              totalVerifiedContacts: Type.Optional(Type.Integer()),
                              avgChannelsPerContact: Type.Optional(Type.Integer()),
                              totalContactsWithoutChannels: Type.Optional(Type.Integer()),
                              totalImportedContacts: Type.Optional(Type.String()),
                              totalUpsellViews: Type.Optional(Type.String()),
                              totalUpsellClicks: Type.Optional(Type.String()),
                            }),
                          ),
                          dashboardCount: Type.Optional(Type.Integer()),
                          messageAuditApply: Type.Optional(Type.Integer()),
                          messageAuditLoad: Type.Optional(Type.Integer()),
                          joinJitsiButton: Type.Optional(Type.Integer()),
                          slashCommandsJitsi: Type.Optional(Type.Integer()),
                          settings: Type.Optional(
                            Type.Object({
                              accounts: Type.Optional(
                                Type.Object({ account2fa: Type.Optional(Type.Boolean()) }),
                              ),
                              cannedResponses: Type.Optional(
                                Type.Object({
                                  cannedResponsesEnabled: Type.Optional(Type.Boolean()),
                                }),
                              ),
                              e2ee: Type.Optional(
                                Type.Object({
                                  e2e: Type.Optional(Type.Boolean()),
                                  e2eDefaultDirectRoom: Type.Optional(Type.Boolean()),
                                  e2eDefaultPrivateRoom: Type.Optional(Type.Boolean()),
                                }),
                              ),
                              email: Type.Optional(
                                Type.Object({
                                  smtp: Type.Optional(
                                    Type.Object({
                                      smtpHost: Type.Optional(Type.String()),
                                      smtpPort: Type.Optional(Type.String()),
                                      fromEmail: Type.Optional(Type.String()),
                                    }),
                                  ),
                                }),
                              ),
                              fileUpload: Type.Optional(
                                Type.Object({ fileUploadEnable: Type.Optional(Type.Boolean()) }),
                              ),
                              general: Type.Optional(
                                Type.Object({
                                  apps: Type.Optional(
                                    Type.Object({
                                      frameworkDevMode: Type.Optional(Type.String()),
                                      frameworkEnable: Type.Optional(Type.String()),
                                    }),
                                  ),
                                  nps: Type.Optional(
                                    Type.Object({ surveyEnabled: Type.Optional(Type.Boolean()) }),
                                  ),
                                  update: Type.Optional(
                                    Type.Object({ updateChecker: Type.Optional(Type.Boolean()) }),
                                  ),
                                }),
                              ),
                              liveStreamAndBroadcasting: Type.Optional(
                                Type.Object({
                                  liveStream: Type.Optional(Type.String()),
                                  broadcasting: Type.Optional(Type.String()),
                                }),
                              ),
                              message: Type.Optional(
                                Type.Object({
                                  allowEditing: Type.Optional(Type.Boolean()),
                                  allowDeleting: Type.Optional(Type.Boolean()),
                                  allowUnrecognizedSlashCommand: Type.Optional(Type.Boolean()),
                                  allowBadWordsFilter: Type.Optional(Type.Boolean()),
                                  readReceiptEnabled: Type.Optional(Type.Boolean()),
                                  readReceiptStoreUsers: Type.Optional(Type.Boolean()),
                                }),
                              ),
                              push: Type.Optional(
                                Type.Object({ pushEnable: Type.Optional(Type.Boolean()) }),
                              ),
                              search: Type.Optional(
                                Type.Object({
                                  defaultProvider: Type.Optional(
                                    Type.Object({
                                      globalSearchEnabled: Type.Optional(Type.String()),
                                    }),
                                  ),
                                }),
                              ),
                              threads: Type.Optional(
                                Type.Object({ threadsEnabled: Type.Optional(Type.Boolean()) }),
                              ),
                              webRTC: Type.Optional(
                                Type.Object({
                                  webRTCEnableChannel: Type.Optional(Type.String()),
                                  webRTCEnablePrivate: Type.Optional(Type.String()),
                                  webRTCEnableDirect: Type.Optional(Type.String()),
                                }),
                              ),
                            }),
                          ),
                          totalBroadcastRooms: Type.Optional(Type.Integer()),
                          totalTriggeredEmails: Type.Optional(Type.Integer()),
                          pushQueue: Type.Optional(Type.Integer()),
                          integrations: Type.Optional(
                            Type.Object({
                              totalIntegrations: Type.Optional(Type.Integer()),
                              totalIncoming: Type.Optional(Type.Integer()),
                              totalIncomingActive: Type.Optional(Type.Integer()),
                              totalOutgoing: Type.Optional(Type.Integer()),
                              totalOutgoingActive: Type.Optional(Type.Integer()),
                              totalWithScriptEnabled: Type.Optional(Type.Integer()),
                            }),
                          ),
                          enterprise: Type.Optional(
                            Type.Object({
                              modules: Type.Optional(Type.Array(Type.String())),
                              tags: Type.Optional(Type.Array(Type.String())),
                              seatRequests: Type.Optional(Type.Integer()),
                              livechatTags: Type.Optional(Type.Integer()),
                              cannedResponses: Type.Optional(Type.Integer()),
                              slas: Type.Optional(Type.Integer()),
                              omnichannelRoomsWithPriorities: Type.Optional(Type.Integer()),
                              omnichannelRoomsWithSlas: Type.Optional(Type.Integer()),
                              businessUnits: Type.Optional(Type.Integer()),
                              omnichannelPdfTranscriptSucceeded: Type.Optional(Type.Integer()),
                              livechatMonitors: Type.Optional(Type.Integer()),
                            }),
                          ),
                          teams: Type.Optional(
                            Type.Object({
                              totalTeams: Type.Optional(Type.Integer()),
                              totalRoomsInsideTeams: Type.Optional(Type.Integer()),
                              totalDefaultRoomsInsideTeams: Type.Optional(Type.Integer()),
                            }),
                          ),
                          totalRoomsWithStarred: Type.Optional(Type.Integer()),
                          totalRoomsWithPinned: Type.Optional(Type.Integer()),
                          totalUserTOTP: Type.Optional(Type.Integer()),
                          totalUserEmail2fa: Type.Optional(Type.Integer()),
                          totalPinned: Type.Optional(Type.Integer()),
                          totalStarred: Type.Optional(Type.Integer()),
                          totalLinkInvitation: Type.Optional(Type.Integer()),
                          totalLinkInvitationUses: Type.Optional(Type.Integer()),
                          totalEmailInvitation: Type.Optional(Type.Integer()),
                          totalE2ERooms: Type.Optional(Type.Integer()),
                          logoChange: Type.Optional(Type.Boolean()),
                          showHomeButton: Type.Optional(Type.Boolean()),
                          totalEncryptedMessages: Type.Optional(Type.Integer()),
                          totalManuallyAddedUsers: Type.Optional(Type.Integer()),
                          totalSubscriptionRoles: Type.Optional(Type.Integer()),
                          totalUserRoles: Type.Optional(Type.Integer()),
                          totalCustomRoles: Type.Optional(Type.Integer()),
                          totalWebRTCCalls: Type.Optional(Type.String()),
                          uncaughtExceptionsCount: Type.Optional(Type.Integer()),
                          push: Type.Optional(Type.Integer()),
                          pushSecured: Type.Optional(Type.Boolean()),
                          homeTitleChanged: Type.Optional(Type.Boolean()),
                          homeBodyChanged: Type.Optional(Type.Boolean()),
                          customCSSChanged: Type.Optional(Type.Boolean()),
                          onLogoutCustomScriptChanged: Type.Optional(Type.Boolean()),
                          loggedOutCustomScriptChanged: Type.Optional(Type.Boolean()),
                          loggedInCustomScriptChanged: Type.Optional(Type.Boolean()),
                          dailyPeakConnections: Type.Optional(Type.Integer()),
                          maxMonthlyPeakConnections: Type.Optional(Type.Integer()),
                          matrixFederation: Type.Optional(
                            Type.Object({
                              enabled: Type.Optional(Type.Boolean()),
                              maximumSizeOfPublicRoomsUsers: Type.Optional(Type.Boolean()),
                              biggestRoom: Type.Optional(Type.String()),
                              smallestRoom: Type.Optional(Type.String()),
                              amountOfExternalUsers: Type.Optional(Type.Integer()),
                              amountOfFederatedRooms: Type.Optional(Type.Integer()),
                              externalConnectedServers: Type.Optional(
                                Type.Object({
                                  quantity: Type.Optional(Type.Integer()),
                                  servers: Type.Optional(Type.Array(Type.Object({}))),
                                }),
                              ),
                            }),
                          ),
                          createdAt: Type.Optional(Type.String()),
                          _updatedAt: Type.Optional(Type.String()),
                          statsToken: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    count: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    total: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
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
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.Any()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    _id: Type.Optional(Type.String()),
                    wizard: Type.Optional(
                      Type.Object({
                        organizationType: Type.Optional(Type.String()),
                        industry: Type.Optional(Type.String()),
                        size: Type.Optional(Type.String()),
                        country: Type.Optional(Type.String()),
                        language: Type.Optional(Type.String()),
                        serverType: Type.Optional(Type.String()),
                        registerServer: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    uniqueId: Type.Optional(Type.String()),
                    installedAt: Type.Optional(Type.String()),
                    deploymentFingerprintHash: Type.Optional(Type.String()),
                    deploymentFingerprintVerified: Type.Optional(Type.Boolean()),
                    version: Type.Optional(Type.String()),
                    tag: Type.Optional(Type.String()),
                    branch: Type.Optional(Type.String()),
                    totalUsers: Type.Optional(Type.Integer()),
                    activeUsers: Type.Optional(Type.Integer()),
                    activeGuests: Type.Optional(Type.Integer()),
                    nonActiveUsers: Type.Optional(Type.Integer()),
                    appUsers: Type.Optional(Type.Integer()),
                    onlineUsers: Type.Optional(Type.Integer()),
                    awayUsers: Type.Optional(Type.Integer()),
                    busyUsers: Type.Optional(Type.Integer()),
                    totalConnectedUsers: Type.Optional(Type.Integer()),
                    offlineUsers: Type.Optional(Type.Integer()),
                    userLanguages: Type.Optional(
                      Type.Object({ none: Type.Optional(Type.Integer()) }),
                    ),
                    totalRooms: Type.Optional(Type.Integer()),
                    totalChannels: Type.Optional(Type.Integer()),
                    totalPrivateGroups: Type.Optional(Type.Integer()),
                    totalDirect: Type.Optional(Type.Integer()),
                    totalLivechat: Type.Optional(Type.Integer()),
                    totalDiscussions: Type.Optional(Type.Integer()),
                    totalThreads: Type.Optional(Type.Integer()),
                    totalLivechatVisitors: Type.Optional(Type.Integer()),
                    totalLivechatAgents: Type.Optional(Type.Integer()),
                    totalLivechatManagers: Type.Optional(Type.Integer()),
                    livechatEnabled: Type.Optional(Type.Boolean()),
                    isDepartmentRemovalEnabled: Type.Optional(Type.Boolean()),
                    omnichannelSources: Type.Optional(Type.Array(Type.Object({}))),
                    totalLivechatRoomsWithDepartment: Type.Optional(Type.Integer()),
                    departments: Type.Optional(Type.Integer()),
                    totalTriggers: Type.Optional(Type.Integer()),
                    archivedDepartments: Type.Optional(Type.Integer()),
                    totalCustomFields: Type.Optional(Type.Integer()),
                    totalLivechatPublicCustomFields: Type.Optional(Type.Integer()),
                    livechatAutomaticForwardingUnansweredChats: Type.Optional(Type.Boolean()),
                    routingAlgorithm: Type.Optional(Type.String()),
                    onHoldEnabled: Type.Optional(Type.String()),
                    lastChattedAgentPreferred: Type.Optional(Type.String()),
                    assignNewConversationsToContactManager: Type.Optional(Type.String()),
                    visitorAbandonment: Type.Optional(Type.String()),
                    emailInboxes: Type.Optional(Type.Integer()),
                    BusinessHours: Type.Optional(
                      Type.Object({
                        total: Type.Optional(Type.Integer()),
                        strategy: Type.Optional(Type.String()),
                      }),
                    ),
                    chatsOnHold: Type.Optional(Type.Integer()),
                    uniqueContactsOfLastMonth: Type.Optional(
                      Type.Object({
                        contactsCount: Type.Optional(Type.Integer()),
                        conversationsCount: Type.Optional(Type.Integer()),
                        sources: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    omnichannelContactsBySource: Type.Optional(
                      Type.Object({
                        contactsCount: Type.Optional(Type.Integer()),
                        conversationsCount: Type.Optional(Type.Integer()),
                        sources: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    totalChannelMessages: Type.Optional(Type.Integer()),
                    uniqueContactsOfYesterday: Type.Optional(
                      Type.Object({
                        contactsCount: Type.Optional(Type.Integer()),
                        conversationsCount: Type.Optional(Type.Integer()),
                        sources: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueContactsOfLastWeek: Type.Optional(
                      Type.Object({
                        contactsCount: Type.Optional(Type.Integer()),
                        conversationsCount: Type.Optional(Type.Integer()),
                        sources: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    totalPrivateGroupMessages: Type.Optional(Type.Integer()),
                    totalDiscussionsMessages: Type.Optional(Type.Integer()),
                    totalDirectMessages: Type.Optional(Type.Integer()),
                    totalLivechatMessages: Type.Optional(Type.Integer()),
                    totalMessages: Type.Optional(Type.Integer()),
                    lastLogin: Type.Optional(Type.String()),
                    lastMessageSentAt: Type.Optional(Type.String()),
                    lastSeenSubscription: Type.Optional(Type.String()),
                    os: Type.Optional(
                      Type.Object({
                        type: Type.Optional(Type.String()),
                        platform: Type.Optional(Type.String()),
                        arch: Type.Optional(Type.String()),
                        release: Type.Optional(Type.String()),
                        uptime: Type.Optional(Type.Number()),
                        loadavg: Type.Optional(Type.Array(Type.Number())),
                        totalmem: Type.Optional(Type.Integer()),
                        freemem: Type.Optional(Type.Integer()),
                        cpus: Type.Optional(
                          Type.Array(
                            Type.Object({
                              model: Type.Optional(Type.String()),
                              speed: Type.Optional(Type.Integer()),
                              times: Type.Optional(
                                Type.Object({
                                  user: Type.Optional(Type.Integer()),
                                  nice: Type.Optional(Type.Integer()),
                                  sys: Type.Optional(Type.Integer()),
                                  idle: Type.Optional(Type.Integer()),
                                  irq: Type.Optional(Type.Integer()),
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    process: Type.Optional(
                      Type.Object({
                        nodeVersion: Type.Optional(Type.String()),
                        pid: Type.Optional(Type.Integer()),
                        uptime: Type.Optional(Type.Number()),
                      }),
                    ),
                    deploy: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        platform: Type.Optional(Type.String()),
                      }),
                    ),
                    fips: Type.Optional(Type.Boolean()),
                    readReceiptsEnabled: Type.Optional(Type.Boolean()),
                    readReceiptsDetailed: Type.Optional(Type.Boolean()),
                    enterpriseReady: Type.Optional(Type.Boolean()),
                    fileStoreType: Type.Optional(Type.String()),
                    uploadsTotal: Type.Optional(Type.Integer()),
                    uploadsTotalSize: Type.Optional(Type.Integer()),
                    migration: Type.Optional(
                      Type.Object({
                        _id: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                        locked: Type.Optional(Type.Boolean()),
                        version: Type.Optional(Type.Integer()),
                      }),
                    ),
                    instanceCount: Type.Optional(Type.Integer()),
                    msEnabled: Type.Optional(Type.Boolean()),
                    oplogEnabled: Type.Optional(Type.Boolean()),
                    mongoVersion: Type.Optional(Type.String()),
                    mongoStorageEngine: Type.Optional(Type.String()),
                    apps: Type.Optional(
                      Type.Object({
                        engineVersion: Type.Optional(Type.String()),
                        totalInstalled: Type.Optional(Type.Integer()),
                        totalActive: Type.Optional(Type.Integer()),
                        totalFailed: Type.Optional(Type.Integer()),
                        totalPrivateApps: Type.Optional(Type.Integer()),
                        totalPrivateAppsEnabled: Type.Optional(Type.Integer()),
                      }),
                    ),
                    uniqueUsersOfYesterday: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueDevicesOfYesterday: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueUsersOfLastMonth: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueUsersOfLastWeek: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueOSOfYesterday: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueDevicesOfLastMonth: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueOSOfLastMonth: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueDevicesOfLastWeek: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    uniqueOSOfLastWeek: Type.Optional(
                      Type.Object({
                        year: Type.Optional(Type.Integer()),
                        month: Type.Optional(Type.Integer()),
                        day: Type.Optional(Type.Integer()),
                        data: Type.Optional(Type.Array(Type.Object({}))),
                      }),
                    ),
                    services: Type.Optional(
                      Type.Object({
                        ldap: Type.Optional(
                          Type.Object({
                            users: Type.Optional(Type.Integer()),
                            enabled: Type.Optional(Type.Boolean()),
                            loginFallback: Type.Optional(Type.Boolean()),
                            encryption: Type.Optional(Type.String()),
                            mergeUsers: Type.Optional(Type.Boolean()),
                            syncRoles: Type.Optional(Type.String()),
                            syncRolesAutoRemove: Type.Optional(Type.String()),
                            syncData: Type.Optional(Type.String()),
                            syncChannels: Type.Optional(Type.String()),
                            syncAvatar: Type.Optional(Type.Boolean()),
                            groupFilter: Type.Optional(Type.Boolean()),
                            backgroundSync: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(Type.String()),
                                interval: Type.Optional(Type.String()),
                                newUsers: Type.Optional(Type.String()),
                                existingUsers: Type.Optional(Type.String()),
                              }),
                            ),
                            ee: Type.Optional(
                              Type.Object({
                                syncActiveState: Type.Optional(Type.String()),
                                syncTeams: Type.Optional(Type.String()),
                                syncRoles: Type.Optional(Type.String()),
                              }),
                            ),
                          }),
                        ),
                        saml: Type.Optional(
                          Type.Object({
                            enabled: Type.Optional(Type.String()),
                            users: Type.Optional(Type.Integer()),
                            signatureValidationType: Type.Optional(Type.String()),
                            generateUsername: Type.Optional(Type.String()),
                            updateSubscriptionsOnLogin: Type.Optional(Type.String()),
                            syncRoles: Type.Optional(Type.String()),
                            userDataCustomFieldMap: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        cas: Type.Optional(
                          Type.Object({
                            enabled: Type.Optional(Type.Boolean()),
                            users: Type.Optional(Type.Integer()),
                            allowUserCreation: Type.Optional(Type.Boolean()),
                            alwaysSyncUserData: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        oauth: Type.Optional(
                          Type.Object({
                            apple: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(Type.Boolean()),
                                users: Type.Optional(Type.Integer()),
                              }),
                            ),
                            github: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(Type.Boolean()),
                                users: Type.Optional(Type.Integer()),
                              }),
                            ),
                            gitlab: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(Type.Boolean()),
                                users: Type.Optional(Type.Integer()),
                              }),
                            ),
                            google: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(Type.Boolean()),
                                users: Type.Optional(Type.Integer()),
                              }),
                            ),
                            nextcloud: Type.Optional(
                              Type.Object({
                                enabled: Type.Optional(Type.Boolean()),
                                users: Type.Optional(Type.Integer()),
                              }),
                            ),
                            custom: Type.Optional(Type.Object({})),
                          }),
                        ),
                      }),
                    ),
                    importer: Type.Optional(
                      Type.Object({
                        totalCSVImportedUsers: Type.Optional(Type.Integer()),
                        totalHipchatEnterpriseImportedUsers: Type.Optional(Type.Integer()),
                        totalSlackImportedUsers: Type.Optional(Type.Integer()),
                        totalSlackUsersImportedUsers: Type.Optional(Type.Integer()),
                      }),
                    ),
                    videoConf: Type.Optional(
                      Type.Object({
                        videoConference: Type.Optional(
                          Type.Object({
                            started: Type.Optional(Type.Integer()),
                            ended: Type.Optional(Type.Integer()),
                          }),
                        ),
                        direct: Type.Optional(
                          Type.Object({
                            calling: Type.Optional(Type.Integer()),
                            started: Type.Optional(Type.Integer()),
                            ended: Type.Optional(Type.Integer()),
                          }),
                        ),
                        livechat: Type.Optional(
                          Type.Object({
                            started: Type.Optional(Type.Integer()),
                            ended: Type.Optional(Type.Integer()),
                          }),
                        ),
                        settings: Type.Optional(
                          Type.Object({
                            provider: Type.Optional(Type.String()),
                            dms: Type.Optional(Type.String()),
                            channels: Type.Optional(Type.String()),
                            groups: Type.Optional(Type.String()),
                            teams: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    contactVerification: Type.Optional(
                      Type.Object({
                        totalContacts: Type.Optional(Type.Integer()),
                        totalUnknownContacts: Type.Optional(Type.Integer()),
                        totalMergedContacts: Type.Optional(Type.String()),
                        totalConflicts: Type.Optional(Type.Integer()),
                        totalResolvedConflicts: Type.Optional(Type.String()),
                        totalBlockedContacts: Type.Optional(Type.Integer()),
                        totalPartiallyBlockedContacts: Type.Optional(Type.Integer()),
                        totalFullyBlockedContacts: Type.Optional(Type.Integer()),
                        totalVerifiedContacts: Type.Optional(Type.Integer()),
                        avgChannelsPerContact: Type.Optional(Type.Integer()),
                        totalContactsWithoutChannels: Type.Optional(Type.Integer()),
                        totalImportedContacts: Type.Optional(Type.String()),
                        totalUpsellViews: Type.Optional(Type.String()),
                        totalUpsellClicks: Type.Optional(Type.String()),
                      }),
                    ),
                    dashboardCount: Type.Optional(Type.Integer()),
                    messageAuditApply: Type.Optional(Type.Integer()),
                    messageAuditLoad: Type.Optional(Type.Integer()),
                    joinJitsiButton: Type.Optional(Type.Integer()),
                    slashCommandsJitsi: Type.Optional(Type.Integer()),
                    settings: Type.Optional(
                      Type.Object({
                        accounts: Type.Optional(
                          Type.Object({ account2fa: Type.Optional(Type.Boolean()) }),
                        ),
                        cannedResponses: Type.Optional(
                          Type.Object({ cannedResponsesEnabled: Type.Optional(Type.Boolean()) }),
                        ),
                        e2ee: Type.Optional(
                          Type.Object({
                            e2e: Type.Optional(Type.Boolean()),
                            e2eDefaultDirectRoom: Type.Optional(Type.Boolean()),
                            e2eDefaultPrivateRoom: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        email: Type.Optional(
                          Type.Object({
                            smtp: Type.Optional(
                              Type.Object({
                                smtpHost: Type.Optional(Type.String()),
                                smtpPort: Type.Optional(Type.String()),
                                fromEmail: Type.Optional(Type.String()),
                              }),
                            ),
                          }),
                        ),
                        fileUpload: Type.Optional(
                          Type.Object({ fileUploadEnable: Type.Optional(Type.Boolean()) }),
                        ),
                        general: Type.Optional(
                          Type.Object({
                            apps: Type.Optional(
                              Type.Object({
                                frameworkDevMode: Type.Optional(Type.String()),
                                frameworkEnable: Type.Optional(Type.String()),
                              }),
                            ),
                            nps: Type.Optional(
                              Type.Object({ surveyEnabled: Type.Optional(Type.Boolean()) }),
                            ),
                            update: Type.Optional(
                              Type.Object({ updateChecker: Type.Optional(Type.Boolean()) }),
                            ),
                          }),
                        ),
                        liveStreamAndBroadcasting: Type.Optional(
                          Type.Object({
                            liveStream: Type.Optional(Type.String()),
                            broadcasting: Type.Optional(Type.String()),
                          }),
                        ),
                        message: Type.Optional(
                          Type.Object({
                            allowEditing: Type.Optional(Type.Boolean()),
                            allowDeleting: Type.Optional(Type.Boolean()),
                            allowUnrecognizedSlashCommand: Type.Optional(Type.Boolean()),
                            allowBadWordsFilter: Type.Optional(Type.Boolean()),
                            readReceiptEnabled: Type.Optional(Type.Boolean()),
                            readReceiptStoreUsers: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        push: Type.Optional(
                          Type.Object({ pushEnable: Type.Optional(Type.Boolean()) }),
                        ),
                        search: Type.Optional(
                          Type.Object({
                            defaultProvider: Type.Optional(
                              Type.Object({ globalSearchEnabled: Type.Optional(Type.String()) }),
                            ),
                          }),
                        ),
                        threads: Type.Optional(
                          Type.Object({ threadsEnabled: Type.Optional(Type.Boolean()) }),
                        ),
                        webRTC: Type.Optional(
                          Type.Object({
                            webRTCEnableChannel: Type.Optional(Type.String()),
                            webRTCEnablePrivate: Type.Optional(Type.String()),
                            webRTCEnableDirect: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    totalBroadcastRooms: Type.Optional(Type.Integer()),
                    totalTriggeredEmails: Type.Optional(Type.Integer()),
                    pushQueue: Type.Optional(Type.Integer()),
                    integrations: Type.Optional(
                      Type.Object({
                        totalIntegrations: Type.Optional(Type.Integer()),
                        totalIncoming: Type.Optional(Type.Integer()),
                        totalIncomingActive: Type.Optional(Type.Integer()),
                        totalOutgoing: Type.Optional(Type.Integer()),
                        totalOutgoingActive: Type.Optional(Type.Integer()),
                        totalWithScriptEnabled: Type.Optional(Type.Integer()),
                      }),
                    ),
                    enterprise: Type.Optional(
                      Type.Object({
                        modules: Type.Optional(Type.Array(Type.String())),
                        tags: Type.Optional(Type.Array(Type.String())),
                        seatRequests: Type.Optional(Type.Integer()),
                        livechatTags: Type.Optional(Type.Integer()),
                        cannedResponses: Type.Optional(Type.Integer()),
                        slas: Type.Optional(Type.Integer()),
                        omnichannelRoomsWithPriorities: Type.Optional(Type.Integer()),
                        omnichannelRoomsWithSlas: Type.Optional(Type.Integer()),
                        businessUnits: Type.Optional(Type.Integer()),
                        omnichannelPdfTranscriptSucceeded: Type.Optional(Type.Integer()),
                        livechatMonitors: Type.Optional(Type.Integer()),
                      }),
                    ),
                    teams: Type.Optional(
                      Type.Object({
                        totalTeams: Type.Optional(Type.Integer()),
                        totalRoomsInsideTeams: Type.Optional(Type.Integer()),
                        totalDefaultRoomsInsideTeams: Type.Optional(Type.Integer()),
                      }),
                    ),
                    totalRoomsWithStarred: Type.Optional(Type.Integer()),
                    totalRoomsWithPinned: Type.Optional(Type.Integer()),
                    totalUserTOTP: Type.Optional(Type.Integer()),
                    totalUserEmail2fa: Type.Optional(Type.Integer()),
                    totalPinned: Type.Optional(Type.Integer()),
                    totalStarred: Type.Optional(Type.Integer()),
                    totalLinkInvitation: Type.Optional(Type.Integer()),
                    totalLinkInvitationUses: Type.Optional(Type.Integer()),
                    totalEmailInvitation: Type.Optional(Type.Integer()),
                    totalE2ERooms: Type.Optional(Type.Integer()),
                    logoChange: Type.Optional(Type.Boolean()),
                    showHomeButton: Type.Optional(Type.Boolean()),
                    totalEncryptedMessages: Type.Optional(Type.Integer()),
                    totalManuallyAddedUsers: Type.Optional(Type.Integer()),
                    totalSubscriptionRoles: Type.Optional(Type.Integer()),
                    totalUserRoles: Type.Optional(Type.Integer()),
                    totalCustomRoles: Type.Optional(Type.Integer()),
                    totalWebRTCCalls: Type.Optional(Type.String()),
                    uncaughtExceptionsCount: Type.Optional(Type.Integer()),
                    push: Type.Optional(Type.Integer()),
                    pushSecured: Type.Optional(Type.Boolean()),
                    homeTitleChanged: Type.Optional(Type.Boolean()),
                    homeBodyChanged: Type.Optional(Type.Boolean()),
                    customCSSChanged: Type.Optional(Type.Boolean()),
                    onLogoutCustomScriptChanged: Type.Optional(Type.Boolean()),
                    loggedOutCustomScriptChanged: Type.Optional(Type.Boolean()),
                    loggedInCustomScriptChanged: Type.Optional(Type.Boolean()),
                    dailyPeakConnections: Type.Optional(Type.Integer()),
                    maxMonthlyPeakConnections: Type.Optional(Type.Integer()),
                    matrixFederation: Type.Optional(
                      Type.Object({
                        enabled: Type.Optional(Type.Boolean()),
                        maximumSizeOfPublicRoomsUsers: Type.Optional(Type.Boolean()),
                        biggestRoom: Type.Optional(Type.String()),
                        smallestRoom: Type.Optional(Type.String()),
                        amountOfExternalUsers: Type.Optional(Type.Integer()),
                        amountOfFederatedRooms: Type.Optional(Type.Integer()),
                        externalConnectedServers: Type.Optional(
                          Type.Object({
                            quantity: Type.Optional(Type.Integer()),
                            servers: Type.Optional(Type.Array(Type.Object({}))),
                          }),
                        ),
                      }),
                    ),
                    createdAt: Type.Optional(Type.String()),
                    _updatedAt: Type.Optional(Type.String()),
                    statsToken: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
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
      toStandardSchemaV1(
        Type.Object({
          refresh: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          params: Type.Array(
            Type.Object({
              eventName: Type.Union(
                [Type.Literal('slashCommandsStats'), Type.Literal('updateCounter')],
                {
                  description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
                  examples: ['slashCommandsStats'],
                },
              ),
              timestamp: Type.Optional(
                Type.Number({
                  description: 'The time the event happened, as a Unix timestamp in milliseconds.',
                  examples: [1759920000000],
                }),
              ),
              command: Type.Optional(
                Type.String({
                  description:
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  examples: ['jitsi'],
                }),
              ),
              settingsId: Type.Optional(
                Type.String({
                  description:
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  examples: ['Engagement_Dashboard_Load_Count'],
                }),
              ),
            }),
            {
              description: 'The list of telemetry events to send. Each event is an object.',
              examples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]],
            },
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    days: Type.Optional(
                      Type.Array(
                        Type.Object({
                          day: Type.Optional(Type.String()),
                          users: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    period: Type.Optional(
                      Type.Object({
                        count: Type.Optional(Type.Integer()),
                        variation: Type.Optional(Type.Integer()),
                      }),
                    ),
                    yesterday: Type.Optional(
                      Type.Object({
                        count: Type.Optional(Type.Integer()),
                        variation: Type.Optional(Type.Integer()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start: Type.String(), end: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    month: Type.Optional(
                      Type.Array(
                        Type.Object({
                          usersList: Type.Optional(Type.Array(Type.String())),
                          users: Type.Optional(Type.Integer()),
                          day: Type.Optional(Type.Integer()),
                          month: Type.Optional(Type.Integer()),
                          year: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start: Type.String(), end: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    week: Type.Optional(
                      Type.Array(
                        Type.Object({
                          users: Type.Optional(Type.Integer()),
                          hour: Type.Optional(Type.Integer()),
                          day: Type.Optional(Type.Integer()),
                          month: Type.Optional(Type.Integer()),
                          year: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start: Type.String(), end: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    hours: Type.Optional(
                      Type.Array(
                        Type.Object({
                          users: Type.Optional(Type.Integer()),
                          hour: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator('query', toStandardSchemaV1(Type.Object({ start: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    month: Type.Optional(
                      Type.Array(
                        Type.Object({
                          users: Type.Optional(Type.Integer()),
                          day: Type.Optional(Type.Integer()),
                          month: Type.Optional(Type.Integer()),
                          year: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator('query', toStandardSchemaV1(Type.Object({ start: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    days: Type.Optional(
                      Type.Array(
                        Type.Object({
                          day: Type.Optional(Type.String()),
                          messages: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    period: Type.Optional(
                      Type.Object({
                        count: Type.Optional(Type.Integer()),
                        variation: Type.Optional(Type.Integer()),
                      }),
                    ),
                    yesterday: Type.Optional(
                      Type.Object({
                        count: Type.Optional(Type.Integer()),
                        variation: Type.Optional(Type.Integer()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start: Type.String(), end: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    origins: Type.Optional(
                      Type.Array(
                        Type.Object({
                          messages: Type.Optional(Type.Integer()),
                          t: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start: Type.String(), end: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          messages: Type.Optional(Type.Integer()),
                          t: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String()),
                          usernames: Type.Optional(Type.Array(Type.Object({}))),
                        }),
                      ),
                    ),
                    success: Type.Optional(Type.Boolean()),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ start: Type.String(), end: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          room: Type.Optional(
                            Type.Object({
                              _id: Type.Optional(Type.String()),
                              name: Type.Optional(Type.String()),
                              ts: Type.Optional(Type.String()),
                              t: Type.Optional(Type.String()),
                              _updatedAt: Type.Optional(Type.String()),
                            }),
                          ),
                          messages: Type.Optional(Type.Integer()),
                          lastWeekMessages: Type.Optional(Type.Integer()),
                          diffFromLastWeek: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    total: Type.Optional(Type.Integer()),
                    offset: Type.Optional(Type.Integer()),
                    count: Type.Optional(Type.Integer()),
                    success: Type.Optional(Type.Boolean()),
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
      toStandardSchemaV1(
        Type.Object({
          start: Type.String(),
          end: Type.String(),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
