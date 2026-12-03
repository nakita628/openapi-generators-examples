import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAdminAppsApproveKey() {
  return ['admin.apps.approve'] as const
}

export function getAdminAppsApprovedListKey() {
  return ['admin.apps.approved.list'] as const
}

export function getAdminAppsRequestsListKey() {
  return ['admin.apps.requests.list'] as const
}

export function getAdminAppsRestrictKey() {
  return ['admin.apps.restrict'] as const
}

export function getAdminAppsRestrictedListKey() {
  return ['admin.apps.restricted.list'] as const
}

export function getAdminConversationsArchiveKey() {
  return ['admin.conversations.archive'] as const
}

export function getAdminConversationsConvertToPrivateKey() {
  return ['admin.conversations.convertToPrivate'] as const
}

export function getAdminConversationsCreateKey() {
  return ['admin.conversations.create'] as const
}

export function getAdminConversationsDeleteKey() {
  return ['admin.conversations.delete'] as const
}

export function getAdminConversationsDisconnectSharedKey() {
  return ['admin.conversations.disconnectShared'] as const
}

export function getAdminConversationsEkmListOriginalConnectedChannelInfoKey() {
  return ['admin.conversations.ekm.listOriginalConnectedChannelInfo'] as const
}

export function getAdminConversationsGetConversationPrefsKey() {
  return ['admin.conversations.getConversationPrefs'] as const
}

export function getAdminConversationsGetTeamsKey() {
  return ['admin.conversations.getTeams'] as const
}

export function getAdminConversationsInviteKey() {
  return ['admin.conversations.invite'] as const
}

export function getAdminConversationsRenameKey() {
  return ['admin.conversations.rename'] as const
}

export function getAdminConversationsRestrictAccessAddGroupKey() {
  return ['admin.conversations.restrictAccess.addGroup'] as const
}

export function getAdminConversationsRestrictAccessListGroupsKey() {
  return ['admin.conversations.restrictAccess.listGroups'] as const
}

export function getAdminConversationsRestrictAccessRemoveGroupKey() {
  return ['admin.conversations.restrictAccess.removeGroup'] as const
}

export function getAdminConversationsSearchKey() {
  return ['admin.conversations.search'] as const
}

export function getAdminConversationsSetConversationPrefsKey() {
  return ['admin.conversations.setConversationPrefs'] as const
}

export function getAdminConversationsSetTeamsKey() {
  return ['admin.conversations.setTeams'] as const
}

export function getAdminConversationsUnarchiveKey() {
  return ['admin.conversations.unarchive'] as const
}

export function getAdminEmojiAddKey() {
  return ['admin.emoji.add'] as const
}

export function getAdminEmojiAddAliasKey() {
  return ['admin.emoji.addAlias'] as const
}

export function getAdminEmojiListKey() {
  return ['admin.emoji.list'] as const
}

export function getAdminEmojiRemoveKey() {
  return ['admin.emoji.remove'] as const
}

export function getAdminEmojiRenameKey() {
  return ['admin.emoji.rename'] as const
}

export function getAdminInviteRequestsApproveKey() {
  return ['admin.inviteRequests.approve'] as const
}

export function getAdminInviteRequestsApprovedListKey() {
  return ['admin.inviteRequests.approved.list'] as const
}

export function getAdminInviteRequestsDeniedListKey() {
  return ['admin.inviteRequests.denied.list'] as const
}

export function getAdminInviteRequestsDenyKey() {
  return ['admin.inviteRequests.deny'] as const
}

export function getAdminInviteRequestsListKey() {
  return ['admin.inviteRequests.list'] as const
}

export function getAdminTeamsAdminsListKey() {
  return ['admin.teams.admins.list'] as const
}

export function getAdminTeamsCreateKey() {
  return ['admin.teams.create'] as const
}

export function getAdminTeamsListKey() {
  return ['admin.teams.list'] as const
}

export function getAdminTeamsOwnersListKey() {
  return ['admin.teams.owners.list'] as const
}

export function getAdminTeamsSettingsInfoKey() {
  return ['admin.teams.settings.info'] as const
}

export function getAdminTeamsSettingsSetDefaultChannelsKey() {
  return ['admin.teams.settings.setDefaultChannels'] as const
}

export function getAdminTeamsSettingsSetDescriptionKey() {
  return ['admin.teams.settings.setDescription'] as const
}

export function getAdminTeamsSettingsSetDiscoverabilityKey() {
  return ['admin.teams.settings.setDiscoverability'] as const
}

export function getAdminTeamsSettingsSetIconKey() {
  return ['admin.teams.settings.setIcon'] as const
}

export function getAdminTeamsSettingsSetNameKey() {
  return ['admin.teams.settings.setName'] as const
}

export function getAdminUsergroupsAddChannelsKey() {
  return ['admin.usergroups.addChannels'] as const
}

export function getAdminUsergroupsAddTeamsKey() {
  return ['admin.usergroups.addTeams'] as const
}

export function getAdminUsergroupsListChannelsKey() {
  return ['admin.usergroups.listChannels'] as const
}

export function getAdminUsergroupsRemoveChannelsKey() {
  return ['admin.usergroups.removeChannels'] as const
}

export function getAdminUsersAssignKey() {
  return ['admin.users.assign'] as const
}

export function getAdminUsersInviteKey() {
  return ['admin.users.invite'] as const
}

export function getAdminUsersListKey() {
  return ['admin.users.list'] as const
}

export function getAdminUsersRemoveKey() {
  return ['admin.users.remove'] as const
}

export function getAdminUsersSessionInvalidateKey() {
  return ['admin.users.session.invalidate'] as const
}

export function getAdminUsersSessionResetKey() {
  return ['admin.users.session.reset'] as const
}

export function getAdminUsersSetAdminKey() {
  return ['admin.users.setAdmin'] as const
}

export function getAdminUsersSetExpirationKey() {
  return ['admin.users.setExpiration'] as const
}

export function getAdminUsersSetOwnerKey() {
  return ['admin.users.setOwner'] as const
}

export function getAdminUsersSetRegularKey() {
  return ['admin.users.setRegular'] as const
}

export function getApiTestKey() {
  return ['api.test'] as const
}

export function getAppsEventAuthorizationsListKey() {
  return ['apps.event.authorizations.list'] as const
}

export function getAppsPermissionsInfoKey() {
  return ['apps.permissions.info'] as const
}

export function getAppsPermissionsRequestKey() {
  return ['apps.permissions.request'] as const
}

export function getAppsPermissionsResourcesListKey() {
  return ['apps.permissions.resources.list'] as const
}

export function getAppsPermissionsScopesListKey() {
  return ['apps.permissions.scopes.list'] as const
}

export function getAppsPermissionsUsersListKey() {
  return ['apps.permissions.users.list'] as const
}

export function getAppsPermissionsUsersRequestKey() {
  return ['apps.permissions.users.request'] as const
}

export function getAppsUninstallKey() {
  return ['apps.uninstall'] as const
}

export function getAuthRevokeKey() {
  return ['auth.revoke'] as const
}

export function getAuthTestKey() {
  return ['auth.test'] as const
}

export function getBotsInfoKey() {
  return ['bots.info'] as const
}

export function getCallsAddKey() {
  return ['calls.add'] as const
}

export function getCallsEndKey() {
  return ['calls.end'] as const
}

export function getCallsInfoKey() {
  return ['calls.info'] as const
}

export function getCallsParticipantsAddKey() {
  return ['calls.participants.add'] as const
}

export function getCallsParticipantsRemoveKey() {
  return ['calls.participants.remove'] as const
}

export function getCallsUpdateKey() {
  return ['calls.update'] as const
}

export function getChatDeleteKey() {
  return ['chat.delete'] as const
}

export function getChatDeleteScheduledMessageKey() {
  return ['chat.deleteScheduledMessage'] as const
}

export function getChatGetPermalinkKey() {
  return ['chat.getPermalink'] as const
}

export function getChatMeMessageKey() {
  return ['chat.meMessage'] as const
}

export function getChatPostEphemeralKey() {
  return ['chat.postEphemeral'] as const
}

export function getChatPostMessageKey() {
  return ['chat.postMessage'] as const
}

export function getChatScheduleMessageKey() {
  return ['chat.scheduleMessage'] as const
}

export function getChatScheduledMessagesListKey() {
  return ['chat.scheduledMessages.list'] as const
}

export function getChatUnfurlKey() {
  return ['chat.unfurl'] as const
}

export function getChatUpdateKey() {
  return ['chat.update'] as const
}

export function getConversationsArchiveKey() {
  return ['conversations.archive'] as const
}

export function getConversationsCloseKey() {
  return ['conversations.close'] as const
}

export function getConversationsCreateKey() {
  return ['conversations.create'] as const
}

export function getConversationsHistoryKey() {
  return ['conversations.history'] as const
}

export function getConversationsInfoKey() {
  return ['conversations.info'] as const
}

export function getConversationsInviteKey() {
  return ['conversations.invite'] as const
}

export function getConversationsJoinKey() {
  return ['conversations.join'] as const
}

export function getConversationsKickKey() {
  return ['conversations.kick'] as const
}

export function getConversationsLeaveKey() {
  return ['conversations.leave'] as const
}

export function getConversationsListKey() {
  return ['conversations.list'] as const
}

export function getConversationsMarkKey() {
  return ['conversations.mark'] as const
}

export function getConversationsMembersKey() {
  return ['conversations.members'] as const
}

export function getConversationsOpenKey() {
  return ['conversations.open'] as const
}

export function getConversationsRenameKey() {
  return ['conversations.rename'] as const
}

export function getConversationsRepliesKey() {
  return ['conversations.replies'] as const
}

export function getConversationsSetPurposeKey() {
  return ['conversations.setPurpose'] as const
}

export function getConversationsSetTopicKey() {
  return ['conversations.setTopic'] as const
}

export function getConversationsUnarchiveKey() {
  return ['conversations.unarchive'] as const
}

export function getDialogOpenKey() {
  return ['dialog.open'] as const
}

export function getDndEndDndKey() {
  return ['dnd.endDnd'] as const
}

export function getDndEndSnoozeKey() {
  return ['dnd.endSnooze'] as const
}

export function getDndInfoKey() {
  return ['dnd.info'] as const
}

export function getDndSetSnoozeKey() {
  return ['dnd.setSnooze'] as const
}

export function getDndTeamInfoKey() {
  return ['dnd.teamInfo'] as const
}

export function getEmojiListKey() {
  return ['emoji.list'] as const
}

