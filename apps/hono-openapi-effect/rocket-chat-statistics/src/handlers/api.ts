import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    statistics: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          _id: Schema.optionalKey(Schema.String),
                          wizard: Schema.optionalKey(
                            Schema.Struct({
                              organizationType: Schema.optionalKey(Schema.String),
                              industry: Schema.optionalKey(Schema.String),
                              size: Schema.optionalKey(Schema.String),
                              country: Schema.optionalKey(Schema.String),
                              language: Schema.optionalKey(Schema.String),
                              serverType: Schema.optionalKey(Schema.String),
                              registerServer: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                          uniqueId: Schema.optionalKey(Schema.String),
                          installedAt: Schema.optionalKey(Schema.String),
                          deploymentFingerprintHash: Schema.optionalKey(Schema.String),
                          deploymentFingerprintVerified: Schema.optionalKey(Schema.Boolean),
                          version: Schema.optionalKey(Schema.String),
                          tag: Schema.optionalKey(Schema.String),
                          branch: Schema.optionalKey(Schema.String),
                          totalUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          activeGuests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          nonActiveUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          appUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          onlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          awayUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          busyUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalConnectedUsers: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          offlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          userLanguages: Schema.optionalKey(
                            Schema.Struct({
                              none: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                          totalRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalPrivateGroups: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalDirect: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalLivechat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalDiscussions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalLivechatVisitors: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalLivechatAgents: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalLivechatManagers: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          livechatEnabled: Schema.optionalKey(Schema.Boolean),
                          isDepartmentRemovalEnabled: Schema.optionalKey(Schema.Boolean),
                          omnichannelSources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          totalLivechatRoomsWithDepartment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          departments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalTriggers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          archivedDepartments: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalCustomFields: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalLivechatPublicCustomFields: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          livechatAutomaticForwardingUnansweredChats: Schema.optionalKey(
                            Schema.Boolean,
                          ),
                          routingAlgorithm: Schema.optionalKey(Schema.String),
                          onHoldEnabled: Schema.optionalKey(Schema.String),
                          lastChattedAgentPreferred: Schema.optionalKey(Schema.String),
                          assignNewConversationsToContactManager: Schema.optionalKey(Schema.String),
                          visitorAbandonment: Schema.optionalKey(Schema.String),
                          emailInboxes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          BusinessHours: Schema.optionalKey(
                            Schema.Struct({
                              total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              strategy: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          chatsOnHold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          uniqueContactsOfLastMonth: Schema.optionalKey(
                            Schema.Struct({
                              contactsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              conversationsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          omnichannelContactsBySource: Schema.optionalKey(
                            Schema.Struct({
                              contactsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              conversationsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          totalChannelMessages: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          uniqueContactsOfYesterday: Schema.optionalKey(
                            Schema.Struct({
                              contactsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              conversationsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueContactsOfLastWeek: Schema.optionalKey(
                            Schema.Struct({
                              contactsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              conversationsCount: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          totalPrivateGroupMessages: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalDiscussionsMessages: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalDirectMessages: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalLivechatMessages: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          lastLogin: Schema.optionalKey(Schema.String),
                          lastMessageSentAt: Schema.optionalKey(Schema.String),
                          lastSeenSubscription: Schema.optionalKey(Schema.String),
                          os: Schema.optionalKey(
                            Schema.Struct({
                              type: Schema.optionalKey(Schema.String),
                              platform: Schema.optionalKey(Schema.String),
                              arch: Schema.optionalKey(Schema.String),
                              release: Schema.optionalKey(Schema.String),
                              uptime: Schema.optionalKey(Schema.Number),
                              loadavg: Schema.optionalKey(Schema.Array(Schema.Number)),
                              totalmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              freemem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              cpus: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    model: Schema.optionalKey(Schema.String),
                                    speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                    times: Schema.optionalKey(
                                      Schema.Struct({
                                        user: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        nice: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        sys: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        idle: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                        irq: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()),
                                        ),
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                          process: Schema.optionalKey(
                            Schema.Struct({
                              nodeVersion: Schema.optionalKey(Schema.String),
                              pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              uptime: Schema.optionalKey(Schema.Number),
                            }),
                          ),
                          deploy: Schema.optionalKey(
                            Schema.Struct({
                              method: Schema.optionalKey(Schema.String),
                              platform: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          fips: Schema.optionalKey(Schema.Boolean),
                          readReceiptsEnabled: Schema.optionalKey(Schema.Boolean),
                          readReceiptsDetailed: Schema.optionalKey(Schema.Boolean),
                          enterpriseReady: Schema.optionalKey(Schema.Boolean),
                          fileStoreType: Schema.optionalKey(Schema.String),
                          uploadsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          uploadsTotalSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          migration: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              _updatedAt: Schema.optionalKey(Schema.String),
                              locked: Schema.optionalKey(Schema.Boolean),
                              version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                          instanceCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          msEnabled: Schema.optionalKey(Schema.Boolean),
                          oplogEnabled: Schema.optionalKey(Schema.Boolean),
                          mongoVersion: Schema.optionalKey(Schema.String),
                          mongoStorageEngine: Schema.optionalKey(Schema.String),
                          apps: Schema.optionalKey(
                            Schema.Struct({
                              engineVersion: Schema.optionalKey(Schema.String),
                              totalInstalled: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              totalFailed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              totalPrivateApps: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalPrivateAppsEnabled: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                          uniqueUsersOfYesterday: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueDevicesOfYesterday: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueUsersOfLastMonth: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueUsersOfLastWeek: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueOSOfYesterday: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueDevicesOfLastMonth: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueOSOfLastMonth: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueDevicesOfLastWeek: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          uniqueOSOfLastWeek: Schema.optionalKey(
                            Schema.Struct({
                              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            }),
                          ),
                          services: Schema.optionalKey(
                            Schema.Struct({
                              ldap: Schema.optionalKey(
                                Schema.Struct({
                                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  enabled: Schema.optionalKey(Schema.Boolean),
                                  loginFallback: Schema.optionalKey(Schema.Boolean),
                                  encryption: Schema.optionalKey(Schema.String),
                                  mergeUsers: Schema.optionalKey(Schema.Boolean),
                                  syncRoles: Schema.optionalKey(Schema.String),
                                  syncRolesAutoRemove: Schema.optionalKey(Schema.String),
                                  syncData: Schema.optionalKey(Schema.String),
                                  syncChannels: Schema.optionalKey(Schema.String),
                                  syncAvatar: Schema.optionalKey(Schema.Boolean),
                                  groupFilter: Schema.optionalKey(Schema.Boolean),
                                  backgroundSync: Schema.optionalKey(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(Schema.String),
                                      interval: Schema.optionalKey(Schema.String),
                                      newUsers: Schema.optionalKey(Schema.String),
                                      existingUsers: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                  ee: Schema.optionalKey(
                                    Schema.Struct({
                                      syncActiveState: Schema.optionalKey(Schema.String),
                                      syncTeams: Schema.optionalKey(Schema.String),
                                      syncRoles: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              saml: Schema.optionalKey(
                                Schema.Struct({
                                  enabled: Schema.optionalKey(Schema.String),
                                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  signatureValidationType: Schema.optionalKey(Schema.String),
                                  generateUsername: Schema.optionalKey(Schema.String),
                                  updateSubscriptionsOnLogin: Schema.optionalKey(Schema.String),
                                  syncRoles: Schema.optionalKey(Schema.String),
                                  userDataCustomFieldMap: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              cas: Schema.optionalKey(
                                Schema.Struct({
                                  enabled: Schema.optionalKey(Schema.Boolean),
                                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  allowUserCreation: Schema.optionalKey(Schema.Boolean),
                                  alwaysSyncUserData: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              oauth: Schema.optionalKey(
                                Schema.Struct({
                                  apple: Schema.optionalKey(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(Schema.Boolean),
                                      users: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                    }),
                                  ),
                                  github: Schema.optionalKey(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(Schema.Boolean),
                                      users: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                    }),
                                  ),
                                  gitlab: Schema.optionalKey(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(Schema.Boolean),
                                      users: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                    }),
                                  ),
                                  google: Schema.optionalKey(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(Schema.Boolean),
                                      users: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                    }),
                                  ),
                                  nextcloud: Schema.optionalKey(
                                    Schema.Struct({
                                      enabled: Schema.optionalKey(Schema.Boolean),
                                      users: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()),
                                      ),
                                    }),
                                  ),
                                  custom: Schema.optionalKey(Schema.Struct({})),
                                }),
                              ),
                            }),
                          ),
                          importer: Schema.optionalKey(
                            Schema.Struct({
                              totalCSVImportedUsers: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalHipchatEnterpriseImportedUsers: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalSlackImportedUsers: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalSlackUsersImportedUsers: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                          videoConf: Schema.optionalKey(
                            Schema.Struct({
                              videoConference: Schema.optionalKey(
                                Schema.Struct({
                                  started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                }),
                              ),
                              direct: Schema.optionalKey(
                                Schema.Struct({
                                  calling: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                }),
                              ),
                              livechat: Schema.optionalKey(
                                Schema.Struct({
                                  started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                }),
                              ),
                              settings: Schema.optionalKey(
                                Schema.Struct({
                                  provider: Schema.optionalKey(Schema.String),
                                  dms: Schema.optionalKey(Schema.String),
                                  channels: Schema.optionalKey(Schema.String),
                                  groups: Schema.optionalKey(Schema.String),
                                  teams: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                          contactVerification: Schema.optionalKey(
                            Schema.Struct({
                              totalContacts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalUnknownContacts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalMergedContacts: Schema.optionalKey(Schema.String),
                              totalConflicts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalResolvedConflicts: Schema.optionalKey(Schema.String),
                              totalBlockedContacts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalPartiallyBlockedContacts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalFullyBlockedContacts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalVerifiedContacts: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              avgChannelsPerContact: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalContactsWithoutChannels: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalImportedContacts: Schema.optionalKey(Schema.String),
                              totalUpsellViews: Schema.optionalKey(Schema.String),
                              totalUpsellClicks: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          dashboardCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          messageAuditApply: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          messageAuditLoad: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          joinJitsiButton: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          slashCommandsJitsi: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          settings: Schema.optionalKey(
                            Schema.Struct({
                              accounts: Schema.optionalKey(
                                Schema.Struct({ account2fa: Schema.optionalKey(Schema.Boolean) }),
                              ),
                              cannedResponses: Schema.optionalKey(
                                Schema.Struct({
                                  cannedResponsesEnabled: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              e2ee: Schema.optionalKey(
                                Schema.Struct({
                                  e2e: Schema.optionalKey(Schema.Boolean),
                                  e2eDefaultDirectRoom: Schema.optionalKey(Schema.Boolean),
                                  e2eDefaultPrivateRoom: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              email: Schema.optionalKey(
                                Schema.Struct({
                                  smtp: Schema.optionalKey(
                                    Schema.Struct({
                                      smtpHost: Schema.optionalKey(Schema.String),
                                      smtpPort: Schema.optionalKey(Schema.String),
                                      fromEmail: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              fileUpload: Schema.optionalKey(
                                Schema.Struct({
                                  fileUploadEnable: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              general: Schema.optionalKey(
                                Schema.Struct({
                                  apps: Schema.optionalKey(
                                    Schema.Struct({
                                      frameworkDevMode: Schema.optionalKey(Schema.String),
                                      frameworkEnable: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                  nps: Schema.optionalKey(
                                    Schema.Struct({
                                      surveyEnabled: Schema.optionalKey(Schema.Boolean),
                                    }),
                                  ),
                                  update: Schema.optionalKey(
                                    Schema.Struct({
                                      updateChecker: Schema.optionalKey(Schema.Boolean),
                                    }),
                                  ),
                                }),
                              ),
                              liveStreamAndBroadcasting: Schema.optionalKey(
                                Schema.Struct({
                                  liveStream: Schema.optionalKey(Schema.String),
                                  broadcasting: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              message: Schema.optionalKey(
                                Schema.Struct({
                                  allowEditing: Schema.optionalKey(Schema.Boolean),
                                  allowDeleting: Schema.optionalKey(Schema.Boolean),
                                  allowUnrecognizedSlashCommand: Schema.optionalKey(Schema.Boolean),
                                  allowBadWordsFilter: Schema.optionalKey(Schema.Boolean),
                                  readReceiptEnabled: Schema.optionalKey(Schema.Boolean),
                                  readReceiptStoreUsers: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              push: Schema.optionalKey(
                                Schema.Struct({ pushEnable: Schema.optionalKey(Schema.Boolean) }),
                              ),
                              search: Schema.optionalKey(
                                Schema.Struct({
                                  defaultProvider: Schema.optionalKey(
                                    Schema.Struct({
                                      globalSearchEnabled: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              threads: Schema.optionalKey(
                                Schema.Struct({
                                  threadsEnabled: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                              webRTC: Schema.optionalKey(
                                Schema.Struct({
                                  webRTCEnableChannel: Schema.optionalKey(Schema.String),
                                  webRTCEnablePrivate: Schema.optionalKey(Schema.String),
                                  webRTCEnableDirect: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                          totalBroadcastRooms: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalTriggeredEmails: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          pushQueue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          integrations: Schema.optionalKey(
                            Schema.Struct({
                              totalIntegrations: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalIncoming: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalIncomingActive: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalOutgoing: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalOutgoingActive: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalWithScriptEnabled: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                          enterprise: Schema.optionalKey(
                            Schema.Struct({
                              modules: Schema.optionalKey(Schema.Array(Schema.String)),
                              tags: Schema.optionalKey(Schema.Array(Schema.String)),
                              seatRequests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              livechatTags: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              cannedResponses: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              slas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              omnichannelRoomsWithPriorities: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              omnichannelRoomsWithSlas: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              businessUnits: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              omnichannelPdfTranscriptSucceeded: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              livechatMonitors: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                          teams: Schema.optionalKey(
                            Schema.Struct({
                              totalTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              totalRoomsInsideTeams: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              totalDefaultRoomsInsideTeams: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                            }),
                          ),
                          totalRoomsWithStarred: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalRoomsWithPinned: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalUserTOTP: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalUserEmail2fa: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalLinkInvitation: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalLinkInvitationUses: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalEmailInvitation: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalE2ERooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          logoChange: Schema.optionalKey(Schema.Boolean),
                          showHomeButton: Schema.optionalKey(Schema.Boolean),
                          totalEncryptedMessages: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalManuallyAddedUsers: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalSubscriptionRoles: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          totalUserRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalCustomRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          totalWebRTCCalls: Schema.optionalKey(Schema.String),
                          uncaughtExceptionsCount: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          push: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          pushSecured: Schema.optionalKey(Schema.Boolean),
                          homeTitleChanged: Schema.optionalKey(Schema.Boolean),
                          homeBodyChanged: Schema.optionalKey(Schema.Boolean),
                          customCSSChanged: Schema.optionalKey(Schema.Boolean),
                          onLogoutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                          loggedOutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                          loggedInCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                          dailyPeakConnections: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          maxMonthlyPeakConnections: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()),
                          ),
                          matrixFederation: Schema.optionalKey(
                            Schema.Struct({
                              enabled: Schema.optionalKey(Schema.Boolean),
                              maximumSizeOfPublicRoomsUsers: Schema.optionalKey(Schema.Boolean),
                              biggestRoom: Schema.optionalKey(Schema.String),
                              smallestRoom: Schema.optionalKey(Schema.String),
                              amountOfExternalUsers: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              amountOfFederatedRooms: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              externalConnectedServers: Schema.optionalKey(
                                Schema.Struct({
                                  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  servers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                                }),
                              ),
                            }),
                          ),
                          createdAt: Schema.optionalKey(Schema.String),
                          _updatedAt: Schema.optionalKey(Schema.String),
                          statsToken: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    wizard: Schema.optionalKey(
                      Schema.Struct({
                        organizationType: Schema.optionalKey(Schema.String),
                        industry: Schema.optionalKey(Schema.String),
                        size: Schema.optionalKey(Schema.String),
                        country: Schema.optionalKey(Schema.String),
                        language: Schema.optionalKey(Schema.String),
                        serverType: Schema.optionalKey(Schema.String),
                        registerServer: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    uniqueId: Schema.optionalKey(Schema.String),
                    installedAt: Schema.optionalKey(Schema.String),
                    deploymentFingerprintHash: Schema.optionalKey(Schema.String),
                    deploymentFingerprintVerified: Schema.optionalKey(Schema.Boolean),
                    version: Schema.optionalKey(Schema.String),
                    tag: Schema.optionalKey(Schema.String),
                    branch: Schema.optionalKey(Schema.String),
                    totalUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    activeGuests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    nonActiveUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    appUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    onlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    awayUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    busyUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalConnectedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    userLanguages: Schema.optionalKey(
                      Schema.Struct({
                        none: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    totalRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalPrivateGroups: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalDirect: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLivechat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalDiscussions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLivechatVisitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLivechatAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLivechatManagers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    livechatEnabled: Schema.optionalKey(Schema.Boolean),
                    isDepartmentRemovalEnabled: Schema.optionalKey(Schema.Boolean),
                    omnichannelSources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    totalLivechatRoomsWithDepartment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    departments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalTriggers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    archivedDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalCustomFields: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLivechatPublicCustomFields: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    livechatAutomaticForwardingUnansweredChats: Schema.optionalKey(Schema.Boolean),
                    routingAlgorithm: Schema.optionalKey(Schema.String),
                    onHoldEnabled: Schema.optionalKey(Schema.String),
                    lastChattedAgentPreferred: Schema.optionalKey(Schema.String),
                    assignNewConversationsToContactManager: Schema.optionalKey(Schema.String),
                    visitorAbandonment: Schema.optionalKey(Schema.String),
                    emailInboxes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    BusinessHours: Schema.optionalKey(
                      Schema.Struct({
                        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        strategy: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    chatsOnHold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    uniqueContactsOfLastMonth: Schema.optionalKey(
                      Schema.Struct({
                        contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    omnichannelContactsBySource: Schema.optionalKey(
                      Schema.Struct({
                        contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    totalChannelMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    uniqueContactsOfYesterday: Schema.optionalKey(
                      Schema.Struct({
                        contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueContactsOfLastWeek: Schema.optionalKey(
                      Schema.Struct({
                        contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    totalPrivateGroupMessages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalDiscussionsMessages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalDirectMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLivechatMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    lastLogin: Schema.optionalKey(Schema.String),
                    lastMessageSentAt: Schema.optionalKey(Schema.String),
                    lastSeenSubscription: Schema.optionalKey(Schema.String),
                    os: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.optionalKey(Schema.String),
                        platform: Schema.optionalKey(Schema.String),
                        arch: Schema.optionalKey(Schema.String),
                        release: Schema.optionalKey(Schema.String),
                        uptime: Schema.optionalKey(Schema.Number),
                        loadavg: Schema.optionalKey(Schema.Array(Schema.Number)),
                        totalmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        freemem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        cpus: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              model: Schema.optionalKey(Schema.String),
                              speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              times: Schema.optionalKey(
                                Schema.Struct({
                                  user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  nice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  sys: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  idle: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  irq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                    process: Schema.optionalKey(
                      Schema.Struct({
                        nodeVersion: Schema.optionalKey(Schema.String),
                        pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        uptime: Schema.optionalKey(Schema.Number),
                      }),
                    ),
                    deploy: Schema.optionalKey(
                      Schema.Struct({
                        method: Schema.optionalKey(Schema.String),
                        platform: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    fips: Schema.optionalKey(Schema.Boolean),
                    readReceiptsEnabled: Schema.optionalKey(Schema.Boolean),
                    readReceiptsDetailed: Schema.optionalKey(Schema.Boolean),
                    enterpriseReady: Schema.optionalKey(Schema.Boolean),
                    fileStoreType: Schema.optionalKey(Schema.String),
                    uploadsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    uploadsTotalSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    migration: Schema.optionalKey(
                      Schema.Struct({
                        _id: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        locked: Schema.optionalKey(Schema.Boolean),
                        version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    instanceCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    msEnabled: Schema.optionalKey(Schema.Boolean),
                    oplogEnabled: Schema.optionalKey(Schema.Boolean),
                    mongoVersion: Schema.optionalKey(Schema.String),
                    mongoStorageEngine: Schema.optionalKey(Schema.String),
                    apps: Schema.optionalKey(
                      Schema.Struct({
                        engineVersion: Schema.optionalKey(Schema.String),
                        totalInstalled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalFailed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalPrivateApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalPrivateAppsEnabled: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    uniqueUsersOfYesterday: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueDevicesOfYesterday: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueUsersOfLastMonth: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueUsersOfLastWeek: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueOSOfYesterday: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueDevicesOfLastMonth: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueOSOfLastMonth: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueDevicesOfLastWeek: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    uniqueOSOfLastWeek: Schema.optionalKey(
                      Schema.Struct({
                        year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                    services: Schema.optionalKey(
                      Schema.Struct({
                        ldap: Schema.optionalKey(
                          Schema.Struct({
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            enabled: Schema.optionalKey(Schema.Boolean),
                            loginFallback: Schema.optionalKey(Schema.Boolean),
                            encryption: Schema.optionalKey(Schema.String),
                            mergeUsers: Schema.optionalKey(Schema.Boolean),
                            syncRoles: Schema.optionalKey(Schema.String),
                            syncRolesAutoRemove: Schema.optionalKey(Schema.String),
                            syncData: Schema.optionalKey(Schema.String),
                            syncChannels: Schema.optionalKey(Schema.String),
                            syncAvatar: Schema.optionalKey(Schema.Boolean),
                            groupFilter: Schema.optionalKey(Schema.Boolean),
                            backgroundSync: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(Schema.String),
                                interval: Schema.optionalKey(Schema.String),
                                newUsers: Schema.optionalKey(Schema.String),
                                existingUsers: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            ee: Schema.optionalKey(
                              Schema.Struct({
                                syncActiveState: Schema.optionalKey(Schema.String),
                                syncTeams: Schema.optionalKey(Schema.String),
                                syncRoles: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                        ),
                        saml: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.String),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            signatureValidationType: Schema.optionalKey(Schema.String),
                            generateUsername: Schema.optionalKey(Schema.String),
                            updateSubscriptionsOnLogin: Schema.optionalKey(Schema.String),
                            syncRoles: Schema.optionalKey(Schema.String),
                            userDataCustomFieldMap: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        cas: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.Boolean),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            allowUserCreation: Schema.optionalKey(Schema.Boolean),
                            alwaysSyncUserData: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        oauth: Schema.optionalKey(
                          Schema.Struct({
                            apple: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(Schema.Boolean),
                                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            github: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(Schema.Boolean),
                                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            gitlab: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(Schema.Boolean),
                                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            google: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(Schema.Boolean),
                                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            nextcloud: Schema.optionalKey(
                              Schema.Struct({
                                enabled: Schema.optionalKey(Schema.Boolean),
                                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              }),
                            ),
                            custom: Schema.optionalKey(Schema.Struct({})),
                          }),
                        ),
                      }),
                    ),
                    importer: Schema.optionalKey(
                      Schema.Struct({
                        totalCSVImportedUsers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalHipchatEnterpriseImportedUsers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalSlackImportedUsers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalSlackUsersImportedUsers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    videoConf: Schema.optionalKey(
                      Schema.Struct({
                        videoConference: Schema.optionalKey(
                          Schema.Struct({
                            started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        direct: Schema.optionalKey(
                          Schema.Struct({
                            calling: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        livechat: Schema.optionalKey(
                          Schema.Struct({
                            started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        settings: Schema.optionalKey(
                          Schema.Struct({
                            provider: Schema.optionalKey(Schema.String),
                            dms: Schema.optionalKey(Schema.String),
                            channels: Schema.optionalKey(Schema.String),
                            groups: Schema.optionalKey(Schema.String),
                            teams: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    contactVerification: Schema.optionalKey(
                      Schema.Struct({
                        totalContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalUnknownContacts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalMergedContacts: Schema.optionalKey(Schema.String),
                        totalConflicts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalResolvedConflicts: Schema.optionalKey(Schema.String),
                        totalBlockedContacts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalPartiallyBlockedContacts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalFullyBlockedContacts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalVerifiedContacts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        avgChannelsPerContact: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalContactsWithoutChannels: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalImportedContacts: Schema.optionalKey(Schema.String),
                        totalUpsellViews: Schema.optionalKey(Schema.String),
                        totalUpsellClicks: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    dashboardCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    messageAuditApply: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    messageAuditLoad: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    joinJitsiButton: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    slashCommandsJitsi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    settings: Schema.optionalKey(
                      Schema.Struct({
                        accounts: Schema.optionalKey(
                          Schema.Struct({ account2fa: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        cannedResponses: Schema.optionalKey(
                          Schema.Struct({
                            cannedResponsesEnabled: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        e2ee: Schema.optionalKey(
                          Schema.Struct({
                            e2e: Schema.optionalKey(Schema.Boolean),
                            e2eDefaultDirectRoom: Schema.optionalKey(Schema.Boolean),
                            e2eDefaultPrivateRoom: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        email: Schema.optionalKey(
                          Schema.Struct({
                            smtp: Schema.optionalKey(
                              Schema.Struct({
                                smtpHost: Schema.optionalKey(Schema.String),
                                smtpPort: Schema.optionalKey(Schema.String),
                                fromEmail: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                        ),
                        fileUpload: Schema.optionalKey(
                          Schema.Struct({ fileUploadEnable: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        general: Schema.optionalKey(
                          Schema.Struct({
                            apps: Schema.optionalKey(
                              Schema.Struct({
                                frameworkDevMode: Schema.optionalKey(Schema.String),
                                frameworkEnable: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            nps: Schema.optionalKey(
                              Schema.Struct({ surveyEnabled: Schema.optionalKey(Schema.Boolean) }),
                            ),
                            update: Schema.optionalKey(
                              Schema.Struct({ updateChecker: Schema.optionalKey(Schema.Boolean) }),
                            ),
                          }),
                        ),
                        liveStreamAndBroadcasting: Schema.optionalKey(
                          Schema.Struct({
                            liveStream: Schema.optionalKey(Schema.String),
                            broadcasting: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        message: Schema.optionalKey(
                          Schema.Struct({
                            allowEditing: Schema.optionalKey(Schema.Boolean),
                            allowDeleting: Schema.optionalKey(Schema.Boolean),
                            allowUnrecognizedSlashCommand: Schema.optionalKey(Schema.Boolean),
                            allowBadWordsFilter: Schema.optionalKey(Schema.Boolean),
                            readReceiptEnabled: Schema.optionalKey(Schema.Boolean),
                            readReceiptStoreUsers: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                        push: Schema.optionalKey(
                          Schema.Struct({ pushEnable: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        search: Schema.optionalKey(
                          Schema.Struct({
                            defaultProvider: Schema.optionalKey(
                              Schema.Struct({
                                globalSearchEnabled: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          }),
                        ),
                        threads: Schema.optionalKey(
                          Schema.Struct({ threadsEnabled: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        webRTC: Schema.optionalKey(
                          Schema.Struct({
                            webRTCEnableChannel: Schema.optionalKey(Schema.String),
                            webRTCEnablePrivate: Schema.optionalKey(Schema.String),
                            webRTCEnableDirect: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    totalBroadcastRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalTriggeredEmails: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    pushQueue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    integrations: Schema.optionalKey(
                      Schema.Struct({
                        totalIntegrations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalIncoming: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalIncomingActive: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalOutgoing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalOutgoingActive: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalWithScriptEnabled: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    enterprise: Schema.optionalKey(
                      Schema.Struct({
                        modules: Schema.optionalKey(Schema.Array(Schema.String)),
                        tags: Schema.optionalKey(Schema.Array(Schema.String)),
                        seatRequests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        livechatTags: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        cannedResponses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        slas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        omnichannelRoomsWithPriorities: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        omnichannelRoomsWithSlas: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        businessUnits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        omnichannelPdfTranscriptSucceeded: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        livechatMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    teams: Schema.optionalKey(
                      Schema.Struct({
                        totalTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        totalRoomsInsideTeams: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        totalDefaultRoomsInsideTeams: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                      }),
                    ),
                    totalRoomsWithStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalRoomsWithPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalUserTOTP: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalUserEmail2fa: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLinkInvitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalLinkInvitationUses: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalEmailInvitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalE2ERooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    logoChange: Schema.optionalKey(Schema.Boolean),
                    showHomeButton: Schema.optionalKey(Schema.Boolean),
                    totalEncryptedMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalManuallyAddedUsers: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalSubscriptionRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalUserRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalCustomRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalWebRTCCalls: Schema.optionalKey(Schema.String),
                    uncaughtExceptionsCount: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    push: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    pushSecured: Schema.optionalKey(Schema.Boolean),
                    homeTitleChanged: Schema.optionalKey(Schema.Boolean),
                    homeBodyChanged: Schema.optionalKey(Schema.Boolean),
                    customCSSChanged: Schema.optionalKey(Schema.Boolean),
                    onLogoutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                    loggedOutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                    loggedInCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                    dailyPeakConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    maxMonthlyPeakConnections: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    matrixFederation: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(Schema.Boolean),
                        maximumSizeOfPublicRoomsUsers: Schema.optionalKey(Schema.Boolean),
                        biggestRoom: Schema.optionalKey(Schema.String),
                        smallestRoom: Schema.optionalKey(Schema.String),
                        amountOfExternalUsers: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        amountOfFederatedRooms: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        externalConnectedServers: Schema.optionalKey(
                          Schema.Struct({
                            quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            servers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                          }),
                        ),
                      }),
                    ),
                    createdAt: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    statsToken: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.Array(
            Schema.Struct({
              eventName: Schema.Literals(['slashCommandsStats', 'updateCounter']).annotate({
                description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
                jsonSchemaExamples: ['slashCommandsStats'],
              }),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The time the event happened, as a Unix timestamp in milliseconds.',
                  jsonSchemaExamples: [1759920000000],
                }),
              ),
              command: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  jsonSchemaExamples: ['jitsi'],
                }),
              ),
              settingsId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  jsonSchemaExamples: ['Engagement_Dashboard_Load_Count'],
                }),
              ),
            }),
          ).annotate({
            description: 'The list of telemetry events to send. Each event is an object.',
            jsonSchemaExamples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]],
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    days: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          day: Schema.optionalKey(Schema.String),
                          users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    period: Schema.optionalKey(
                      Schema.Struct({
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    yesterday: Schema.optionalKey(
                      Schema.Struct({
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    month: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          usersList: Schema.optionalKey(Schema.Array(Schema.String)),
                          users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    week: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          hour: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    hours: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          hour: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    month: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    days: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          day: Schema.optionalKey(Schema.String),
                          messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    period: Schema.optionalKey(
                      Schema.Struct({
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    yesterday: Schema.optionalKey(
                      Schema.Struct({
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    origins: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          t: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channels: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          t: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                          usernames: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                        }),
                      ),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    channels: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          room: Schema.optionalKey(
                            Schema.Struct({
                              _id: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              ts: Schema.optionalKey(Schema.String),
                              t: Schema.optionalKey(Schema.String),
                              _updatedAt: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          lastWeekMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          diffFromLastWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
