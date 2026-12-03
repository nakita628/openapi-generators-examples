import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1StatisticsListQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.Unknown()),
  }),
  getApiV1StatisticsListHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1StatisticsListResponse200: t.Object({
    statistics: t.Optional(
      t.Array(
        t.Object({
          _id: t.Optional(t.String()),
          wizard: t.Optional(
            t.Object({
              organizationType: t.Optional(t.String()),
              industry: t.Optional(t.String()),
              size: t.Optional(t.String()),
              country: t.Optional(t.String()),
              language: t.Optional(t.String()),
              serverType: t.Optional(t.String()),
              registerServer: t.Optional(t.Boolean()),
            }),
          ),
          uniqueId: t.Optional(t.String()),
          installedAt: t.Optional(t.String()),
          deploymentFingerprintHash: t.Optional(t.String()),
          deploymentFingerprintVerified: t.Optional(t.Boolean()),
          version: t.Optional(t.String()),
          tag: t.Optional(t.String()),
          branch: t.Optional(t.String()),
          totalUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          activeUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          activeGuests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          nonActiveUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          appUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          onlineUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          awayUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          busyUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalConnectedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          offlineUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          userLanguages: t.Optional(
            t.Object({ none: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
          ),
          totalRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalChannels: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalPrivateGroups: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalDirect: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLivechat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalDiscussions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalThreads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLivechatVisitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLivechatAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLivechatManagers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          livechatEnabled: t.Optional(t.Boolean()),
          isDepartmentRemovalEnabled: t.Optional(t.Boolean()),
          omnichannelSources: t.Optional(t.Array(t.Object({}))),
          totalLivechatRoomsWithDepartment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          departments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalTriggers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          archivedDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalCustomFields: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLivechatPublicCustomFields: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          livechatAutomaticForwardingUnansweredChats: t.Optional(t.Boolean()),
          routingAlgorithm: t.Optional(t.String()),
          onHoldEnabled: t.Optional(t.String()),
          lastChattedAgentPreferred: t.Optional(t.String()),
          assignNewConversationsToContactManager: t.Optional(t.String()),
          visitorAbandonment: t.Optional(t.String()),
          emailInboxes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          BusinessHours: t.Optional(
            t.Object({
              total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              strategy: t.Optional(t.String()),
            }),
          ),
          chatsOnHold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          uniqueContactsOfLastMonth: t.Optional(
            t.Object({
              contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              sources: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          omnichannelContactsBySource: t.Optional(
            t.Object({
              contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              sources: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          totalChannelMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          uniqueContactsOfYesterday: t.Optional(
            t.Object({
              contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              sources: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueContactsOfLastWeek: t.Optional(
            t.Object({
              contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              sources: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          totalPrivateGroupMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalDiscussionsMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalDirectMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLivechatMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          lastLogin: t.Optional(t.String()),
          lastMessageSentAt: t.Optional(t.String()),
          lastSeenSubscription: t.Optional(t.String()),
          os: t.Optional(
            t.Object({
              type: t.Optional(t.String()),
              platform: t.Optional(t.String()),
              arch: t.Optional(t.String()),
              release: t.Optional(t.String()),
              uptime: t.Optional(t.Number()),
              loadavg: t.Optional(t.Array(t.Number())),
              totalmem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              freemem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              cpus: t.Optional(
                t.Array(
                  t.Object({
                    model: t.Optional(t.String()),
                    speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    times: t.Optional(
                      t.Object({
                        user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        nice: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        sys: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        idle: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        irq: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          process: t.Optional(
            t.Object({
              nodeVersion: t.Optional(t.String()),
              pid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              uptime: t.Optional(t.Number()),
            }),
          ),
          deploy: t.Optional(
            t.Object({ method: t.Optional(t.String()), platform: t.Optional(t.String()) }),
          ),
          fips: t.Optional(t.Boolean()),
          readReceiptsEnabled: t.Optional(t.Boolean()),
          readReceiptsDetailed: t.Optional(t.Boolean()),
          enterpriseReady: t.Optional(t.Boolean()),
          fileStoreType: t.Optional(t.String()),
          uploadsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          uploadsTotalSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          migration: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
              locked: t.Optional(t.Boolean()),
              version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          instanceCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          msEnabled: t.Optional(t.Boolean()),
          oplogEnabled: t.Optional(t.Boolean()),
          mongoVersion: t.Optional(t.String()),
          mongoStorageEngine: t.Optional(t.String()),
          apps: t.Optional(
            t.Object({
              engineVersion: t.Optional(t.String()),
              totalInstalled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalActive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalFailed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalPrivateApps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalPrivateAppsEnabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          uniqueUsersOfYesterday: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueDevicesOfYesterday: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueUsersOfLastMonth: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueUsersOfLastWeek: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueOSOfYesterday: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueDevicesOfLastMonth: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueOSOfLastMonth: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueDevicesOfLastWeek: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          uniqueOSOfLastWeek: t.Optional(
            t.Object({
              year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              data: t.Optional(t.Array(t.Object({}))),
            }),
          ),
          services: t.Optional(
            t.Object({
              ldap: t.Optional(
                t.Object({
                  users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  enabled: t.Optional(t.Boolean()),
                  loginFallback: t.Optional(t.Boolean()),
                  encryption: t.Optional(t.String()),
                  mergeUsers: t.Optional(t.Boolean()),
                  syncRoles: t.Optional(t.String()),
                  syncRolesAutoRemove: t.Optional(t.String()),
                  syncData: t.Optional(t.String()),
                  syncChannels: t.Optional(t.String()),
                  syncAvatar: t.Optional(t.Boolean()),
                  groupFilter: t.Optional(t.Boolean()),
                  backgroundSync: t.Optional(
                    t.Object({
                      enabled: t.Optional(t.String()),
                      interval: t.Optional(t.String()),
                      newUsers: t.Optional(t.String()),
                      existingUsers: t.Optional(t.String()),
                    }),
                  ),
                  ee: t.Optional(
                    t.Object({
                      syncActiveState: t.Optional(t.String()),
                      syncTeams: t.Optional(t.String()),
                      syncRoles: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
              saml: t.Optional(
                t.Object({
                  enabled: t.Optional(t.String()),
                  users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  signatureValidationType: t.Optional(t.String()),
                  generateUsername: t.Optional(t.String()),
                  updateSubscriptionsOnLogin: t.Optional(t.String()),
                  syncRoles: t.Optional(t.String()),
                  userDataCustomFieldMap: t.Optional(t.Boolean()),
                }),
              ),
              cas: t.Optional(
                t.Object({
                  enabled: t.Optional(t.Boolean()),
                  users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  allowUserCreation: t.Optional(t.Boolean()),
                  alwaysSyncUserData: t.Optional(t.Boolean()),
                }),
              ),
              oauth: t.Optional(
                t.Object({
                  apple: t.Optional(
                    t.Object({
                      enabled: t.Optional(t.Boolean()),
                      users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    }),
                  ),
                  github: t.Optional(
                    t.Object({
                      enabled: t.Optional(t.Boolean()),
                      users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    }),
                  ),
                  gitlab: t.Optional(
                    t.Object({
                      enabled: t.Optional(t.Boolean()),
                      users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    }),
                  ),
                  google: t.Optional(
                    t.Object({
                      enabled: t.Optional(t.Boolean()),
                      users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    }),
                  ),
                  nextcloud: t.Optional(
                    t.Object({
                      enabled: t.Optional(t.Boolean()),
                      users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    }),
                  ),
                  custom: t.Optional(t.Object({})),
                }),
              ),
            }),
          ),
          importer: t.Optional(
            t.Object({
              totalCSVImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalHipchatEnterpriseImportedUsers: t.Optional(
                t.Integer({ maximum: 9007199254740991 }),
              ),
              totalSlackImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalSlackUsersImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          videoConf: t.Optional(
            t.Object({
              videoConference: t.Optional(
                t.Object({
                  started: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  ended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
              direct: t.Optional(
                t.Object({
                  calling: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  started: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  ended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
              livechat: t.Optional(
                t.Object({
                  started: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  ended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
              settings: t.Optional(
                t.Object({
                  provider: t.Optional(t.String()),
                  dms: t.Optional(t.String()),
                  channels: t.Optional(t.String()),
                  groups: t.Optional(t.String()),
                  teams: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          contactVerification: t.Optional(
            t.Object({
              totalContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalUnknownContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalMergedContacts: t.Optional(t.String()),
              totalConflicts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalResolvedConflicts: t.Optional(t.String()),
              totalBlockedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalPartiallyBlockedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalFullyBlockedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalVerifiedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              avgChannelsPerContact: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalContactsWithoutChannels: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalImportedContacts: t.Optional(t.String()),
              totalUpsellViews: t.Optional(t.String()),
              totalUpsellClicks: t.Optional(t.String()),
            }),
          ),
          dashboardCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          messageAuditApply: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          messageAuditLoad: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          joinJitsiButton: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          slashCommandsJitsi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          settings: t.Optional(
            t.Object({
              accounts: t.Optional(t.Object({ account2fa: t.Optional(t.Boolean()) })),
              cannedResponses: t.Optional(
                t.Object({ cannedResponsesEnabled: t.Optional(t.Boolean()) }),
              ),
              e2ee: t.Optional(
                t.Object({
                  e2e: t.Optional(t.Boolean()),
                  e2eDefaultDirectRoom: t.Optional(t.Boolean()),
                  e2eDefaultPrivateRoom: t.Optional(t.Boolean()),
                }),
              ),
              email: t.Optional(
                t.Object({
                  smtp: t.Optional(
                    t.Object({
                      smtpHost: t.Optional(t.String()),
                      smtpPort: t.Optional(t.String()),
                      fromEmail: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
              fileUpload: t.Optional(t.Object({ fileUploadEnable: t.Optional(t.Boolean()) })),
              general: t.Optional(
                t.Object({
                  apps: t.Optional(
                    t.Object({
                      frameworkDevMode: t.Optional(t.String()),
                      frameworkEnable: t.Optional(t.String()),
                    }),
                  ),
                  nps: t.Optional(t.Object({ surveyEnabled: t.Optional(t.Boolean()) })),
                  update: t.Optional(t.Object({ updateChecker: t.Optional(t.Boolean()) })),
                }),
              ),
              liveStreamAndBroadcasting: t.Optional(
                t.Object({
                  liveStream: t.Optional(t.String()),
                  broadcasting: t.Optional(t.String()),
                }),
              ),
              message: t.Optional(
                t.Object({
                  allowEditing: t.Optional(t.Boolean()),
                  allowDeleting: t.Optional(t.Boolean()),
                  allowUnrecognizedSlashCommand: t.Optional(t.Boolean()),
                  allowBadWordsFilter: t.Optional(t.Boolean()),
                  readReceiptEnabled: t.Optional(t.Boolean()),
                  readReceiptStoreUsers: t.Optional(t.Boolean()),
                }),
              ),
              push: t.Optional(t.Object({ pushEnable: t.Optional(t.Boolean()) })),
              search: t.Optional(
                t.Object({
                  defaultProvider: t.Optional(
                    t.Object({ globalSearchEnabled: t.Optional(t.String()) }),
                  ),
                }),
              ),
              threads: t.Optional(t.Object({ threadsEnabled: t.Optional(t.Boolean()) })),
              webRTC: t.Optional(
                t.Object({
                  webRTCEnableChannel: t.Optional(t.String()),
                  webRTCEnablePrivate: t.Optional(t.String()),
                  webRTCEnableDirect: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          totalBroadcastRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalTriggeredEmails: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          pushQueue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          integrations: t.Optional(
            t.Object({
              totalIntegrations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalIncoming: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalIncomingActive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalOutgoing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalOutgoingActive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalWithScriptEnabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          enterprise: t.Optional(
            t.Object({
              modules: t.Optional(t.Array(t.String())),
              tags: t.Optional(t.Array(t.String())),
              seatRequests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              livechatTags: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              cannedResponses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              slas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              omnichannelRoomsWithPriorities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              omnichannelRoomsWithSlas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              businessUnits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              omnichannelPdfTranscriptSucceeded: t.Optional(
                t.Integer({ maximum: 9007199254740991 }),
              ),
              livechatMonitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          teams: t.Optional(
            t.Object({
              totalTeams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalRoomsInsideTeams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              totalDefaultRoomsInsideTeams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
          totalRoomsWithStarred: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalRoomsWithPinned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalUserTOTP: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalUserEmail2fa: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalPinned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalStarred: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLinkInvitation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalLinkInvitationUses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalEmailInvitation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalE2ERooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          logoChange: t.Optional(t.Boolean()),
          showHomeButton: t.Optional(t.Boolean()),
          totalEncryptedMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalManuallyAddedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalSubscriptionRoles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalUserRoles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalCustomRoles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalWebRTCCalls: t.Optional(t.String()),
          uncaughtExceptionsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          push: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          pushSecured: t.Optional(t.Boolean()),
          homeTitleChanged: t.Optional(t.Boolean()),
          homeBodyChanged: t.Optional(t.Boolean()),
          customCSSChanged: t.Optional(t.Boolean()),
          onLogoutCustomScriptChanged: t.Optional(t.Boolean()),
          loggedOutCustomScriptChanged: t.Optional(t.Boolean()),
          loggedInCustomScriptChanged: t.Optional(t.Boolean()),
          dailyPeakConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          maxMonthlyPeakConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          matrixFederation: t.Optional(
            t.Object({
              enabled: t.Optional(t.Boolean()),
              maximumSizeOfPublicRoomsUsers: t.Optional(t.Boolean()),
              biggestRoom: t.Optional(t.String()),
              smallestRoom: t.Optional(t.String()),
              amountOfExternalUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              amountOfFederatedRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              externalConnectedServers: t.Optional(
                t.Object({
                  quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  servers: t.Optional(t.Array(t.Object({}))),
                }),
              ),
            }),
          ),
          createdAt: t.Optional(t.String()),
          _updatedAt: t.Optional(t.String()),
          statsToken: t.Optional(t.String()),
        }),
      ),
    ),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1StatisticsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1StatisticsListResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1StatisticsQuery: t.Object({ refresh: t.Optional(t.Boolean({ example: true })) }),
  getApiV1StatisticsHeaders: t.Object({ 'x-auth-token': t.String(), 'x-user-id': t.String() }),
  getApiV1StatisticsResponse200: t.Object({
    _id: t.Optional(t.String()),
    wizard: t.Optional(
      t.Object({
        organizationType: t.Optional(t.String()),
        industry: t.Optional(t.String()),
        size: t.Optional(t.String()),
        country: t.Optional(t.String()),
        language: t.Optional(t.String()),
        serverType: t.Optional(t.String()),
        registerServer: t.Optional(t.Boolean()),
      }),
    ),
    uniqueId: t.Optional(t.String()),
    installedAt: t.Optional(t.String()),
    deploymentFingerprintHash: t.Optional(t.String()),
    deploymentFingerprintVerified: t.Optional(t.Boolean()),
    version: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    branch: t.Optional(t.String()),
    totalUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    activeUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    activeGuests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nonActiveUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    appUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    onlineUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    awayUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    busyUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalConnectedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offlineUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    userLanguages: t.Optional(
      t.Object({ none: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
    ),
    totalRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalChannels: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalPrivateGroups: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalDirect: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLivechat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalDiscussions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalThreads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLivechatVisitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLivechatAgents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLivechatManagers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    livechatEnabled: t.Optional(t.Boolean()),
    isDepartmentRemovalEnabled: t.Optional(t.Boolean()),
    omnichannelSources: t.Optional(t.Array(t.Object({}))),
    totalLivechatRoomsWithDepartment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    departments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalTriggers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    archivedDepartments: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalCustomFields: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLivechatPublicCustomFields: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    livechatAutomaticForwardingUnansweredChats: t.Optional(t.Boolean()),
    routingAlgorithm: t.Optional(t.String()),
    onHoldEnabled: t.Optional(t.String()),
    lastChattedAgentPreferred: t.Optional(t.String()),
    assignNewConversationsToContactManager: t.Optional(t.String()),
    visitorAbandonment: t.Optional(t.String()),
    emailInboxes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    BusinessHours: t.Optional(
      t.Object({
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        strategy: t.Optional(t.String()),
      }),
    ),
    chatsOnHold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uniqueContactsOfLastMonth: t.Optional(
      t.Object({
        contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sources: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    omnichannelContactsBySource: t.Optional(
      t.Object({
        contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sources: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    totalChannelMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uniqueContactsOfYesterday: t.Optional(
      t.Object({
        contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sources: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueContactsOfLastWeek: t.Optional(
      t.Object({
        contactsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        conversationsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        sources: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    totalPrivateGroupMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalDiscussionsMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalDirectMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLivechatMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lastLogin: t.Optional(t.String()),
    lastMessageSentAt: t.Optional(t.String()),
    lastSeenSubscription: t.Optional(t.String()),
    os: t.Optional(
      t.Object({
        type: t.Optional(t.String()),
        platform: t.Optional(t.String()),
        arch: t.Optional(t.String()),
        release: t.Optional(t.String()),
        uptime: t.Optional(t.Number()),
        loadavg: t.Optional(t.Array(t.Number())),
        totalmem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        freemem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        cpus: t.Optional(
          t.Array(
            t.Object({
              model: t.Optional(t.String()),
              speed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              times: t.Optional(
                t.Object({
                  user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  nice: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  sys: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  idle: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  irq: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    process: t.Optional(
      t.Object({
        nodeVersion: t.Optional(t.String()),
        pid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        uptime: t.Optional(t.Number()),
      }),
    ),
    deploy: t.Optional(
      t.Object({ method: t.Optional(t.String()), platform: t.Optional(t.String()) }),
    ),
    fips: t.Optional(t.Boolean()),
    readReceiptsEnabled: t.Optional(t.Boolean()),
    readReceiptsDetailed: t.Optional(t.Boolean()),
    enterpriseReady: t.Optional(t.Boolean()),
    fileStoreType: t.Optional(t.String()),
    uploadsTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uploadsTotalSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    migration: t.Optional(
      t.Object({
        _id: t.Optional(t.String()),
        _updatedAt: t.Optional(t.String()),
        locked: t.Optional(t.Boolean()),
        version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    instanceCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    msEnabled: t.Optional(t.Boolean()),
    oplogEnabled: t.Optional(t.Boolean()),
    mongoVersion: t.Optional(t.String()),
    mongoStorageEngine: t.Optional(t.String()),
    apps: t.Optional(
      t.Object({
        engineVersion: t.Optional(t.String()),
        totalInstalled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalActive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalFailed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalPrivateApps: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalPrivateAppsEnabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    uniqueUsersOfYesterday: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueDevicesOfYesterday: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueUsersOfLastMonth: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueUsersOfLastWeek: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueOSOfYesterday: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueDevicesOfLastMonth: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueOSOfLastMonth: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueDevicesOfLastWeek: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    uniqueOSOfLastWeek: t.Optional(
      t.Object({
        year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        data: t.Optional(t.Array(t.Object({}))),
      }),
    ),
    services: t.Optional(
      t.Object({
        ldap: t.Optional(
          t.Object({
            users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            enabled: t.Optional(t.Boolean()),
            loginFallback: t.Optional(t.Boolean()),
            encryption: t.Optional(t.String()),
            mergeUsers: t.Optional(t.Boolean()),
            syncRoles: t.Optional(t.String()),
            syncRolesAutoRemove: t.Optional(t.String()),
            syncData: t.Optional(t.String()),
            syncChannels: t.Optional(t.String()),
            syncAvatar: t.Optional(t.Boolean()),
            groupFilter: t.Optional(t.Boolean()),
            backgroundSync: t.Optional(
              t.Object({
                enabled: t.Optional(t.String()),
                interval: t.Optional(t.String()),
                newUsers: t.Optional(t.String()),
                existingUsers: t.Optional(t.String()),
              }),
            ),
            ee: t.Optional(
              t.Object({
                syncActiveState: t.Optional(t.String()),
                syncTeams: t.Optional(t.String()),
                syncRoles: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        saml: t.Optional(
          t.Object({
            enabled: t.Optional(t.String()),
            users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            signatureValidationType: t.Optional(t.String()),
            generateUsername: t.Optional(t.String()),
            updateSubscriptionsOnLogin: t.Optional(t.String()),
            syncRoles: t.Optional(t.String()),
            userDataCustomFieldMap: t.Optional(t.Boolean()),
          }),
        ),
        cas: t.Optional(
          t.Object({
            enabled: t.Optional(t.Boolean()),
            users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            allowUserCreation: t.Optional(t.Boolean()),
            alwaysSyncUserData: t.Optional(t.Boolean()),
          }),
        ),
        oauth: t.Optional(
          t.Object({
            apple: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            github: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            gitlab: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            google: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            nextcloud: t.Optional(
              t.Object({
                enabled: t.Optional(t.Boolean()),
                users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              }),
            ),
            custom: t.Optional(t.Object({})),
          }),
        ),
      }),
    ),
    importer: t.Optional(
      t.Object({
        totalCSVImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalHipchatEnterpriseImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalSlackImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalSlackUsersImportedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    videoConf: t.Optional(
      t.Object({
        videoConference: t.Optional(
          t.Object({
            started: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            ended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        direct: t.Optional(
          t.Object({
            calling: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            started: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            ended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        livechat: t.Optional(
          t.Object({
            started: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            ended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        settings: t.Optional(
          t.Object({
            provider: t.Optional(t.String()),
            dms: t.Optional(t.String()),
            channels: t.Optional(t.String()),
            groups: t.Optional(t.String()),
            teams: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    contactVerification: t.Optional(
      t.Object({
        totalContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalUnknownContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalMergedContacts: t.Optional(t.String()),
        totalConflicts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalResolvedConflicts: t.Optional(t.String()),
        totalBlockedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalPartiallyBlockedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalFullyBlockedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalVerifiedContacts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        avgChannelsPerContact: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalContactsWithoutChannels: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalImportedContacts: t.Optional(t.String()),
        totalUpsellViews: t.Optional(t.String()),
        totalUpsellClicks: t.Optional(t.String()),
      }),
    ),
    dashboardCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    messageAuditApply: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    messageAuditLoad: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    joinJitsiButton: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    slashCommandsJitsi: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    settings: t.Optional(
      t.Object({
        accounts: t.Optional(t.Object({ account2fa: t.Optional(t.Boolean()) })),
        cannedResponses: t.Optional(t.Object({ cannedResponsesEnabled: t.Optional(t.Boolean()) })),
        e2ee: t.Optional(
          t.Object({
            e2e: t.Optional(t.Boolean()),
            e2eDefaultDirectRoom: t.Optional(t.Boolean()),
            e2eDefaultPrivateRoom: t.Optional(t.Boolean()),
          }),
        ),
        email: t.Optional(
          t.Object({
            smtp: t.Optional(
              t.Object({
                smtpHost: t.Optional(t.String()),
                smtpPort: t.Optional(t.String()),
                fromEmail: t.Optional(t.String()),
              }),
            ),
          }),
        ),
        fileUpload: t.Optional(t.Object({ fileUploadEnable: t.Optional(t.Boolean()) })),
        general: t.Optional(
          t.Object({
            apps: t.Optional(
              t.Object({
                frameworkDevMode: t.Optional(t.String()),
                frameworkEnable: t.Optional(t.String()),
              }),
            ),
            nps: t.Optional(t.Object({ surveyEnabled: t.Optional(t.Boolean()) })),
            update: t.Optional(t.Object({ updateChecker: t.Optional(t.Boolean()) })),
          }),
        ),
        liveStreamAndBroadcasting: t.Optional(
          t.Object({ liveStream: t.Optional(t.String()), broadcasting: t.Optional(t.String()) }),
        ),
        message: t.Optional(
          t.Object({
            allowEditing: t.Optional(t.Boolean()),
            allowDeleting: t.Optional(t.Boolean()),
            allowUnrecognizedSlashCommand: t.Optional(t.Boolean()),
            allowBadWordsFilter: t.Optional(t.Boolean()),
            readReceiptEnabled: t.Optional(t.Boolean()),
            readReceiptStoreUsers: t.Optional(t.Boolean()),
          }),
        ),
        push: t.Optional(t.Object({ pushEnable: t.Optional(t.Boolean()) })),
        search: t.Optional(
          t.Object({
            defaultProvider: t.Optional(t.Object({ globalSearchEnabled: t.Optional(t.String()) })),
          }),
        ),
        threads: t.Optional(t.Object({ threadsEnabled: t.Optional(t.Boolean()) })),
        webRTC: t.Optional(
          t.Object({
            webRTCEnableChannel: t.Optional(t.String()),
            webRTCEnablePrivate: t.Optional(t.String()),
            webRTCEnableDirect: t.Optional(t.String()),
          }),
        ),
      }),
    ),
    totalBroadcastRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalTriggeredEmails: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pushQueue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    integrations: t.Optional(
      t.Object({
        totalIntegrations: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalIncoming: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalIncomingActive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalOutgoing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalOutgoingActive: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalWithScriptEnabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    enterprise: t.Optional(
      t.Object({
        modules: t.Optional(t.Array(t.String())),
        tags: t.Optional(t.Array(t.String())),
        seatRequests: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        livechatTags: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        cannedResponses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        slas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        omnichannelRoomsWithPriorities: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        omnichannelRoomsWithSlas: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        businessUnits: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        omnichannelPdfTranscriptSucceeded: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        livechatMonitors: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    teams: t.Optional(
      t.Object({
        totalTeams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalRoomsInsideTeams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        totalDefaultRoomsInsideTeams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    totalRoomsWithStarred: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalRoomsWithPinned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalUserTOTP: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalUserEmail2fa: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalPinned: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalStarred: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLinkInvitation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalLinkInvitationUses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalEmailInvitation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalE2ERooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    logoChange: t.Optional(t.Boolean()),
    showHomeButton: t.Optional(t.Boolean()),
    totalEncryptedMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalManuallyAddedUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalSubscriptionRoles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalUserRoles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalCustomRoles: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    totalWebRTCCalls: t.Optional(t.String()),
    uncaughtExceptionsCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    push: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pushSecured: t.Optional(t.Boolean()),
    homeTitleChanged: t.Optional(t.Boolean()),
    homeBodyChanged: t.Optional(t.Boolean()),
    customCSSChanged: t.Optional(t.Boolean()),
    onLogoutCustomScriptChanged: t.Optional(t.Boolean()),
    loggedOutCustomScriptChanged: t.Optional(t.Boolean()),
    loggedInCustomScriptChanged: t.Optional(t.Boolean()),
    dailyPeakConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    maxMonthlyPeakConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    matrixFederation: t.Optional(
      t.Object({
        enabled: t.Optional(t.Boolean()),
        maximumSizeOfPublicRoomsUsers: t.Optional(t.Boolean()),
        biggestRoom: t.Optional(t.String()),
        smallestRoom: t.Optional(t.String()),
        amountOfExternalUsers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        amountOfFederatedRooms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        externalConnectedServers: t.Optional(
          t.Object({
            quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            servers: t.Optional(t.Array(t.Object({}))),
          }),
        ),
      }),
    ),
    createdAt: t.Optional(t.String()),
    _updatedAt: t.Optional(t.String()),
    statsToken: t.Optional(t.String()),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1StatisticsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1StatisticsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1StatisticsTelemetryHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  postApiV1StatisticsTelemetryBody: t.Object({
    params: t.Array(
      t.Object({
        eventName: t.UnionEnum(['slashCommandsStats', 'updateCounter'], {
          example: 'slashCommandsStats',
          description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
          default: undefined,
        }),
        timestamp: t.Optional(
          t.Number({
            example: 1759920000000,
            description: 'The time the event happened, as a Unix timestamp in milliseconds.',
          }),
        ),
        command: t.Optional(
          t.String({
            example: 'jitsi',
            description:
              "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
          }),
        ),
        settingsId: t.Optional(
          t.String({
            example: 'Engagement_Dashboard_Load_Count',
            description:
              'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
          }),
        ),
      }),
      {
        example: [{ eventName: 'slashCommandsStats', command: 'jitsi' }],
        description: 'The list of telemetry events to send. Each event is an object.',
      },
    ),
  }),
  postApiV1StatisticsTelemetryResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  postApiV1StatisticsTelemetryResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  postApiV1StatisticsTelemetryResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersNewUsersQuery: t.Object({ start: t.String(), end: t.String() }),
  getApiV1EngagementDashboardUsersNewUsersHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardUsersNewUsersResponse200: t.Object({
    days: t.Optional(
      t.Array(
        t.Object({
          day: t.Optional(t.String()),
          users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    period: t.Optional(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        variation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    yesterday: t.Optional(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        variation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardUsersNewUsersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersNewUsersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersNewUsersResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersActiveUsersQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1EngagementDashboardUsersActiveUsersHeaders: t.Object({
    'x-user-id': t.String(),
    'x-auth-token': t.String(),
  }),
  getApiV1EngagementDashboardUsersActiveUsersResponse200: t.Object({
    month: t.Optional(
      t.Array(
        t.Object({
          usersList: t.Optional(t.Array(t.String())),
          users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardUsersActiveUsersResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersActiveUsersResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse200: t.Object({
    week: t.Optional(
      t.Array(
        t.Object({
          users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          hour: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeekResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersChatBusierHourlyDataQuery: t.Object({ start: t.String() }),
  getApiV1EngagementDashboardUsersChatBusierHourlyDataHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse200: t.Object({
    hours: t.Optional(
      t.Array(
        t.Object({
          users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          hour: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersChatBusierHourlyDataResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataQuery: t.Object({ start: t.String() }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse200: t.Object({
    month: t.Optional(
      t.Array(
        t.Object({
          users: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          day: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyDataResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesMessagesSentQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1EngagementDashboardMessagesMessagesSentHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardMessagesMessagesSentResponse200: t.Object({
    days: t.Optional(
      t.Array(
        t.Object({
          day: t.Optional(t.String()),
          messages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    period: t.Optional(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        variation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    yesterday: t.Optional(
      t.Object({
        count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        variation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardMessagesMessagesSentResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesMessagesSentResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesMessagesSentResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesOriginQuery: t.Object({ start: t.String(), end: t.String() }),
  getApiV1EngagementDashboardMessagesOriginHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardMessagesOriginResponse200: t.Object({
    origins: t.Optional(
      t.Array(
        t.Object({
          messages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          t: t.Optional(t.String()),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardMessagesOriginResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesOriginResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesOriginResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsQuery: t.Object({
    start: t.String(),
    end: t.String(),
  }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({
          messages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          t: t.Optional(t.String()),
          name: t.Optional(t.String()),
          usernames: t.Optional(t.Array(t.Object({}))),
        }),
      ),
    ),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannelsResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardChannelsListQuery: t.Object({
    start: t.String(),
    end: t.String(),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getApiV1EngagementDashboardChannelsListHeaders: t.Object({
    'x-auth-token': t.String(),
    'x-user-id': t.String(),
  }),
  getApiV1EngagementDashboardChannelsListResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({
          room: t.Optional(
            t.Object({
              _id: t.Optional(t.String()),
              name: t.Optional(t.String()),
              ts: t.Optional(t.String()),
              t: t.Optional(t.String()),
              _updatedAt: t.Optional(t.String()),
            }),
          ),
          messages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          lastWeekMessages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          diffFromLastWeek: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
  }),
  getApiV1EngagementDashboardChannelsListResponse400: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardChannelsListResponse401: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
  }),
  getApiV1EngagementDashboardChannelsListResponse403: t.Object({
    success: t.Optional(t.Boolean()),
    error: t.Optional(t.String()),
    errorType: t.Optional(t.String()),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