export function getFilesCommentsDeleteKey() {
  return ['files.comments.delete'] as const
}

export function getFilesDeleteKey() {
  return ['files.delete'] as const
}

export function getFilesInfoKey() {
  return ['files.info'] as const
}

export function getFilesListKey() {
  return ['files.list'] as const
}

export function getFilesRemoteAddKey() {
  return ['files.remote.add'] as const
}

export function getFilesRemoteInfoKey() {
  return ['files.remote.info'] as const
}

export function getFilesRemoteListKey() {
  return ['files.remote.list'] as const
}

export function getFilesRemoteRemoveKey() {
  return ['files.remote.remove'] as const
}

export function getFilesRemoteShareKey() {
  return ['files.remote.share'] as const
}

export function getFilesRemoteUpdateKey() {
  return ['files.remote.update'] as const
}

export function getFilesRevokePublicURLKey() {
  return ['files.revokePublicURL'] as const
}

export function getFilesSharedPublicURLKey() {
  return ['files.sharedPublicURL'] as const
}

export function getFilesUploadKey() {
  return ['files.upload'] as const
}

export function getMigrationExchangeKey() {
  return ['migration.exchange'] as const
}

export function getOauthAccessKey() {
  return ['oauth.access'] as const
}

export function getOauthTokenKey() {
  return ['oauth.token'] as const
}

export function getOauthV2AccessKey() {
  return ['oauth.v2.access'] as const
}

export function getPinsAddKey() {
  return ['pins.add'] as const
}

export function getPinsListKey() {
  return ['pins.list'] as const
}

export function getPinsRemoveKey() {
  return ['pins.remove'] as const
}

export function getReactionsAddKey() {
  return ['reactions.add'] as const
}

export function getReactionsGetKey() {
  return ['reactions.get'] as const
}

export function getReactionsListKey() {
  return ['reactions.list'] as const
}

export function getReactionsRemoveKey() {
  return ['reactions.remove'] as const
}

export function getRemindersAddKey() {
  return ['reminders.add'] as const
}

export function getRemindersCompleteKey() {
  return ['reminders.complete'] as const
}

export function getRemindersDeleteKey() {
  return ['reminders.delete'] as const
}

export function getRemindersInfoKey() {
  return ['reminders.info'] as const
}

export function getRemindersListKey() {
  return ['reminders.list'] as const
}

export function getRtmConnectKey() {
  return ['rtm.connect'] as const
}

export function getSearchMessagesKey() {
  return ['search.messages'] as const
}

export function getStarsAddKey() {
  return ['stars.add'] as const
}

export function getStarsListKey() {
  return ['stars.list'] as const
}

export function getStarsRemoveKey() {
  return ['stars.remove'] as const
}

export function getTeamAccessLogsKey() {
  return ['team.accessLogs'] as const
}

export function getTeamBillableInfoKey() {
  return ['team.billableInfo'] as const
}

export function getTeamInfoKey() {
  return ['team.info'] as const
}

export function getTeamIntegrationLogsKey() {
  return ['team.integrationLogs'] as const
}

export function getTeamProfileGetKey() {
  return ['team.profile.get'] as const
}

export function getUsergroupsCreateKey() {
  return ['usergroups.create'] as const
}

export function getUsergroupsDisableKey() {
  return ['usergroups.disable'] as const
}

export function getUsergroupsEnableKey() {
  return ['usergroups.enable'] as const
}

export function getUsergroupsListKey() {
  return ['usergroups.list'] as const
}

export function getUsergroupsUpdateKey() {
  return ['usergroups.update'] as const
}

export function getUsergroupsUsersListKey() {
  return ['usergroups.users.list'] as const
}

export function getUsergroupsUsersUpdateKey() {
  return ['usergroups.users.update'] as const
}

export function getUsersConversationsKey() {
  return ['users.conversations'] as const
}

export function getUsersDeletePhotoKey() {
  return ['users.deletePhoto'] as const
}

export function getUsersGetPresenceKey() {
  return ['users.getPresence'] as const
}

export function getUsersIdentityKey() {
  return ['users.identity'] as const
}

export function getUsersInfoKey() {
  return ['users.info'] as const
}

export function getUsersListKey() {
  return ['users.list'] as const
}

export function getUsersLookupByEmailKey() {
  return ['users.lookupByEmail'] as const
}

export function getUsersProfileGetKey() {
  return ['users.profile.get'] as const
}

export function getUsersProfileSetKey() {
  return ['users.profile.set'] as const
}

export function getUsersSetActiveKey() {
  return ['users.setActive'] as const
}

export function getUsersSetPhotoKey() {
  return ['users.setPhoto'] as const
}

export function getUsersSetPresenceKey() {
  return ['users.setPresence'] as const
}

export function getViewsOpenKey() {
  return ['views.open'] as const
}

export function getViewsPublishKey() {
  return ['views.publish'] as const
}

export function getViewsPushKey() {
  return ['views.push'] as const
}

export function getViewsUpdateKey() {
  return ['views.update'] as const
}

export function getWorkflowsStepCompletedKey() {
  return ['workflows.stepCompleted'] as const
}

export function getWorkflowsStepFailedKey() {
  return ['workflows.stepFailed'] as const
}

export function getWorkflowsUpdateStepKey() {
  return ['workflows.updateStep'] as const
}

export function getPostAdminAppsApproveMutationKey() {
  return ['admin.apps.approve', '/admin.apps.approve', 'POST'] as const
}

export function getPostAdminAppsApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.apps.approve']['post']>[0]
      options: Parameters<(typeof client)['admin.apps.approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminAppsApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.apps.approve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminAppsApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.apps.approve']['post']>[0]
          options: Parameters<(typeof client)['admin.apps.approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminAppsApproveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminAppsApprovedListQueryKey(
  options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.apps.approved.list', '/admin.apps.approved.list', keyArgs] as const
}

export function getAdminAppsApprovedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAppsApprovedListQueryKey>
  >({
    queryKey: getAdminAppsApprovedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.apps.approved.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminAppsApprovedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAppsApprovedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminAppsApprovedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminAppsApprovedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAppsApprovedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminAppsApprovedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminAppsRequestsListQueryKey(
  options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.apps.requests.list', '/admin.apps.requests.list', keyArgs] as const
}

export function getAdminAppsRequestsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAppsRequestsListQueryKey>
  >({
    queryKey: getAdminAppsRequestsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.apps.requests.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminAppsRequestsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAppsRequestsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminAppsRequestsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminAppsRequestsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAppsRequestsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminAppsRequestsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminAppsRestrictMutationKey() {
  return ['admin.apps.restrict', '/admin.apps.restrict', 'POST'] as const
}

export function getPostAdminAppsRestrictMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.apps.restrict']['post']>[0]
      options: Parameters<(typeof client)['admin.apps.restrict']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminAppsRestrictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.apps.restrict'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminAppsRestrict<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.apps.restrict']['post']>[0]
          options: Parameters<(typeof client)['admin.apps.restrict']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminAppsRestrictMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminAppsRestrictedListQueryKey(
  options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.apps.restricted.list', '/admin.apps.restricted.list', keyArgs] as const
}

export function getAdminAppsRestrictedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminAppsRestrictedListQueryKey>
  >({
    queryKey: getAdminAppsRestrictedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.apps.restricted.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminAppsRestrictedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAppsRestrictedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminAppsRestrictedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminAppsRestrictedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminAppsRestrictedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminAppsRestrictedListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminConversationsArchiveMutationKey() {
  return ['admin.conversations.archive', '/admin.conversations.archive', 'POST'] as const
}

export function getPostAdminConversationsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.archive']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.archive']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsArchiveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsConvertToPrivateMutationKey() {
  return [
    'admin.conversations.convertToPrivate',
    '/admin.conversations.convertToPrivate',
    'POST',
  ] as const
}

export function getPostAdminConversationsConvertToPrivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsConvertToPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.convertToPrivate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsConvertToPrivate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsConvertToPrivateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsCreateMutationKey() {
  return ['admin.conversations.create', '/admin.conversations.create', 'POST'] as const
}

export function getPostAdminConversationsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.create']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.create']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsDeleteMutationKey() {
  return ['admin.conversations.delete', '/admin.conversations.delete', 'POST'] as const
}

export function getPostAdminConversationsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.delete']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.delete']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsDisconnectSharedMutationKey() {
  return [
    'admin.conversations.disconnectShared',
    '/admin.conversations.disconnectShared',
    'POST',
  ] as const
}

export function getPostAdminConversationsDisconnectSharedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsDisconnectSharedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.disconnectShared'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsDisconnectShared<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsDisconnectSharedMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminConversationsEkmListOriginalConnectedChannelInfoQueryKey(
  options: Parameters<
    (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.conversations.ekm.listOriginalConnectedChannelInfo',
    '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
    keyArgs,
  ] as const
}

export function getAdminConversationsEkmListOriginalConnectedChannelInfoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConversationsEkmListOriginalConnectedChannelInfoQueryKey>
  >({
    queryKey: getAdminConversationsEkmListOriginalConnectedChannelInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'admin.conversations.ekm.listOriginalConnectedChannelInfo'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConversationsEkmListOriginalConnectedChannelInfo<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsEkmListOriginalConnectedChannelInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminConversationsEkmListOriginalConnectedChannelInfoQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminConversationsEkmListOriginalConnectedChannelInfo<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsEkmListOriginalConnectedChannelInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminConversationsEkmListOriginalConnectedChannelInfoQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminConversationsGetConversationPrefsQueryKey(
  options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.conversations.getConversationPrefs',
    '/admin.conversations.getConversationPrefs',
    keyArgs,
  ] as const
}

export function getAdminConversationsGetConversationPrefsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConversationsGetConversationPrefsQueryKey>
  >({
    queryKey: getAdminConversationsGetConversationPrefsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.conversations.getConversationPrefs'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConversationsGetConversationPrefs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsGetConversationPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminConversationsGetConversationPrefsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminConversationsGetConversationPrefs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsGetConversationPrefsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminConversationsGetConversationPrefsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminConversationsGetTeamsQueryKey(
  options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.conversations.getTeams', '/admin.conversations.getTeams', keyArgs] as const
}

export function getAdminConversationsGetTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConversationsGetTeamsQueryKey>
  >({
    queryKey: getAdminConversationsGetTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.conversations.getTeams'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConversationsGetTeams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsGetTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminConversationsGetTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminConversationsGetTeams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsGetTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminConversationsGetTeamsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminConversationsInviteMutationKey() {
  return ['admin.conversations.invite', '/admin.conversations.invite', 'POST'] as const
}

export function getPostAdminConversationsInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.invite']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.invite']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsRenameMutationKey() {
  return ['admin.conversations.rename', '/admin.conversations.rename', 'POST'] as const
}

export function getPostAdminConversationsRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.rename']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.rename'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.rename']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.rename']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsRenameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsRestrictAccessAddGroupMutationKey() {
  return [
    'admin.conversations.restrictAccess.addGroup',
    '/admin.conversations.restrictAccess.addGroup',
    'POST',
  ] as const
}

export function getPostAdminConversationsRestrictAccessAddGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>[0]
      options?: Parameters<
        (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsRestrictAccessAddGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.restrictAccess.addGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsRestrictAccessAddGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
          >[0]
          options?: Parameters<
            (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsRestrictAccessAddGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminConversationsRestrictAccessListGroupsQueryKey(
  options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.conversations.restrictAccess.listGroups',
    '/admin.conversations.restrictAccess.listGroups',
    keyArgs,
  ] as const
}

export function getAdminConversationsRestrictAccessListGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConversationsRestrictAccessListGroupsQueryKey>
  >({
    queryKey: getAdminConversationsRestrictAccessListGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.conversations.restrictAccess.listGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConversationsRestrictAccessListGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsRestrictAccessListGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminConversationsRestrictAccessListGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminConversationsRestrictAccessListGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsRestrictAccessListGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminConversationsRestrictAccessListGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminConversationsRestrictAccessRemoveGroupMutationKey() {
  return [
    'admin.conversations.restrictAccess.removeGroup',
    '/admin.conversations.restrictAccess.removeGroup',
    'POST',
  ] as const
}

export function getPostAdminConversationsRestrictAccessRemoveGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>[0]
      options?: Parameters<
        (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsRestrictAccessRemoveGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.restrictAccess.removeGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsRestrictAccessRemoveGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
          >[0]
          options?: Parameters<
            (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsRestrictAccessRemoveGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminConversationsSearchQueryKey(
  options: Parameters<(typeof client)['admin.conversations.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.conversations.search', '/admin.conversations.search', keyArgs] as const
}

export function getAdminConversationsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.conversations.search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminConversationsSearchQueryKey>
  >({
    queryKey: getAdminConversationsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.conversations.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminConversationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminConversationsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminConversationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminConversationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.conversations.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminConversationsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminConversationsSetConversationPrefsMutationKey() {
  return [
    'admin.conversations.setConversationPrefs',
    '/admin.conversations.setConversationPrefs',
    'POST',
  ] as const
}

export function getPostAdminConversationsSetConversationPrefsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsSetConversationPrefsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.setConversationPrefs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsSetConversationPrefs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[0]
          options: Parameters<
            (typeof client)['admin.conversations.setConversationPrefs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsSetConversationPrefsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsSetTeamsMutationKey() {
  return ['admin.conversations.setTeams', '/admin.conversations.setTeams', 'POST'] as const
}

export function getPostAdminConversationsSetTeamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsSetTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.setTeams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsSetTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsSetTeamsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminConversationsUnarchiveMutationKey() {
  return ['admin.conversations.unarchive', '/admin.conversations.unarchive', 'POST'] as const
}

export function getPostAdminConversationsUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminConversationsUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.conversations.unarchive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminConversationsUnarchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[0]
          options: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminConversationsUnarchiveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminEmojiAddMutationKey() {
  return ['admin.emoji.add', '/admin.emoji.add', 'POST'] as const
}

export function getPostAdminEmojiAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.emoji.add']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEmojiAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.emoji.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminEmojiAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.emoji.add']['post']>[0]
          options?: Parameters<(typeof client)['admin.emoji.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminEmojiAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminEmojiAddAliasMutationKey() {
  return ['admin.emoji.addAlias', '/admin.emoji.addAlias', 'POST'] as const
}

export function getPostAdminEmojiAddAliasMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEmojiAddAliasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.emoji.addAlias'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminEmojiAddAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[0]
          options?: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminEmojiAddAliasMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminEmojiListQueryKey(
  options: Parameters<(typeof client)['admin.emoji.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.emoji.list', '/admin.emoji.list', keyArgs] as const
}

export function getAdminEmojiListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['admin.emoji.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminEmojiListQueryKey>
  >({
    queryKey: getAdminEmojiListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.emoji.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminEmojiList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminEmojiListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.emoji.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminEmojiListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminEmojiList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminEmojiListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.emoji.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminEmojiListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminEmojiRemoveMutationKey() {
  return ['admin.emoji.remove', '/admin.emoji.remove', 'POST'] as const
}

export function getPostAdminEmojiRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.emoji.remove']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEmojiRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.emoji.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminEmojiRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.emoji.remove']['post']>[0]
          options?: Parameters<(typeof client)['admin.emoji.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminEmojiRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminEmojiRenameMutationKey() {
  return ['admin.emoji.rename', '/admin.emoji.rename', 'POST'] as const
}

export function getPostAdminEmojiRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.emoji.rename']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEmojiRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.emoji.rename'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminEmojiRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.emoji.rename']['post']>[0]
          options?: Parameters<(typeof client)['admin.emoji.rename']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminEmojiRenameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminInviteRequestsApproveMutationKey() {
  return ['admin.inviteRequests.approve', '/admin.inviteRequests.approve', 'POST'] as const
}

export function getPostAdminInviteRequestsApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[0]
      options: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInviteRequestsApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.inviteRequests.approve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminInviteRequestsApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[0]
          options: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminInviteRequestsApproveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminInviteRequestsApprovedListQueryKey(
  options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.inviteRequests.approved.list',
    '/admin.inviteRequests.approved.list',
    keyArgs,
  ] as const
}

export function getAdminInviteRequestsApprovedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInviteRequestsApprovedListQueryKey>
  >({
    queryKey: getAdminInviteRequestsApprovedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.inviteRequests.approved.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminInviteRequestsApprovedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInviteRequestsApprovedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminInviteRequestsApprovedListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminInviteRequestsApprovedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInviteRequestsApprovedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminInviteRequestsApprovedListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminInviteRequestsDeniedListQueryKey(
  options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.inviteRequests.denied.list', '/admin.inviteRequests.denied.list', keyArgs] as const
}

export function getAdminInviteRequestsDeniedListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInviteRequestsDeniedListQueryKey>
  >({
    queryKey: getAdminInviteRequestsDeniedListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.inviteRequests.denied.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminInviteRequestsDeniedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInviteRequestsDeniedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminInviteRequestsDeniedListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminInviteRequestsDeniedList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInviteRequestsDeniedListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminInviteRequestsDeniedListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminInviteRequestsDenyMutationKey() {
  return ['admin.inviteRequests.deny', '/admin.inviteRequests.deny', 'POST'] as const
}

export function getPostAdminInviteRequestsDenyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[0]
      options: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminInviteRequestsDenyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.inviteRequests.deny'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminInviteRequestsDeny<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[0]
          options: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminInviteRequestsDenyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminInviteRequestsListQueryKey(
  options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.inviteRequests.list', '/admin.inviteRequests.list', keyArgs] as const
}

export function getAdminInviteRequestsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminInviteRequestsListQueryKey>
  >({
    queryKey: getAdminInviteRequestsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.inviteRequests.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminInviteRequestsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInviteRequestsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminInviteRequestsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminInviteRequestsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminInviteRequestsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminInviteRequestsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminTeamsAdminsListQueryKey(
  options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.admins.list', '/admin.teams.admins.list', keyArgs] as const
}

export function getAdminTeamsAdminsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTeamsAdminsListQueryKey>
  >({
    queryKey: getAdminTeamsAdminsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.teams.admins.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminTeamsAdminsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsAdminsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminTeamsAdminsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminTeamsAdminsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsAdminsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminTeamsAdminsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminTeamsCreateMutationKey() {
  return ['admin.teams.create', '/admin.teams.create', 'POST'] as const
}

export function getPostAdminTeamsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.teams.create']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.teams.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.teams.create']['post']>[0]
          options: Parameters<(typeof client)['admin.teams.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminTeamsListQueryKey(
  options: Parameters<(typeof client)['admin.teams.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.list', '/admin.teams.list', keyArgs] as const
}

export function getAdminTeamsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['admin.teams.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTeamsListQueryKey>
  >({
    queryKey: getAdminTeamsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.teams.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminTeamsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminTeamsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminTeamsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminTeamsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminTeamsOwnersListQueryKey(
  options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.owners.list', '/admin.teams.owners.list', keyArgs] as const
}

export function getAdminTeamsOwnersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTeamsOwnersListQueryKey>
  >({
    queryKey: getAdminTeamsOwnersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.teams.owners.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminTeamsOwnersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsOwnersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminTeamsOwnersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminTeamsOwnersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsOwnersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminTeamsOwnersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminTeamsSettingsInfoQueryKey(
  options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.settings.info', '/admin.teams.settings.info', keyArgs] as const
}

export function getAdminTeamsSettingsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTeamsSettingsInfoQueryKey>
  >({
    queryKey: getAdminTeamsSettingsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.teams.settings.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminTeamsSettingsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsSettingsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminTeamsSettingsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminTeamsSettingsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminTeamsSettingsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminTeamsSettingsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminTeamsSettingsSetDefaultChannelsMutationKey() {
  return [
    'admin.teams.settings.setDefaultChannels',
    '/admin.teams.settings.setDefaultChannels',
    'POST',
  ] as const
}

export function getPostAdminTeamsSettingsSetDefaultChannelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[0]
      options?: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsSettingsSetDefaultChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.teams.settings.setDefaultChannels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsSettingsSetDefaultChannels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[0]
          options?: Parameters<
            (typeof client)['admin.teams.settings.setDefaultChannels']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsSettingsSetDefaultChannelsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTeamsSettingsSetDescriptionMutationKey() {
  return [
    'admin.teams.settings.setDescription',
    '/admin.teams.settings.setDescription',
    'POST',
  ] as const
}

export function getPostAdminTeamsSettingsSetDescriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsSettingsSetDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.teams.settings.setDescription'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsSettingsSetDescription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[0]
          options: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsSettingsSetDescriptionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTeamsSettingsSetDiscoverabilityMutationKey() {
  return [
    'admin.teams.settings.setDiscoverability',
    '/admin.teams.settings.setDiscoverability',
    'POST',
  ] as const
}

export function getPostAdminTeamsSettingsSetDiscoverabilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsSettingsSetDiscoverabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.teams.settings.setDiscoverability'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsSettingsSetDiscoverability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[0]
          options: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsSettingsSetDiscoverabilityMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTeamsSettingsSetIconMutationKey() {
  return ['admin.teams.settings.setIcon', '/admin.teams.settings.setIcon', 'POST'] as const
}

export function getPostAdminTeamsSettingsSetIconMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[0]
      options?: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsSettingsSetIconMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.teams.settings.setIcon'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsSettingsSetIcon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[0]
          options?: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsSettingsSetIconMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminTeamsSettingsSetNameMutationKey() {
  return ['admin.teams.settings.setName', '/admin.teams.settings.setName', 'POST'] as const
}

export function getPostAdminTeamsSettingsSetNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsSettingsSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.teams.settings.setName'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsSettingsSetName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[0]
          options: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsSettingsSetNameMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsergroupsAddChannelsMutationKey() {
  return ['admin.usergroups.addChannels', '/admin.usergroups.addChannels', 'POST'] as const
}

export function getPostAdminUsergroupsAddChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[0]
      options: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsergroupsAddChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.usergroups.addChannels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsergroupsAddChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[0]
          options: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsergroupsAddChannelsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsergroupsAddTeamsMutationKey() {
  return ['admin.usergroups.addTeams', '/admin.usergroups.addTeams', 'POST'] as const
}

export function getPostAdminUsergroupsAddTeamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[0]
      options: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsergroupsAddTeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.usergroups.addTeams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsergroupsAddTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[0]
          options: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsergroupsAddTeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminUsergroupsListChannelsQueryKey(
  options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.usergroups.listChannels', '/admin.usergroups.listChannels', keyArgs] as const
}

export function getAdminUsergroupsListChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsergroupsListChannelsQueryKey>
  >({
    queryKey: getAdminUsergroupsListChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.usergroups.listChannels'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminUsergroupsListChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsergroupsListChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminUsergroupsListChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminUsergroupsListChannels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsergroupsListChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminUsergroupsListChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAdminUsergroupsRemoveChannelsMutationKey() {
  return ['admin.usergroups.removeChannels', '/admin.usergroups.removeChannels', 'POST'] as const
}

export function getPostAdminUsergroupsRemoveChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[0]
      options: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsergroupsRemoveChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.usergroups.removeChannels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsergroupsRemoveChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[0]
          options: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsergroupsRemoveChannelsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersAssignMutationKey() {
  return ['admin.users.assign', '/admin.users.assign', 'POST'] as const
}

export function getPostAdminUsersAssignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.assign']['post']>[0]
      options: Parameters<(typeof client)['admin.users.assign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.assign'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersAssign<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.assign']['post']>[0]
          options: Parameters<(typeof client)['admin.users.assign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersAssignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersInviteMutationKey() {
  return ['admin.users.invite', '/admin.users.invite', 'POST'] as const
}

export function getPostAdminUsersInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.invite']['post']>[0]
      options: Parameters<(typeof client)['admin.users.invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.invite']['post']>[0]
          options: Parameters<(typeof client)['admin.users.invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminUsersListQueryKey(
  options: Parameters<(typeof client)['admin.users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.users.list', '/admin.users.list', keyArgs] as const
}

export function getAdminUsersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['admin.users.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersListQueryKey>
  >({
    queryKey: getAdminUsersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['admin.users.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAdminUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['admin.users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAdminUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminUsersRemoveMutationKey() {
  return ['admin.users.remove', '/admin.users.remove', 'POST'] as const
}

export function getPostAdminUsersRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.remove']['post']>[0]
      options: Parameters<(typeof client)['admin.users.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.remove']['post']>[0]
          options: Parameters<(typeof client)['admin.users.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersSessionInvalidateMutationKey() {
  return ['admin.users.session.invalidate', '/admin.users.session.invalidate', 'POST'] as const
}

export function getPostAdminUsersSessionInvalidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[0]
      options: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersSessionInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.session.invalidate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersSessionInvalidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[0]
          options: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersSessionInvalidateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersSessionResetMutationKey() {
  return ['admin.users.session.reset', '/admin.users.session.reset', 'POST'] as const
}

export function getPostAdminUsersSessionResetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.session.reset']['post']>[0]
      options: Parameters<(typeof client)['admin.users.session.reset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersSessionResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.session.reset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersSessionReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.session.reset']['post']>[0]
          options: Parameters<(typeof client)['admin.users.session.reset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersSessionResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersSetAdminMutationKey() {
  return ['admin.users.setAdmin', '/admin.users.setAdmin', 'POST'] as const
}

export function getPostAdminUsersSetAdminMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.setAdmin']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setAdmin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersSetAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.setAdmin'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersSetAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.setAdmin']['post']>[0]
          options: Parameters<(typeof client)['admin.users.setAdmin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersSetAdminMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersSetExpirationMutationKey() {
  return ['admin.users.setExpiration', '/admin.users.setExpiration', 'POST'] as const
}

export function getPostAdminUsersSetExpirationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.setExpiration']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setExpiration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersSetExpirationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.setExpiration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersSetExpiration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.setExpiration']['post']>[0]
          options: Parameters<(typeof client)['admin.users.setExpiration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersSetExpirationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersSetOwnerMutationKey() {
  return ['admin.users.setOwner', '/admin.users.setOwner', 'POST'] as const
}

export function getPostAdminUsersSetOwnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.setOwner']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setOwner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersSetOwnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.setOwner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersSetOwner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.setOwner']['post']>[0]
          options: Parameters<(typeof client)['admin.users.setOwner']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersSetOwnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdminUsersSetRegularMutationKey() {
  return ['admin.users.setRegular', '/admin.users.setRegular', 'POST'] as const
}

export function getPostAdminUsersSetRegularMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['admin.users.setRegular']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setRegular']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersSetRegularMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['admin.users.setRegular'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersSetRegular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['admin.users.setRegular']['post']>[0]
          options: Parameters<(typeof client)['admin.users.setRegular']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersSetRegularMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTestQueryKey(options?: Parameters<(typeof client)['api.test']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api.test', '/api.test', keyArgs] as const
}

export function getApiTestQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api.test']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api.test']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTestQueryKey>
  >({
    queryKey: getApiTestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api.test'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTest<
  TData = Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api.test']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api.test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTest<
  TData = Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api.test']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api.test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsEventAuthorizationsListQueryKey(
  options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.event.authorizations.list', '/apps.event.authorizations.list', keyArgs] as const
}

export function getAppsEventAuthorizationsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsEventAuthorizationsListQueryKey>
  >({
    queryKey: getAppsEventAuthorizationsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.event.authorizations.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsEventAuthorizationsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsEventAuthorizationsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppsEventAuthorizationsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsEventAuthorizationsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsEventAuthorizationsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppsEventAuthorizationsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppsPermissionsInfoQueryKey(
  options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.info', '/apps.permissions.info', keyArgs] as const
}

export function getAppsPermissionsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsPermissionsInfoQueryKey>
  >({
    queryKey: getAppsPermissionsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.permissions.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsPermissionsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsPermissionsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsPermissionsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsPermissionsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsPermissionsRequestQueryKey(
  options: Parameters<(typeof client)['apps.permissions.request']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.request', '/apps.permissions.request', keyArgs] as const
}

export function getAppsPermissionsRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['apps.permissions.request']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsPermissionsRequestQueryKey>
  >({
    queryKey: getAppsPermissionsRequestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.permissions.request'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsPermissionsRequest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.request']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppsPermissionsRequestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsPermissionsRequest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.request']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppsPermissionsRequestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsPermissionsResourcesListQueryKey(
  options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.resources.list', '/apps.permissions.resources.list', keyArgs] as const
}

export function getAppsPermissionsResourcesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsPermissionsResourcesListQueryKey>
  >({
    queryKey: getAppsPermissionsResourcesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.permissions.resources.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsPermissionsResourcesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsResourcesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppsPermissionsResourcesListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsPermissionsResourcesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsResourcesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppsPermissionsResourcesListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppsPermissionsScopesListQueryKey(
  options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.scopes.list', '/apps.permissions.scopes.list', keyArgs] as const
}

export function getAppsPermissionsScopesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsPermissionsScopesListQueryKey>
  >({
    queryKey: getAppsPermissionsScopesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.permissions.scopes.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsPermissionsScopesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsScopesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppsPermissionsScopesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsPermissionsScopesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsScopesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppsPermissionsScopesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsPermissionsUsersListQueryKey(
  options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.users.list', '/apps.permissions.users.list', keyArgs] as const
}

export function getAppsPermissionsUsersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsPermissionsUsersListQueryKey>
  >({
    queryKey: getAppsPermissionsUsersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.permissions.users.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsPermissionsUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppsPermissionsUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsPermissionsUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppsPermissionsUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppsPermissionsUsersRequestQueryKey(
  options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.users.request', '/apps.permissions.users.request', keyArgs] as const
}

export function getAppsPermissionsUsersRequestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsPermissionsUsersRequestQueryKey>
  >({
    queryKey: getAppsPermissionsUsersRequestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.permissions.users.request'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsPermissionsUsersRequest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsUsersRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppsPermissionsUsersRequestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppsPermissionsUsersRequest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsPermissionsUsersRequestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppsPermissionsUsersRequestQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppsUninstallQueryKey(
  options?: Parameters<(typeof client)['apps.uninstall']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.uninstall', '/apps.uninstall', keyArgs] as const
}

export function getAppsUninstallQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['apps.uninstall']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAppsUninstallQueryKey>
  >({
    queryKey: getAppsUninstallQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['apps.uninstall'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppsUninstall<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsUninstallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['apps.uninstall']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppsUninstallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppsUninstall<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppsUninstallQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['apps.uninstall']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppsUninstallQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthRevokeQueryKey(
  options: Parameters<(typeof client)['auth.revoke']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth.revoke', '/auth.revoke', keyArgs] as const
}

export function getAuthRevokeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['auth.revoke']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthRevokeQueryKey>
  >({
    queryKey: getAuthRevokeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['auth.revoke'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthRevoke<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthRevokeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['auth.revoke']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuthRevokeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthRevoke<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthRevokeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['auth.revoke']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuthRevokeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAuthTestQueryKey() {
  return ['auth.test', '/auth.test'] as const
}

export function getAuthTestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth.test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.test']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['auth.test']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthTestQueryKey>
  >({
    queryKey: getAuthTestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['auth.test'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth.test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.test']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['auth.test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAuthTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthTest<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['auth.test']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.test']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthTestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['auth.test']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAuthTestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBotsInfoQueryKey(options: Parameters<(typeof client)['bots.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots.info', '/bots.info', keyArgs] as const
}

export function getBotsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bots.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bots.info']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['bots.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBotsInfoQueryKey>
  >({
    queryKey: getBotsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bots.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBotsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bots.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bots.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['bots.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getBotsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBotsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['bots.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['bots.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBotsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['bots.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getBotsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCallsAddMutationKey() {
  return ['calls.add', '/calls.add', 'POST'] as const
}

export function getPostCallsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['calls.add']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['calls.add']['post']>[0]
      options: Parameters<(typeof client)['calls.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['calls.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['calls.add']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['calls.add']['post']>[0]
          options: Parameters<(typeof client)['calls.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsEndMutationKey() {
  return ['calls.end', '/calls.end', 'POST'] as const
}

export function getPostCallsEndMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.end']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['calls.end']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['calls.end']['post']>[0]
      options: Parameters<(typeof client)['calls.end']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['calls.end'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsEnd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.end']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['calls.end']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['calls.end']['post']>[0]
          options: Parameters<(typeof client)['calls.end']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsEndMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCallsInfoQueryKey(options: Parameters<(typeof client)['calls.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calls.info', '/calls.info', keyArgs] as const
}

export function getCallsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calls.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.info']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['calls.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCallsInfoQueryKey>
  >({
    queryKey: getCallsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['calls.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCallsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calls.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calls.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCallsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCallsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['calls.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCallsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['calls.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCallsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCallsParticipantsAddMutationKey() {
  return ['calls.participants.add', '/calls.participants.add', 'POST'] as const
}

export function getPostCallsParticipantsAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['calls.participants.add']['post']>[0]
      options: Parameters<(typeof client)['calls.participants.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsParticipantsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['calls.participants.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsParticipantsAdd<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['calls.participants.add']['post']>[0]
          options: Parameters<(typeof client)['calls.participants.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsParticipantsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsParticipantsRemoveMutationKey() {
  return ['calls.participants.remove', '/calls.participants.remove', 'POST'] as const
}

export function getPostCallsParticipantsRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['calls.participants.remove']['post']>[0]
      options: Parameters<(typeof client)['calls.participants.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsParticipantsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['calls.participants.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsParticipantsRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['calls.participants.remove']['post']>[0]
          options: Parameters<(typeof client)['calls.participants.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsParticipantsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCallsUpdateMutationKey() {
  return ['calls.update', '/calls.update', 'POST'] as const
}

export function getPostCallsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['calls.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['calls.update']['post']>[0]
      options: Parameters<(typeof client)['calls.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['calls.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['calls.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['calls.update']['post']>[0]
          options: Parameters<(typeof client)['calls.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatDeleteMutationKey() {
  return ['chat.delete', '/chat.delete', 'POST'] as const
}

export function getPostChatDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['chat.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.delete']['post']>[0]
      options?: Parameters<(typeof client)['chat.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.delete']['post']>[0]
          options?: Parameters<(typeof client)['chat.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatDeleteScheduledMessageMutationKey() {
  return ['chat.deleteScheduledMessage', '/chat.deleteScheduledMessage', 'POST'] as const
}

export function getPostChatDeleteScheduledMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[0]
      options: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatDeleteScheduledMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.deleteScheduledMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatDeleteScheduledMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[0]
          options: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatDeleteScheduledMessageMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChatGetPermalinkQueryKey(
  options: Parameters<(typeof client)['chat.getPermalink']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat.getPermalink', '/chat.getPermalink', keyArgs] as const
}

export function getChatGetPermalinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['chat.getPermalink']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatGetPermalinkQueryKey>
  >({
    queryKey: getChatGetPermalinkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['chat.getPermalink'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChatGetPermalink<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatGetPermalinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['chat.getPermalink']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChatGetPermalinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChatGetPermalink<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatGetPermalinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['chat.getPermalink']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChatGetPermalinkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChatMeMessageMutationKey() {
  return ['chat.meMessage', '/chat.meMessage', 'POST'] as const
}

export function getPostChatMeMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.meMessage']['post']>[0]
      options?: Parameters<(typeof client)['chat.meMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatMeMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.meMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatMeMessage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.meMessage']['post']>[0]
          options?: Parameters<(typeof client)['chat.meMessage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatMeMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatPostEphemeralMutationKey() {
  return ['chat.postEphemeral', '/chat.postEphemeral', 'POST'] as const
}

export function getPostChatPostEphemeralMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.postEphemeral']['post']>[0]
      options: Parameters<(typeof client)['chat.postEphemeral']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatPostEphemeralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.postEphemeral'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatPostEphemeral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.postEphemeral']['post']>[0]
          options: Parameters<(typeof client)['chat.postEphemeral']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatPostEphemeralMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatPostMessageMutationKey() {
  return ['chat.postMessage', '/chat.postMessage', 'POST'] as const
}

export function getPostChatPostMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.postMessage']['post']>[0]
      options: Parameters<(typeof client)['chat.postMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatPostMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.postMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatPostMessage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.postMessage']['post']>[0]
          options: Parameters<(typeof client)['chat.postMessage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatPostMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatScheduleMessageMutationKey() {
  return ['chat.scheduleMessage', '/chat.scheduleMessage', 'POST'] as const
}

export function getPostChatScheduleMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.scheduleMessage']['post']>[0]
      options?: Parameters<(typeof client)['chat.scheduleMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatScheduleMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.scheduleMessage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatScheduleMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.scheduleMessage']['post']>[0]
          options?: Parameters<(typeof client)['chat.scheduleMessage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatScheduleMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChatScheduledMessagesListQueryKey(
  options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat.scheduledMessages.list', '/chat.scheduledMessages.list', keyArgs] as const
}

export function getChatScheduledMessagesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChatScheduledMessagesListQueryKey>
  >({
    queryKey: getChatScheduledMessagesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['chat.scheduledMessages.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChatScheduledMessagesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatScheduledMessagesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChatScheduledMessagesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChatScheduledMessagesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChatScheduledMessagesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChatScheduledMessagesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChatUnfurlMutationKey() {
  return ['chat.unfurl', '/chat.unfurl', 'POST'] as const
}

export function getPostChatUnfurlMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.unfurl']['post']>[0]
      options: Parameters<(typeof client)['chat.unfurl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatUnfurlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.unfurl'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatUnfurl<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.unfurl']['post']>[0]
          options: Parameters<(typeof client)['chat.unfurl']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatUnfurlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatUpdateMutationKey() {
  return ['chat.update', '/chat.update', 'POST'] as const
}

export function getPostChatUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['chat.update']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['chat.update']['post']>[0]
      options: Parameters<(typeof client)['chat.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['chat.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.update']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['chat.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['chat.update']['post']>[0]
          options: Parameters<(typeof client)['chat.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsArchiveMutationKey() {
  return ['conversations.archive', '/conversations.archive', 'POST'] as const
}

export function getPostConversationsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.archive']['post']>[0]
      options?: Parameters<(typeof client)['conversations.archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.archive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.archive']['post']>[0]
          options?: Parameters<(typeof client)['conversations.archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsArchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsCloseMutationKey() {
  return ['conversations.close', '/conversations.close', 'POST'] as const
}

export function getPostConversationsCloseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.close']['post']>[0]
      options?: Parameters<(typeof client)['conversations.close']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.close'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsClose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.close']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.close']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.close']['post']>[0]
          options?: Parameters<(typeof client)['conversations.close']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsCloseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsCreateMutationKey() {
  return ['conversations.create', '/conversations.create', 'POST'] as const
}

export function getPostConversationsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.create']['post']>[0]
      options?: Parameters<(typeof client)['conversations.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.create']['post']>[0]
          options?: Parameters<(typeof client)['conversations.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsHistoryQueryKey(
  options?: Parameters<(typeof client)['conversations.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.history', '/conversations.history', keyArgs] as const
}

export function getConversationsHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['conversations.history']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsHistoryQueryKey>
  >({
    queryKey: getConversationsHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['conversations.history'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConversationsInfoQueryKey(
  options?: Parameters<(typeof client)['conversations.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.info', '/conversations.info', keyArgs] as const
}

export function getConversationsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['conversations.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsInfoQueryKey>
  >({
    queryKey: getConversationsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['conversations.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsInviteMutationKey() {
  return ['conversations.invite', '/conversations.invite', 'POST'] as const
}

export function getPostConversationsInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.invite']['post']>[0]
      options?: Parameters<(typeof client)['conversations.invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.invite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.invite']['post']>[0]
          options?: Parameters<(typeof client)['conversations.invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsJoinMutationKey() {
  return ['conversations.join', '/conversations.join', 'POST'] as const
}

export function getPostConversationsJoinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.join']['post']>[0]
      options?: Parameters<(typeof client)['conversations.join']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.join'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.join']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.join']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.join']['post']>[0]
          options?: Parameters<(typeof client)['conversations.join']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsJoinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsKickMutationKey() {
  return ['conversations.kick', '/conversations.kick', 'POST'] as const
}

export function getPostConversationsKickMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.kick']['post']>[0]
      options?: Parameters<(typeof client)['conversations.kick']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsKickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.kick'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsKick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.kick']['post']>[0]
          options?: Parameters<(typeof client)['conversations.kick']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsKickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsLeaveMutationKey() {
  return ['conversations.leave', '/conversations.leave', 'POST'] as const
}

export function getPostConversationsLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.leave']['post']>[0]
      options?: Parameters<(typeof client)['conversations.leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.leave'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.leave']['post']>[0]
          options?: Parameters<(typeof client)['conversations.leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsLeaveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsListQueryKey(
  options?: Parameters<(typeof client)['conversations.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.list', '/conversations.list', keyArgs] as const
}

export function getConversationsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['conversations.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsListQueryKey>
  >({
    queryKey: getConversationsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['conversations.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsMarkMutationKey() {
  return ['conversations.mark', '/conversations.mark', 'POST'] as const
}

export function getPostConversationsMarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.mark']['post']>[0]
      options?: Parameters<(typeof client)['conversations.mark']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsMarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.mark'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsMark<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.mark']['post']>[0]
          options?: Parameters<(typeof client)['conversations.mark']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsMarkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsMembersQueryKey(
  options?: Parameters<(typeof client)['conversations.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.members', '/conversations.members', keyArgs] as const
}

export function getConversationsMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['conversations.members']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsMembersQueryKey>
  >({
    queryKey: getConversationsMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['conversations.members'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsMembers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsOpenMutationKey() {
  return ['conversations.open', '/conversations.open', 'POST'] as const
}

export function getPostConversationsOpenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.open']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.open']['post']>[0]
      options?: Parameters<(typeof client)['conversations.open']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsOpenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.open'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsOpen<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.open']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.open']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.open']['post']>[0]
          options?: Parameters<(typeof client)['conversations.open']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsOpenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsRenameMutationKey() {
  return ['conversations.rename', '/conversations.rename', 'POST'] as const
}

export function getPostConversationsRenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.rename']['post']>[0]
      options?: Parameters<(typeof client)['conversations.rename']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.rename'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.rename']['post']>[0]
          options?: Parameters<(typeof client)['conversations.rename']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsRenameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConversationsRepliesQueryKey(
  options?: Parameters<(typeof client)['conversations.replies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.replies', '/conversations.replies', keyArgs] as const
}

export function getConversationsRepliesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['conversations.replies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConversationsRepliesQueryKey>
  >({
    queryKey: getConversationsRepliesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['conversations.replies'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConversationsReplies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConversationsRepliesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConversationsReplies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConversationsRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['conversations.replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConversationsRepliesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsSetPurposeMutationKey() {
  return ['conversations.setPurpose', '/conversations.setPurpose', 'POST'] as const
}

export function getPostConversationsSetPurposeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.setPurpose']['post']>[0]
      options?: Parameters<(typeof client)['conversations.setPurpose']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsSetPurposeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.setPurpose'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsSetPurpose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.setPurpose']['post']>[0]
          options?: Parameters<(typeof client)['conversations.setPurpose']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsSetPurposeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsSetTopicMutationKey() {
  return ['conversations.setTopic', '/conversations.setTopic', 'POST'] as const
}

export function getPostConversationsSetTopicMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.setTopic']['post']>[0]
      options?: Parameters<(typeof client)['conversations.setTopic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsSetTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.setTopic'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsSetTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.setTopic']['post']>[0]
          options?: Parameters<(typeof client)['conversations.setTopic']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsSetTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsUnarchiveMutationKey() {
  return ['conversations.unarchive', '/conversations.unarchive', 'POST'] as const
}

export function getPostConversationsUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['conversations.unarchive']['post']>[0]
      options?: Parameters<(typeof client)['conversations.unarchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['conversations.unarchive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsUnarchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['conversations.unarchive']['post']>[0]
          options?: Parameters<(typeof client)['conversations.unarchive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsUnarchiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDialogOpenQueryKey(
  options: Parameters<(typeof client)['dialog.open']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dialog.open', '/dialog.open', keyArgs] as const
}

export function getDialogOpenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dialog.open']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['dialog.open']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDialogOpenQueryKey>
  >({
    queryKey: getDialogOpenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dialog.open'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDialogOpen<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dialog.open']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dialog.open']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDialogOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dialog.open']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDialogOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDialogOpen<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dialog.open']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dialog.open']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDialogOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['dialog.open']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDialogOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDndEndDndMutationKey() {
  return ['dnd.endDnd', '/dnd.endDnd', 'POST'] as const
}

export function getPostDndEndDndMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['dnd.endDnd']['post']>[0]
      options: Parameters<(typeof client)['dnd.endDnd']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDndEndDndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dnd.endDnd'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDndEndDnd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['dnd.endDnd']['post']>[0]
          options: Parameters<(typeof client)['dnd.endDnd']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDndEndDndMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDndEndSnoozeMutationKey() {
  return ['dnd.endSnooze', '/dnd.endSnooze', 'POST'] as const
}

export function getPostDndEndSnoozeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['dnd.endSnooze']['post']>[0]
      options: Parameters<(typeof client)['dnd.endSnooze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDndEndSnoozeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dnd.endSnooze'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDndEndSnooze<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['dnd.endSnooze']['post']>[0]
          options: Parameters<(typeof client)['dnd.endSnooze']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDndEndSnoozeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDndInfoQueryKey(options?: Parameters<(typeof client)['dnd.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dnd.info', '/dnd.info', keyArgs] as const
}

export function getDndInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['dnd.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDndInfoQueryKey>
  >({
    queryKey: getDndInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dnd.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDndInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDndInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dnd.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDndInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDndInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDndInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dnd.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDndInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDndSetSnoozeMutationKey() {
  return ['dnd.setSnooze', '/dnd.setSnooze', 'POST'] as const
}

export function getPostDndSetSnoozeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['dnd.setSnooze']['post']>[0]
      options?: Parameters<(typeof client)['dnd.setSnooze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDndSetSnoozeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['dnd.setSnooze'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDndSetSnooze<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['dnd.setSnooze']['post']>[0]
          options?: Parameters<(typeof client)['dnd.setSnooze']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDndSetSnoozeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDndTeamInfoQueryKey(
  options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dnd.teamInfo', '/dnd.teamInfo', keyArgs] as const
}

export function getDndTeamInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDndTeamInfoQueryKey>
  >({
    queryKey: getDndTeamInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['dnd.teamInfo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDndTeamInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDndTeamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDndTeamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDndTeamInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDndTeamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDndTeamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmojiListQueryKey(options: Parameters<(typeof client)['emoji.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emoji.list', '/emoji.list', keyArgs] as const
}

export function getEmojiListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['emoji.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['emoji.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmojiListQueryKey>
  >({
    queryKey: getEmojiListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['emoji.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmojiList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['emoji.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmojiListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['emoji.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEmojiListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmojiList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['emoji.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmojiListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['emoji.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEmojiListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesCommentsDeleteMutationKey() {
  return ['files.comments.delete', '/files.comments.delete', 'POST'] as const
}

export function getPostFilesCommentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.comments.delete']['post']>[0]
      options?: Parameters<(typeof client)['files.comments.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesCommentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.comments.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.comments.delete']['post']>[0]
          options?: Parameters<(typeof client)['files.comments.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesCommentsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFilesDeleteMutationKey() {
  return ['files.delete', '/files.delete', 'POST'] as const
}

export function getPostFilesDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['files.delete']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.delete']['post']>[0]
      options?: Parameters<(typeof client)['files.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.delete']['post']>[0]
          options?: Parameters<(typeof client)['files.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesInfoQueryKey(
  options?: Parameters<(typeof client)['files.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.info', '/files.info', keyArgs] as const
}

export function getFilesInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['files.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesInfoQueryKey>
  >({
    queryKey: getFilesInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['files.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilesListQueryKey(
  options?: Parameters<(typeof client)['files.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.list', '/files.list', keyArgs] as const
}

export function getFilesListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.list']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['files.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesListQueryKey>
  >({
    queryKey: getFilesListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['files.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesRemoteAddMutationKey() {
  return ['files.remote.add', '/files.remote.add', 'POST'] as const
}

export function getPostFilesRemoteAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.remote.add']['post']>[0]
      options?: Parameters<(typeof client)['files.remote.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesRemoteAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.remote.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesRemoteAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.remote.add']['post']>[0]
          options?: Parameters<(typeof client)['files.remote.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesRemoteAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesRemoteInfoQueryKey(
  options?: Parameters<(typeof client)['files.remote.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.remote.info', '/files.remote.info', keyArgs] as const
}

export function getFilesRemoteInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['files.remote.info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesRemoteInfoQueryKey>
  >({
    queryKey: getFilesRemoteInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['files.remote.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesRemoteInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesRemoteInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.remote.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesRemoteInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesRemoteInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesRemoteInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.remote.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesRemoteInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilesRemoteListQueryKey(
  options?: Parameters<(typeof client)['files.remote.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.remote.list', '/files.remote.list', keyArgs] as const
}

export function getFilesRemoteListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['files.remote.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesRemoteListQueryKey>
  >({
    queryKey: getFilesRemoteListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['files.remote.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesRemoteList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesRemoteListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.remote.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesRemoteListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesRemoteList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesRemoteListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.remote.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesRemoteListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesRemoteRemoveMutationKey() {
  return ['files.remote.remove', '/files.remote.remove', 'POST'] as const
}

export function getPostFilesRemoteRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.remote.remove']['post']>[0]
      options?: Parameters<(typeof client)['files.remote.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesRemoteRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.remote.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesRemoteRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.remote.remove']['post']>[0]
          options?: Parameters<(typeof client)['files.remote.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesRemoteRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesRemoteShareQueryKey(
  options?: Parameters<(typeof client)['files.remote.share']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.remote.share', '/files.remote.share', keyArgs] as const
}

export function getFilesRemoteShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['files.remote.share']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesRemoteShareQueryKey>
  >({
    queryKey: getFilesRemoteShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['files.remote.share'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilesRemoteShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesRemoteShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.remote.share']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesRemoteShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesRemoteShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesRemoteShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['files.remote.share']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesRemoteShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesRemoteUpdateMutationKey() {
  return ['files.remote.update', '/files.remote.update', 'POST'] as const
}

export function getPostFilesRemoteUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.remote.update']['post']>[0]
      options?: Parameters<(typeof client)['files.remote.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesRemoteUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.remote.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesRemoteUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.remote.update']['post']>[0]
          options?: Parameters<(typeof client)['files.remote.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesRemoteUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFilesRevokePublicURLMutationKey() {
  return ['files.revokePublicURL', '/files.revokePublicURL', 'POST'] as const
}

export function getPostFilesRevokePublicURLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.revokePublicURL']['post']>[0]
      options?: Parameters<(typeof client)['files.revokePublicURL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesRevokePublicURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.revokePublicURL'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesRevokePublicURL<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.revokePublicURL']['post']>[0]
          options?: Parameters<(typeof client)['files.revokePublicURL']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesRevokePublicURLMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFilesSharedPublicURLMutationKey() {
  return ['files.sharedPublicURL', '/files.sharedPublicURL', 'POST'] as const
}

export function getPostFilesSharedPublicURLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.sharedPublicURL']['post']>[0]
      options?: Parameters<(typeof client)['files.sharedPublicURL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesSharedPublicURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.sharedPublicURL'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesSharedPublicURL<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.sharedPublicURL']['post']>[0]
          options?: Parameters<(typeof client)['files.sharedPublicURL']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesSharedPublicURLMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFilesUploadMutationKey() {
  return ['files.upload', '/files.upload', 'POST'] as const
}

export function getPostFilesUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.upload']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['files.upload']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['files.upload']['post']>[0]
      options?: Parameters<(typeof client)['files.upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['files.upload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesUpload<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.upload']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['files.upload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['files.upload']['post']>[0]
          options?: Parameters<(typeof client)['files.upload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMigrationExchangeQueryKey(
  options: Parameters<(typeof client)['migration.exchange']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['migration.exchange', '/migration.exchange', keyArgs] as const
}

export function getMigrationExchangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['migration.exchange']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMigrationExchangeQueryKey>
  >({
    queryKey: getMigrationExchangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['migration.exchange'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMigrationExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMigrationExchangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['migration.exchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMigrationExchangeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMigrationExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMigrationExchangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['migration.exchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMigrationExchangeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOauthAccessQueryKey(
  options?: Parameters<(typeof client)['oauth.access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth.access', '/oauth.access', keyArgs] as const
}

export function getOauthAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['oauth.access']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAccessQueryKey>
  >({
    queryKey: getOauthAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['oauth.access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oauth.access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['oauth.access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauthAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oauth.access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['oauth.access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauthAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOauthTokenQueryKey(
  options?: Parameters<(typeof client)['oauth.token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth.token', '/oauth.token', keyArgs] as const
}

export function getOauthTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['oauth.token']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthTokenQueryKey>
  >({
    queryKey: getOauthTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['oauth.token'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oauth.token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['oauth.token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOauthTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthToken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oauth.token']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['oauth.token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOauthTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOauthV2AccessQueryKey(
  options: Parameters<(typeof client)['oauth.v2.access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth.v2.access', '/oauth.v2.access', keyArgs] as const
}

export function getOauthV2AccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['oauth.v2.access']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOauthV2AccessQueryKey>
  >({
    queryKey: getOauthV2AccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['oauth.v2.access'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthV2Access<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthV2AccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['oauth.v2.access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOauthV2AccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthV2Access<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOauthV2AccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['oauth.v2.access']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOauthV2AccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPinsAddMutationKey() {
  return ['pins.add', '/pins.add', 'POST'] as const
}

export function getPostPinsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.add']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.add']['post']>[0]
      options: Parameters<(typeof client)['pins.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPinsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['pins.add']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['pins.add']['post']>[0]
          options: Parameters<(typeof client)['pins.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPinsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPinsListQueryKey(options: Parameters<(typeof client)['pins.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins.list', '/pins.list', keyArgs] as const
}

export function getPinsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['pins.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['pins.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPinsListQueryKey>
  >({
    queryKey: getPinsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['pins.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePinsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['pins.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPinsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['pins.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPinsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePinsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['pins.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPinsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['pins.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPinsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPinsRemoveMutationKey() {
  return ['pins.remove', '/pins.remove', 'POST'] as const
}

export function getPostPinsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.remove']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['pins.remove']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['pins.remove']['post']>[0]
      options: Parameters<(typeof client)['pins.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPinsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['pins.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPinsRemove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.remove']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['pins.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['pins.remove']['post']>[0]
          options: Parameters<(typeof client)['pins.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPinsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReactionsAddMutationKey() {
  return ['reactions.add', '/reactions.add', 'POST'] as const
}

export function getPostReactionsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['reactions.add']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['reactions.add']['post']>[0]
      options: Parameters<(typeof client)['reactions.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReactionsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reactions.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReactionsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reactions.add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reactions.add']['post']>[0]
          options: Parameters<(typeof client)['reactions.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReactionsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReactionsGetQueryKey(
  options: Parameters<(typeof client)['reactions.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reactions.get', '/reactions.get', keyArgs] as const
}

export function getReactionsGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['reactions.get']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReactionsGetQueryKey>
  >({
    queryKey: getReactionsGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reactions.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReactionsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReactionsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reactions.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReactionsGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReactionsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReactionsGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reactions.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReactionsGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReactionsListQueryKey(
  options: Parameters<(typeof client)['reactions.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reactions.list', '/reactions.list', keyArgs] as const
}

export function getReactionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['reactions.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReactionsListQueryKey>
  >({
    queryKey: getReactionsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reactions.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReactionsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReactionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reactions.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReactionsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReactionsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReactionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['reactions.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReactionsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReactionsRemoveMutationKey() {
  return ['reactions.remove', '/reactions.remove', 'POST'] as const
}

export function getPostReactionsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reactions.remove']['post']>[0]
      options: Parameters<(typeof client)['reactions.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReactionsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reactions.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReactionsRemove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reactions.remove']['post']>[0]
          options: Parameters<(typeof client)['reactions.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReactionsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemindersAddMutationKey() {
  return ['reminders.add', '/reminders.add', 'POST'] as const
}

export function getPostRemindersAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['reminders.add']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['reminders.add']['post']>[0]
      options: Parameters<(typeof client)['reminders.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemindersAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reminders.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemindersAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.add']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reminders.add']['post']>[0]
          options: Parameters<(typeof client)['reminders.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemindersAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemindersCompleteMutationKey() {
  return ['reminders.complete', '/reminders.complete', 'POST'] as const
}

export function getPostRemindersCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reminders.complete']['post']>[0]
      options?: Parameters<(typeof client)['reminders.complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemindersCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reminders.complete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemindersComplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reminders.complete']['post']>[0]
          options?: Parameters<(typeof client)['reminders.complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemindersCompleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRemindersDeleteMutationKey() {
  return ['reminders.delete', '/reminders.delete', 'POST'] as const
}

export function getPostRemindersDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['reminders.delete']['post']>[0]
      options?: Parameters<(typeof client)['reminders.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemindersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reminders.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemindersDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['reminders.delete']['post']>[0]
          options?: Parameters<(typeof client)['reminders.delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemindersDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRemindersInfoQueryKey(
  options?: Parameters<(typeof client)['reminders.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reminders.info', '/reminders.info', keyArgs] as const
}

export function getRemindersInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['reminders.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemindersInfoQueryKey>
  >({
    queryKey: getRemindersInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reminders.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRemindersInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemindersInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['reminders.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRemindersInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRemindersInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemindersInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['reminders.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRemindersInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRemindersListQueryKey(
  options?: Parameters<(typeof client)['reminders.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reminders.list', '/reminders.list', keyArgs] as const
}

export function getRemindersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['reminders.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemindersListQueryKey>
  >({
    queryKey: getRemindersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['reminders.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRemindersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemindersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['reminders.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRemindersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRemindersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemindersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['reminders.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRemindersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRtmConnectQueryKey(
  options: Parameters<(typeof client)['rtm.connect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rtm.connect', '/rtm.connect', keyArgs] as const
}

export function getRtmConnectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['rtm.connect']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRtmConnectQueryKey>
  >({
    queryKey: getRtmConnectQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['rtm.connect'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRtmConnect<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRtmConnectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rtm.connect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRtmConnectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRtmConnect<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRtmConnectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['rtm.connect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRtmConnectQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchMessagesQueryKey(
  options: Parameters<(typeof client)['search.messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search.messages', '/search.messages', keyArgs] as const
}

export function getSearchMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.messages']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['search.messages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMessagesQueryKey>
  >({
    queryKey: getSearchMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['search.messages'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.messages']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search.messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchMessages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.messages']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['search.messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchMessagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStarsAddMutationKey() {
  return ['stars.add', '/stars.add', 'POST'] as const
}

export function getPostStarsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.add']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stars.add']['post']>[0]
      options: Parameters<(typeof client)['stars.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStarsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stars.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStarsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.add']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['stars.add']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['stars.add']['post']>[0]
          options: Parameters<(typeof client)['stars.add']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStarsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStarsListQueryKey(
  options?: Parameters<(typeof client)['stars.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stars.list', '/stars.list', keyArgs] as const
}

export function getStarsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stars.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['stars.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStarsListQueryKey>
  >({
    queryKey: getStarsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['stars.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStarsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stars.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStarsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stars.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStarsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStarsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['stars.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStarsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['stars.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStarsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStarsRemoveMutationKey() {
  return ['stars.remove', '/stars.remove', 'POST'] as const
}

export function getPostStarsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.remove']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['stars.remove']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['stars.remove']['post']>[0]
      options: Parameters<(typeof client)['stars.remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStarsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['stars.remove'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStarsRemove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.remove']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['stars.remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['stars.remove']['post']>[0]
          options: Parameters<(typeof client)['stars.remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStarsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTeamAccessLogsQueryKey(
  options: Parameters<(typeof client)['team.accessLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.accessLogs', '/team.accessLogs', keyArgs] as const
}

export function getTeamAccessLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['team.accessLogs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamAccessLogsQueryKey>
  >({
    queryKey: getTeamAccessLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['team.accessLogs'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamAccessLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamAccessLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.accessLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTeamAccessLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamAccessLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamAccessLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.accessLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTeamAccessLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamBillableInfoQueryKey(
  options: Parameters<(typeof client)['team.billableInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.billableInfo', '/team.billableInfo', keyArgs] as const
}

export function getTeamBillableInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['team.billableInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamBillableInfoQueryKey>
  >({
    queryKey: getTeamBillableInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['team.billableInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamBillableInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamBillableInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.billableInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTeamBillableInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamBillableInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamBillableInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.billableInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTeamBillableInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamInfoQueryKey(options: Parameters<(typeof client)['team.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.info', '/team.info', keyArgs] as const
}

export function getTeamInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.info']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['team.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamInfoQueryKey>
  >({
    queryKey: getTeamInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['team.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTeamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTeamInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamIntegrationLogsQueryKey(
  options: Parameters<(typeof client)['team.integrationLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.integrationLogs', '/team.integrationLogs', keyArgs] as const
}

export function getTeamIntegrationLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['team.integrationLogs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamIntegrationLogsQueryKey>
  >({
    queryKey: getTeamIntegrationLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['team.integrationLogs'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamIntegrationLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamIntegrationLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.integrationLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTeamIntegrationLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamIntegrationLogs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamIntegrationLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.integrationLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTeamIntegrationLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTeamProfileGetQueryKey(
  options: Parameters<(typeof client)['team.profile.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.profile.get', '/team.profile.get', keyArgs] as const
}

export function getTeamProfileGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['team.profile.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamProfileGetQueryKey>
  >({
    queryKey: getTeamProfileGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['team.profile.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTeamProfileGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamProfileGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.profile.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTeamProfileGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTeamProfileGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTeamProfileGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['team.profile.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTeamProfileGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsergroupsCreateMutationKey() {
  return ['usergroups.create', '/usergroups.create', 'POST'] as const
}

export function getPostUsergroupsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['usergroups.create']['post']>[0]
      options: Parameters<(typeof client)['usergroups.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsergroupsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['usergroups.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsergroupsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['usergroups.create']['post']>[0]
          options: Parameters<(typeof client)['usergroups.create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsergroupsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsergroupsDisableMutationKey() {
  return ['usergroups.disable', '/usergroups.disable', 'POST'] as const
}

export function getPostUsergroupsDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['usergroups.disable']['post']>[0]
      options: Parameters<(typeof client)['usergroups.disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsergroupsDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['usergroups.disable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsergroupsDisable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['usergroups.disable']['post']>[0]
          options: Parameters<(typeof client)['usergroups.disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsergroupsDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsergroupsEnableMutationKey() {
  return ['usergroups.enable', '/usergroups.enable', 'POST'] as const
}

export function getPostUsergroupsEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['usergroups.enable']['post']>[0]
      options: Parameters<(typeof client)['usergroups.enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsergroupsEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['usergroups.enable'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsergroupsEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['usergroups.enable']['post']>[0]
          options: Parameters<(typeof client)['usergroups.enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsergroupsEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsergroupsListQueryKey(
  options: Parameters<(typeof client)['usergroups.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usergroups.list', '/usergroups.list', keyArgs] as const
}

export function getUsergroupsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['usergroups.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsergroupsListQueryKey>
  >({
    queryKey: getUsergroupsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['usergroups.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsergroupsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsergroupsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['usergroups.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsergroupsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsergroupsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsergroupsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['usergroups.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsergroupsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsergroupsUpdateMutationKey() {
  return ['usergroups.update', '/usergroups.update', 'POST'] as const
}

export function getPostUsergroupsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['usergroups.update']['post']>[0]
      options: Parameters<(typeof client)['usergroups.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsergroupsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['usergroups.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsergroupsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['usergroups.update']['post']>[0]
          options: Parameters<(typeof client)['usergroups.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsergroupsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsergroupsUsersListQueryKey(
  options: Parameters<(typeof client)['usergroups.users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usergroups.users.list', '/usergroups.users.list', keyArgs] as const
}

export function getUsergroupsUsersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['usergroups.users.list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsergroupsUsersListQueryKey>
  >({
    queryKey: getUsergroupsUsersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['usergroups.users.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsergroupsUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsergroupsUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['usergroups.users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsergroupsUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsergroupsUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsergroupsUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['usergroups.users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsergroupsUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsergroupsUsersUpdateMutationKey() {
  return ['usergroups.users.update', '/usergroups.users.update', 'POST'] as const
}

export function getPostUsergroupsUsersUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['usergroups.users.update']['post']>[0]
      options: Parameters<(typeof client)['usergroups.users.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsergroupsUsersUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['usergroups.users.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsergroupsUsersUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['usergroups.users.update']['post']>[0]
          options: Parameters<(typeof client)['usergroups.users.update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsergroupsUsersUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersConversationsQueryKey(
  options?: Parameters<(typeof client)['users.conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.conversations', '/users.conversations', keyArgs] as const
}

export function getUsersConversationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['users.conversations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersConversationsQueryKey>
  >({
    queryKey: getUsersConversationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.conversations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersConversations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['users.conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersConversations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersConversationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['users.conversations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersConversationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersDeletePhotoMutationKey() {
  return ['users.deletePhoto', '/users.deletePhoto', 'POST'] as const
}

export function getPostUsersDeletePhotoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.deletePhoto']['post']>[0]
      options?: Parameters<(typeof client)['users.deletePhoto']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersDeletePhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.deletePhoto'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersDeletePhoto<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['users.deletePhoto']['post']>[0]
          options?: Parameters<(typeof client)['users.deletePhoto']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersDeletePhotoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersGetPresenceQueryKey(
  options: Parameters<(typeof client)['users.getPresence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.getPresence', '/users.getPresence', keyArgs] as const
}

export function getUsersGetPresenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['users.getPresence']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersGetPresenceQueryKey>
  >({
    queryKey: getUsersGetPresenceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.getPresence'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersGetPresence<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersGetPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.getPresence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersGetPresenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersGetPresence<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersGetPresenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.getPresence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersGetPresenceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdentityQueryKey(
  options?: Parameters<(typeof client)['users.identity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.identity', '/users.identity', keyArgs] as const
}

export function getUsersIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.identity']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['users.identity']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.identity']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdentityQueryKey>
  >({
    queryKey: getUsersIdentityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.identity'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.identity']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['users.identity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdentity<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.identity']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['users.identity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdentityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersInfoQueryKey(options: Parameters<(typeof client)['users.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.info', '/users.info', keyArgs] as const
}

export function getUsersInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['users.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersInfoQueryKey>
  >({
    queryKey: getUsersInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersListQueryKey(
  options?: Parameters<(typeof client)['users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.list', '/users.list', keyArgs] as const
}

export function getUsersListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['users.list']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersListQueryKey>
  >({
    queryKey: getUsersListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersList<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['users.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersLookupByEmailQueryKey(
  options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.lookupByEmail', '/users.lookupByEmail', keyArgs] as const
}

export function getUsersLookupByEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersLookupByEmailQueryKey>
  >({
    queryKey: getUsersLookupByEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.lookupByEmail'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersLookupByEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersLookupByEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersLookupByEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersLookupByEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersLookupByEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersLookupByEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersProfileGetQueryKey(
  options: Parameters<(typeof client)['users.profile.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.profile.get', '/users.profile.get', keyArgs] as const
}

export function getUsersProfileGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['users.profile.get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersProfileGetQueryKey>
  >({
    queryKey: getUsersProfileGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['users.profile.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersProfileGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersProfileGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.profile.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUsersProfileGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersProfileGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersProfileGetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['users.profile.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUsersProfileGetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersProfileSetMutationKey() {
  return ['users.profile.set', '/users.profile.set', 'POST'] as const
}

export function getPostUsersProfileSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.profile.set']['post']>[0]
      options: Parameters<(typeof client)['users.profile.set']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersProfileSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.profile.set'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersProfileSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['users.profile.set']['post']>[0]
          options: Parameters<(typeof client)['users.profile.set']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersProfileSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersSetActiveMutationKey() {
  return ['users.setActive', '/users.setActive', 'POST'] as const
}

export function getPostUsersSetActiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.setActive']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.setActive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['users.setActive']['post']>[0]
      options: Parameters<(typeof client)['users.setActive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSetActiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.setActive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSetActive<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.setActive']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.setActive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['users.setActive']['post']>[0]
          options: Parameters<(typeof client)['users.setActive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersSetActiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersSetPhotoMutationKey() {
  return ['users.setPhoto', '/users.setPhoto', 'POST'] as const
}

export function getPostUsersSetPhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.setPhoto']['post']>[0]
      options?: Parameters<(typeof client)['users.setPhoto']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSetPhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.setPhoto'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSetPhoto<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['users.setPhoto']['post']>[0]
          options?: Parameters<(typeof client)['users.setPhoto']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersSetPhotoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersSetPresenceMutationKey() {
  return ['users.setPresence', '/users.setPresence', 'POST'] as const
}

export function getPostUsersSetPresenceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.setPresence']['post']>[0]
      options: Parameters<(typeof client)['users.setPresence']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSetPresenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.setPresence'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSetPresence<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['users.setPresence']['post']>[0]
          options: Parameters<(typeof client)['users.setPresence']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersSetPresenceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getViewsOpenQueryKey(options: Parameters<(typeof client)['views.open']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.open', '/views.open', keyArgs] as const
}

export function getViewsOpenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.open']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.open']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['views.open']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewsOpenQueryKey>
  >({
    queryKey: getViewsOpenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['views.open'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useViewsOpen<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.open']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.open']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getViewsOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.open']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getViewsOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseViewsOpen<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.open']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.open']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getViewsOpenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.open']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getViewsOpenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getViewsPublishQueryKey(
  options: Parameters<(typeof client)['views.publish']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.publish', '/views.publish', keyArgs] as const
}

export function getViewsPublishQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.publish']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['views.publish']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['views.publish']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewsPublishQueryKey>
  >({
    queryKey: getViewsPublishQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['views.publish'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useViewsPublish<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.publish']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsPublishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getViewsPublishQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseViewsPublish<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.publish']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsPublishQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getViewsPublishQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getViewsPushQueryKey(options: Parameters<(typeof client)['views.push']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.push', '/views.push', keyArgs] as const
}

export function getViewsPushQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.push']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.push']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['views.push']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewsPushQueryKey>
  >({
    queryKey: getViewsPushQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['views.push'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useViewsPush<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.push']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.push']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getViewsPushQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.push']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getViewsPushQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseViewsPush<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.push']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.push']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getViewsPushQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.push']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getViewsPushQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getViewsUpdateQueryKey(
  options: Parameters<(typeof client)['views.update']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.update', '/views.update', keyArgs] as const
}

export function getViewsUpdateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.update']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.update']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['views.update']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['views.update']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewsUpdateQueryKey>
  >({
    queryKey: getViewsUpdateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['views.update'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useViewsUpdate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.update']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.update']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['views.update']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.update']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getViewsUpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseViewsUpdate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['views.update']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.update']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['views.update']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['views.update']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getViewsUpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkflowsStepCompletedQueryKey(
  options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows.stepCompleted', '/workflows.stepCompleted', keyArgs] as const
}

export function getWorkflowsStepCompletedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsStepCompletedQueryKey>
  >({
    queryKey: getWorkflowsStepCompletedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['workflows.stepCompleted'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsStepCompleted<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsStepCompletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWorkflowsStepCompletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflowsStepCompleted<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsStepCompletedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWorkflowsStepCompletedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkflowsStepFailedQueryKey(
  options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows.stepFailed', '/workflows.stepFailed', keyArgs] as const
}

export function getWorkflowsStepFailedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsStepFailedQueryKey>
  >({
    queryKey: getWorkflowsStepFailedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['workflows.stepFailed'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsStepFailed<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsStepFailedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWorkflowsStepFailedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflowsStepFailed<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsStepFailedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWorkflowsStepFailedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWorkflowsUpdateStepQueryKey(
  options: Parameters<(typeof client)['workflows.updateStep']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows.updateStep', '/workflows.updateStep', keyArgs] as const
}

export function getWorkflowsUpdateStepQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['workflows.updateStep']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsUpdateStepQueryKey>
  >({
    queryKey: getWorkflowsUpdateStepQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['workflows.updateStep'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowsUpdateStep<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsUpdateStepQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['workflows.updateStep']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWorkflowsUpdateStepQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflowsUpdateStep<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsUpdateStepQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['workflows.updateStep']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWorkflowsUpdateStepQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
