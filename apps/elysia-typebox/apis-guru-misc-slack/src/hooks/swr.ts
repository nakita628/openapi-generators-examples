import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAdminAppsApproveKey() {
  return ['admin.apps.approve', '/admin.apps.approve', 'POST'] as const
}

export function usePostAdminAppsApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.apps.approve']['post']>[0]
      options: Parameters<(typeof client)['admin.apps.approve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminAppsApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.apps.approve']['post']>[0]
        options: Parameters<(typeof client)['admin.apps.approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.apps.approve']['post']>[0]
            options: Parameters<(typeof client)['admin.apps.approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.apps.approve'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminAppsApprovedListKey(
  options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.apps.approved.list', '/admin.apps.approved.list', keyArgs] as const
}

export function useGetAdminAppsApprovedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAppsApprovedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.apps.approved.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminAppsApprovedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.apps.approved.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAppsApprovedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.approved.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.apps.approved.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminAppsRequestsListKey(
  options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.apps.requests.list', '/admin.apps.requests.list', keyArgs] as const
}

export function useGetAdminAppsRequestsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAppsRequestsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.apps.requests.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminAppsRequestsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.apps.requests.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAppsRequestsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.requests.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.apps.requests.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminAppsRestrictKey() {
  return ['admin.apps.restrict', '/admin.apps.restrict', 'POST'] as const
}

export function usePostAdminAppsRestrict<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.apps.restrict']['post']>[0]
      options: Parameters<(typeof client)['admin.apps.restrict']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminAppsRestrictKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.restrict']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.apps.restrict']['post']>[0]
        options: Parameters<(typeof client)['admin.apps.restrict']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.apps.restrict']['post']>[0]
            options: Parameters<(typeof client)['admin.apps.restrict']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.apps.restrict'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminAppsRestrictedListKey(
  options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.apps.restricted.list', '/admin.apps.restricted.list', keyArgs] as const
}

export function useGetAdminAppsRestrictedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAppsRestrictedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.apps.restricted.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminAppsRestrictedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.apps.restricted.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminAppsRestrictedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.apps.restricted.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.apps.restricted.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminConversationsArchiveKey() {
  return ['admin.conversations.archive', '/admin.conversations.archive', 'POST'] as const
}

export function usePostAdminConversationsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.archive']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.archive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.archive']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.archive']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.archive'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsConvertToPrivateKey() {
  return [
    'admin.conversations.convertToPrivate',
    '/admin.conversations.convertToPrivate',
    'POST',
  ] as const
}

export function usePostAdminConversationsConvertToPrivate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsConvertToPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.convertToPrivate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.convertToPrivate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.convertToPrivate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsCreateKey() {
  return ['admin.conversations.create', '/admin.conversations.create', 'POST'] as const
}

export function usePostAdminConversationsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.create']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.create']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.create']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.create'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsDeleteKey() {
  return ['admin.conversations.delete', '/admin.conversations.delete', 'POST'] as const
}

export function usePostAdminConversationsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.delete']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.delete']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.delete']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.delete'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsDisconnectSharedKey() {
  return [
    'admin.conversations.disconnectShared',
    '/admin.conversations.disconnectShared',
    'POST',
  ] as const
}

export function usePostAdminConversationsDisconnectShared<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsDisconnectSharedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.disconnectShared']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.disconnectShared']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.disconnectShared'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminConversationsEkmListOriginalConnectedChannelInfoKey(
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

export function useGetAdminConversationsEkmListOriginalConnectedChannelInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsEkmListOriginalConnectedChannelInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.conversations.ekm.listOriginalConnectedChannelInfo'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminConversationsEkmListOriginalConnectedChannelInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsEkmListOriginalConnectedChannelInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['admin.conversations.ekm.listOriginalConnectedChannelInfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.conversations.ekm.listOriginalConnectedChannelInfo'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminConversationsGetConversationPrefsKey(
  options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.conversations.getConversationPrefs',
    '/admin.conversations.getConversationPrefs',
    keyArgs,
  ] as const
}

export function useGetAdminConversationsGetConversationPrefs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsGetConversationPrefsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.conversations.getConversationPrefs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminConversationsGetConversationPrefs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.getConversationPrefs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsGetConversationPrefsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.getConversationPrefs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.conversations.getConversationPrefs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminConversationsGetTeamsKey(
  options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.conversations.getTeams', '/admin.conversations.getTeams', keyArgs] as const
}

export function useGetAdminConversationsGetTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsGetTeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.conversations.getTeams'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminConversationsGetTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.getTeams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsGetTeamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.getTeams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.conversations.getTeams'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminConversationsInviteKey() {
  return ['admin.conversations.invite', '/admin.conversations.invite', 'POST'] as const
}

export function usePostAdminConversationsInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.invite']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.invite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.invite']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.invite']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.invite'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsRenameKey() {
  return ['admin.conversations.rename', '/admin.conversations.rename', 'POST'] as const
}

export function usePostAdminConversationsRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.rename']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.rename']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.rename']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.rename']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.rename']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.rename']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.rename'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsRestrictAccessAddGroupKey() {
  return [
    'admin.conversations.restrictAccess.addGroup',
    '/admin.conversations.restrictAccess.addGroup',
    'POST',
  ] as const
}

export function usePostAdminConversationsRestrictAccessAddGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>[0]
      options?: Parameters<
        (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsRestrictAccessAddGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.restrictAccess.addGroup']['post']>[0]
        options?: Parameters<
          (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
            >[0]
            options?: Parameters<
              (typeof client)['admin.conversations.restrictAccess.addGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.restrictAccess.addGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminConversationsRestrictAccessListGroupsKey(
  options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.conversations.restrictAccess.listGroups',
    '/admin.conversations.restrictAccess.listGroups',
    keyArgs,
  ] as const
}

export function useGetAdminConversationsRestrictAccessListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsRestrictAccessListGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.conversations.restrictAccess.listGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminConversationsRestrictAccessListGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsRestrictAccessListGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['admin.conversations.restrictAccess.listGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.conversations.restrictAccess.listGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminConversationsRestrictAccessRemoveGroupKey() {
  return [
    'admin.conversations.restrictAccess.removeGroup',
    '/admin.conversations.restrictAccess.removeGroup',
    'POST',
  ] as const
}

export function usePostAdminConversationsRestrictAccessRemoveGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>[0]
      options?: Parameters<
        (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsRestrictAccessRemoveGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['admin.conversations.restrictAccess.removeGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
        >[0]
        options?: Parameters<
          (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
            >[0]
            options?: Parameters<
              (typeof client)['admin.conversations.restrictAccess.removeGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.restrictAccess.removeGroup'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminConversationsSearchKey(
  options: Parameters<(typeof client)['admin.conversations.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.conversations.search', '/admin.conversations.search', keyArgs] as const
}

export function useGetAdminConversationsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.conversations.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminConversationsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.conversations.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminConversationsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.conversations.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminConversationsSetConversationPrefsKey() {
  return [
    'admin.conversations.setConversationPrefs',
    '/admin.conversations.setConversationPrefs',
    'POST',
  ] as const
}

export function usePostAdminConversationsSetConversationPrefs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsSetConversationPrefsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.setConversationPrefs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.setConversationPrefs']['post']>[0]
            options: Parameters<
              (typeof client)['admin.conversations.setConversationPrefs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.setConversationPrefs'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsSetTeamsKey() {
  return ['admin.conversations.setTeams', '/admin.conversations.setTeams', 'POST'] as const
}

export function usePostAdminConversationsSetTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsSetTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.setTeams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.setTeams']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.setTeams'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminConversationsUnarchiveKey() {
  return ['admin.conversations.unarchive', '/admin.conversations.unarchive', 'POST'] as const
}

export function usePostAdminConversationsUnarchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[0]
      options: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminConversationsUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.conversations.unarchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[0]
        options: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[0]
            options: Parameters<(typeof client)['admin.conversations.unarchive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.conversations.unarchive'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminEmojiAddKey() {
  return ['admin.emoji.add', '/admin.emoji.add', 'POST'] as const
}

export function usePostAdminEmojiAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.emoji.add']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEmojiAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.emoji.add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.emoji.add']['post']>[0]
        options?: Parameters<(typeof client)['admin.emoji.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.emoji.add']['post']>[0]
            options?: Parameters<(typeof client)['admin.emoji.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.emoji.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminEmojiAddAliasKey() {
  return ['admin.emoji.addAlias', '/admin.emoji.addAlias', 'POST'] as const
}

export function usePostAdminEmojiAddAlias<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEmojiAddAliasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.emoji.addAlias']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[0]
        options?: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[0]
            options?: Parameters<(typeof client)['admin.emoji.addAlias']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.emoji.addAlias'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminEmojiListKey(
  options: Parameters<(typeof client)['admin.emoji.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.emoji.list', '/admin.emoji.list', keyArgs] as const
}

export function useGetAdminEmojiList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.emoji.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminEmojiListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.emoji.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminEmojiList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.emoji.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminEmojiListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.emoji.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.emoji.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminEmojiRemoveKey() {
  return ['admin.emoji.remove', '/admin.emoji.remove', 'POST'] as const
}

export function usePostAdminEmojiRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.emoji.remove']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEmojiRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.emoji.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.emoji.remove']['post']>[0]
        options?: Parameters<(typeof client)['admin.emoji.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.emoji.remove']['post']>[0]
            options?: Parameters<(typeof client)['admin.emoji.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.emoji.remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminEmojiRenameKey() {
  return ['admin.emoji.rename', '/admin.emoji.rename', 'POST'] as const
}

export function usePostAdminEmojiRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.emoji.rename']['post']>[0]
      options?: Parameters<(typeof client)['admin.emoji.rename']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminEmojiRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.emoji.rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.emoji.rename']['post']>[0]
        options?: Parameters<(typeof client)['admin.emoji.rename']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.emoji.rename']['post']>[0]
            options?: Parameters<(typeof client)['admin.emoji.rename']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.emoji.rename'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminInviteRequestsApproveKey() {
  return ['admin.inviteRequests.approve', '/admin.inviteRequests.approve', 'POST'] as const
}

export function usePostAdminInviteRequestsApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[0]
      options: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminInviteRequestsApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[0]
        options: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[0]
            options: Parameters<(typeof client)['admin.inviteRequests.approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.inviteRequests.approve'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminInviteRequestsApprovedListKey(
  options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'admin.inviteRequests.approved.list',
    '/admin.inviteRequests.approved.list',
    keyArgs,
  ] as const
}

export function useGetAdminInviteRequestsApprovedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminInviteRequestsApprovedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.inviteRequests.approved.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminInviteRequestsApprovedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.inviteRequests.approved.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminInviteRequestsApprovedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.approved.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['admin.inviteRequests.approved.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminInviteRequestsDeniedListKey(
  options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.inviteRequests.denied.list', '/admin.inviteRequests.denied.list', keyArgs] as const
}

export function useGetAdminInviteRequestsDeniedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminInviteRequestsDeniedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.inviteRequests.denied.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminInviteRequestsDeniedList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.inviteRequests.denied.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminInviteRequestsDeniedListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.denied.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.inviteRequests.denied.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminInviteRequestsDenyKey() {
  return ['admin.inviteRequests.deny', '/admin.inviteRequests.deny', 'POST'] as const
}

export function usePostAdminInviteRequestsDeny<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[0]
      options: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminInviteRequestsDenyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.deny']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[0]
        options: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[0]
            options: Parameters<(typeof client)['admin.inviteRequests.deny']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.inviteRequests.deny'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminInviteRequestsListKey(
  options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.inviteRequests.list', '/admin.inviteRequests.list', keyArgs] as const
}

export function useGetAdminInviteRequestsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminInviteRequestsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.inviteRequests.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminInviteRequestsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.inviteRequests.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminInviteRequestsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.inviteRequests.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.inviteRequests.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminTeamsAdminsListKey(
  options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.admins.list', '/admin.teams.admins.list', keyArgs] as const
}

export function useGetAdminTeamsAdminsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsAdminsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.admins.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminTeamsAdminsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.admins.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsAdminsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.admins.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.admins.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminTeamsCreateKey() {
  return ['admin.teams.create', '/admin.teams.create', 'POST'] as const
}

export function usePostAdminTeamsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.teams.create']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTeamsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.teams.create']['post']>[0]
        options: Parameters<(typeof client)['admin.teams.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.teams.create']['post']>[0]
            options: Parameters<(typeof client)['admin.teams.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.teams.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminTeamsListKey(
  options: Parameters<(typeof client)['admin.teams.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.list', '/admin.teams.list', keyArgs] as const
}

export function useGetAdminTeamsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminTeamsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminTeamsOwnersListKey(
  options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.owners.list', '/admin.teams.owners.list', keyArgs] as const
}

export function useGetAdminTeamsOwnersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsOwnersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.owners.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminTeamsOwnersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.owners.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsOwnersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.owners.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.owners.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminTeamsSettingsInfoKey(
  options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.teams.settings.info', '/admin.teams.settings.info', keyArgs] as const
}

export function useGetAdminTeamsSettingsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsSettingsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.settings.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminTeamsSettingsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.teams.settings.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminTeamsSettingsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.teams.settings.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminTeamsSettingsSetDefaultChannelsKey() {
  return [
    'admin.teams.settings.setDefaultChannels',
    '/admin.teams.settings.setDefaultChannels',
    'POST',
  ] as const
}

export function usePostAdminTeamsSettingsSetDefaultChannels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[0]
      options?: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTeamsSettingsSetDefaultChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[0]
        options?: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.teams.settings.setDefaultChannels']['post']>[0]
            options?: Parameters<
              (typeof client)['admin.teams.settings.setDefaultChannels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.teams.settings.setDefaultChannels'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminTeamsSettingsSetDescriptionKey() {
  return [
    'admin.teams.settings.setDescription',
    '/admin.teams.settings.setDescription',
    'POST',
  ] as const
}

export function usePostAdminTeamsSettingsSetDescription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTeamsSettingsSetDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.setDescription']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[0]
        options: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[0]
            options: Parameters<(typeof client)['admin.teams.settings.setDescription']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.teams.settings.setDescription'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminTeamsSettingsSetDiscoverabilityKey() {
  return [
    'admin.teams.settings.setDiscoverability',
    '/admin.teams.settings.setDiscoverability',
    'POST',
  ] as const
}

export function usePostAdminTeamsSettingsSetDiscoverability<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTeamsSettingsSetDiscoverabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.setDiscoverability']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[0]
        options: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.teams.settings.setDiscoverability']['post']>[0]
            options: Parameters<
              (typeof client)['admin.teams.settings.setDiscoverability']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.teams.settings.setDiscoverability'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminTeamsSettingsSetIconKey() {
  return ['admin.teams.settings.setIcon', '/admin.teams.settings.setIcon', 'POST'] as const
}

export function usePostAdminTeamsSettingsSetIcon<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[0]
      options?: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTeamsSettingsSetIconKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.setIcon']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[0]
        options?: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[0]
            options?: Parameters<(typeof client)['admin.teams.settings.setIcon']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.teams.settings.setIcon'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminTeamsSettingsSetNameKey() {
  return ['admin.teams.settings.setName', '/admin.teams.settings.setName', 'POST'] as const
}

export function usePostAdminTeamsSettingsSetName<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[0]
      options: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminTeamsSettingsSetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.teams.settings.setName']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[0]
        options: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[0]
            options: Parameters<(typeof client)['admin.teams.settings.setName']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.teams.settings.setName'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsergroupsAddChannelsKey() {
  return ['admin.usergroups.addChannels', '/admin.usergroups.addChannels', 'POST'] as const
}

export function usePostAdminUsergroupsAddChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[0]
      options: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsergroupsAddChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.usergroups.addChannels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[0]
        options: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[0]
            options: Parameters<(typeof client)['admin.usergroups.addChannels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.usergroups.addChannels'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsergroupsAddTeamsKey() {
  return ['admin.usergroups.addTeams', '/admin.usergroups.addTeams', 'POST'] as const
}

export function usePostAdminUsergroupsAddTeams<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[0]
      options: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsergroupsAddTeamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.usergroups.addTeams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[0]
        options: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[0]
            options: Parameters<(typeof client)['admin.usergroups.addTeams']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.usergroups.addTeams'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsergroupsListChannelsKey(
  options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.usergroups.listChannels', '/admin.usergroups.listChannels', keyArgs] as const
}

export function useGetAdminUsergroupsListChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsergroupsListChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.usergroups.listChannels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsergroupsListChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.usergroups.listChannels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsergroupsListChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.usergroups.listChannels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.usergroups.listChannels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminUsergroupsRemoveChannelsKey() {
  return ['admin.usergroups.removeChannels', '/admin.usergroups.removeChannels', 'POST'] as const
}

export function usePostAdminUsergroupsRemoveChannels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[0]
      options: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsergroupsRemoveChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.usergroups.removeChannels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[0]
        options: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[0]
            options: Parameters<(typeof client)['admin.usergroups.removeChannels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.usergroups.removeChannels'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersAssignKey() {
  return ['admin.users.assign', '/admin.users.assign', 'POST'] as const
}

export function usePostAdminUsersAssign<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.assign']['post']>[0]
      options: Parameters<(typeof client)['admin.users.assign']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersAssignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.assign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.assign']['post']>[0]
        options: Parameters<(typeof client)['admin.users.assign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.assign']['post']>[0]
            options: Parameters<(typeof client)['admin.users.assign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.assign'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersInviteKey() {
  return ['admin.users.invite', '/admin.users.invite', 'POST'] as const
}

export function usePostAdminUsersInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.invite']['post']>[0]
      options: Parameters<(typeof client)['admin.users.invite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.invite']['post']>[0]
        options: Parameters<(typeof client)['admin.users.invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.invite']['post']>[0]
            options: Parameters<(typeof client)['admin.users.invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.invite'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsersListKey(
  options: Parameters<(typeof client)['admin.users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin.users.list', '/admin.users.list', keyArgs] as const
}

export function useGetAdminUsersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['admin.users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['admin.users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminUsersRemoveKey() {
  return ['admin.users.remove', '/admin.users.remove', 'POST'] as const
}

export function usePostAdminUsersRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.remove']['post']>[0]
      options: Parameters<(typeof client)['admin.users.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.remove']['post']>[0]
        options: Parameters<(typeof client)['admin.users.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.remove']['post']>[0]
            options: Parameters<(typeof client)['admin.users.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersSessionInvalidateKey() {
  return ['admin.users.session.invalidate', '/admin.users.session.invalidate', 'POST'] as const
}

export function usePostAdminUsersSessionInvalidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[0]
      options: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersSessionInvalidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.session.invalidate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[0]
        options: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[0]
            options: Parameters<(typeof client)['admin.users.session.invalidate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.session.invalidate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersSessionResetKey() {
  return ['admin.users.session.reset', '/admin.users.session.reset', 'POST'] as const
}

export function usePostAdminUsersSessionReset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.session.reset']['post']>[0]
      options: Parameters<(typeof client)['admin.users.session.reset']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersSessionResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.session.reset']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.session.reset']['post']>[0]
        options: Parameters<(typeof client)['admin.users.session.reset']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.session.reset']['post']>[0]
            options: Parameters<(typeof client)['admin.users.session.reset']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.session.reset'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersSetAdminKey() {
  return ['admin.users.setAdmin', '/admin.users.setAdmin', 'POST'] as const
}

export function usePostAdminUsersSetAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.setAdmin']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setAdmin']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersSetAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.setAdmin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.setAdmin']['post']>[0]
        options: Parameters<(typeof client)['admin.users.setAdmin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.setAdmin']['post']>[0]
            options: Parameters<(typeof client)['admin.users.setAdmin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.setAdmin'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersSetExpirationKey() {
  return ['admin.users.setExpiration', '/admin.users.setExpiration', 'POST'] as const
}

export function usePostAdminUsersSetExpiration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.setExpiration']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setExpiration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersSetExpirationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.setExpiration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.setExpiration']['post']>[0]
        options: Parameters<(typeof client)['admin.users.setExpiration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.setExpiration']['post']>[0]
            options: Parameters<(typeof client)['admin.users.setExpiration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.setExpiration'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersSetOwnerKey() {
  return ['admin.users.setOwner', '/admin.users.setOwner', 'POST'] as const
}

export function usePostAdminUsersSetOwner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.setOwner']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setOwner']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersSetOwnerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.setOwner']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.setOwner']['post']>[0]
        options: Parameters<(typeof client)['admin.users.setOwner']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.setOwner']['post']>[0]
            options: Parameters<(typeof client)['admin.users.setOwner']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.setOwner'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersSetRegularKey() {
  return ['admin.users.setRegular', '/admin.users.setRegular', 'POST'] as const
}

export function usePostAdminUsersSetRegular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['admin.users.setRegular']['post']>[0]
      options: Parameters<(typeof client)['admin.users.setRegular']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersSetRegularKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['admin.users.setRegular']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['admin.users.setRegular']['post']>[0]
        options: Parameters<(typeof client)['admin.users.setRegular']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['admin.users.setRegular']['post']>[0]
            options: Parameters<(typeof client)['admin.users.setRegular']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['admin.users.setRegular'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTestKey(options?: Parameters<(typeof client)['api.test']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api.test', '/api.test', keyArgs] as const
}

export function useGetApiTest<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api.test']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api.test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api.test'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTest<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api.test']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['api.test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['api.test']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['api.test'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsEventAuthorizationsListKey(
  options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.event.authorizations.list', '/apps.event.authorizations.list', keyArgs] as const
}

export function useGetAppsEventAuthorizationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsEventAuthorizationsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.event.authorizations.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsEventAuthorizationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.event.authorizations.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsEventAuthorizationsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.event.authorizations.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.event.authorizations.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsPermissionsInfoKey(
  options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.info', '/apps.permissions.info', keyArgs] as const
}

export function useGetAppsPermissionsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsPermissionsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['apps.permissions.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsPermissionsRequestKey(
  options: Parameters<(typeof client)['apps.permissions.request']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.request', '/apps.permissions.request', keyArgs] as const
}

export function useGetAppsPermissionsRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.request']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.request'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsPermissionsRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.request']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.request']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.request'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsPermissionsResourcesListKey(
  options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.resources.list', '/apps.permissions.resources.list', keyArgs] as const
}

export function useGetAppsPermissionsResourcesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsResourcesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.resources.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsPermissionsResourcesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.resources.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsResourcesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.resources.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.resources.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsPermissionsScopesListKey(
  options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.scopes.list', '/apps.permissions.scopes.list', keyArgs] as const
}

export function useGetAppsPermissionsScopesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsScopesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.scopes.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsPermissionsScopesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.scopes.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsScopesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.scopes.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.scopes.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsPermissionsUsersListKey(
  options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.users.list', '/apps.permissions.users.list', keyArgs] as const
}

export function useGetAppsPermissionsUsersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsPermissionsUsersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.users.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsPermissionsUsersRequestKey(
  options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.permissions.users.request', '/apps.permissions.users.request', keyArgs] as const
}

export function useGetAppsPermissionsUsersRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsUsersRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.users.request'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsPermissionsUsersRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['apps.permissions.users.request']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsPermissionsUsersRequestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.permissions.users.request']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.permissions.users.request'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppsUninstallKey(
  options?: Parameters<(typeof client)['apps.uninstall']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps.uninstall', '/apps.uninstall', keyArgs] as const
}

export function useGetAppsUninstall<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['apps.uninstall']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsUninstallKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.uninstall'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppsUninstall<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['apps.uninstall']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppsUninstallKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['apps.uninstall']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['apps.uninstall'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthRevokeKey(options: Parameters<(typeof client)['auth.revoke']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['auth.revoke', '/auth.revoke', keyArgs] as const
}

export function useGetAuthRevoke<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['auth.revoke']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthRevokeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['auth.revoke'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthRevoke<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['auth.revoke']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAuthRevokeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['auth.revoke']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['auth.revoke'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAuthTestKey() {
  return ['auth.test', '/auth.test'] as const
}

export function useGetAuthTest<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.test']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['auth.test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthTestKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['auth.test'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthTest<
  TError = Exclude<Awaited<ReturnType<(typeof client)['auth.test']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['auth.test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthTestKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['auth.test']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['auth.test'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBotsInfoKey(options: Parameters<(typeof client)['bots.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bots.info', '/bots.info', keyArgs] as const
}

export function useGetBotsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bots.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['bots.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['bots.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBotsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['bots.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['bots.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBotsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['bots.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['bots.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallsAddKey() {
  return ['calls.add', '/calls.add', 'POST'] as const
}

export function usePostCallsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['calls.add']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['calls.add']['post']>[0]
      options: Parameters<(typeof client)['calls.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['calls.add']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['calls.add']['post']>[0]
        options: Parameters<(typeof client)['calls.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['calls.add']['post']>[0]
            options: Parameters<(typeof client)['calls.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['calls.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsEndKey() {
  return ['calls.end', '/calls.end', 'POST'] as const
}

export function usePostCallsEnd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.end']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['calls.end']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['calls.end']['post']>[0]
      options: Parameters<(typeof client)['calls.end']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsEndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['calls.end']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['calls.end']['post']>[0]
        options: Parameters<(typeof client)['calls.end']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['calls.end']['post']>[0]
            options: Parameters<(typeof client)['calls.end']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['calls.end'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCallsInfoKey(options: Parameters<(typeof client)['calls.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['calls.info', '/calls.info', keyArgs] as const
}

export function useGetCallsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['calls.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['calls.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCallsInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['calls.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCallsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['calls.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['calls.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCallsParticipantsAddKey() {
  return ['calls.participants.add', '/calls.participants.add', 'POST'] as const
}

export function usePostCallsParticipantsAdd<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['calls.participants.add']['post']>[0]
      options: Parameters<(typeof client)['calls.participants.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsParticipantsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['calls.participants.add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['calls.participants.add']['post']>[0]
        options: Parameters<(typeof client)['calls.participants.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['calls.participants.add']['post']>[0]
            options: Parameters<(typeof client)['calls.participants.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['calls.participants.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsParticipantsRemoveKey() {
  return ['calls.participants.remove', '/calls.participants.remove', 'POST'] as const
}

export function usePostCallsParticipantsRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['calls.participants.remove']['post']>[0]
      options: Parameters<(typeof client)['calls.participants.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsParticipantsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['calls.participants.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['calls.participants.remove']['post']>[0]
        options: Parameters<(typeof client)['calls.participants.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['calls.participants.remove']['post']>[0]
            options: Parameters<(typeof client)['calls.participants.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['calls.participants.remove'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCallsUpdateKey() {
  return ['calls.update', '/calls.update', 'POST'] as const
}

export function usePostCallsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['calls.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['calls.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['calls.update']['post']>[0]
      options: Parameters<(typeof client)['calls.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['calls.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['calls.update']['post']>[0]
        options: Parameters<(typeof client)['calls.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['calls.update']['post']>[0]
            options: Parameters<(typeof client)['calls.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['calls.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatDeleteKey() {
  return ['chat.delete', '/chat.delete', 'POST'] as const
}

export function usePostChatDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['chat.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.delete']['post']>[0]
      options?: Parameters<(typeof client)['chat.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['chat.delete']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.delete']['post']>[0]
        options?: Parameters<(typeof client)['chat.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.delete']['post']>[0]
            options?: Parameters<(typeof client)['chat.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatDeleteScheduledMessageKey() {
  return ['chat.deleteScheduledMessage', '/chat.deleteScheduledMessage', 'POST'] as const
}

export function usePostChatDeleteScheduledMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[0]
      options: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatDeleteScheduledMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.deleteScheduledMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[0]
        options: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[0]
            options: Parameters<(typeof client)['chat.deleteScheduledMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.deleteScheduledMessage'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatGetPermalinkKey(
  options: Parameters<(typeof client)['chat.getPermalink']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat.getPermalink', '/chat.getPermalink', keyArgs] as const
}

export function useGetChatGetPermalink<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['chat.getPermalink']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatGetPermalinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['chat.getPermalink'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatGetPermalink<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['chat.getPermalink']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatGetPermalinkKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.getPermalink']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['chat.getPermalink'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatMeMessageKey() {
  return ['chat.meMessage', '/chat.meMessage', 'POST'] as const
}

export function usePostChatMeMessage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.meMessage']['post']>[0]
      options?: Parameters<(typeof client)['chat.meMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatMeMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.meMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.meMessage']['post']>[0]
        options?: Parameters<(typeof client)['chat.meMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.meMessage']['post']>[0]
            options?: Parameters<(typeof client)['chat.meMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.meMessage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatPostEphemeralKey() {
  return ['chat.postEphemeral', '/chat.postEphemeral', 'POST'] as const
}

export function usePostChatPostEphemeral<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.postEphemeral']['post']>[0]
      options: Parameters<(typeof client)['chat.postEphemeral']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatPostEphemeralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.postEphemeral']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.postEphemeral']['post']>[0]
        options: Parameters<(typeof client)['chat.postEphemeral']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.postEphemeral']['post']>[0]
            options: Parameters<(typeof client)['chat.postEphemeral']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.postEphemeral'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatPostMessageKey() {
  return ['chat.postMessage', '/chat.postMessage', 'POST'] as const
}

export function usePostChatPostMessage<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.postMessage']['post']>[0]
      options: Parameters<(typeof client)['chat.postMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatPostMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.postMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.postMessage']['post']>[0]
        options: Parameters<(typeof client)['chat.postMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.postMessage']['post']>[0]
            options: Parameters<(typeof client)['chat.postMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.postMessage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatScheduleMessageKey() {
  return ['chat.scheduleMessage', '/chat.scheduleMessage', 'POST'] as const
}

export function usePostChatScheduleMessage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.scheduleMessage']['post']>[0]
      options?: Parameters<(typeof client)['chat.scheduleMessage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatScheduleMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.scheduleMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.scheduleMessage']['post']>[0]
        options?: Parameters<(typeof client)['chat.scheduleMessage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.scheduleMessage']['post']>[0]
            options?: Parameters<(typeof client)['chat.scheduleMessage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.scheduleMessage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChatScheduledMessagesListKey(
  options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat.scheduledMessages.list', '/chat.scheduledMessages.list', keyArgs] as const
}

export function useGetChatScheduledMessagesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatScheduledMessagesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['chat.scheduledMessages.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChatScheduledMessagesList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['chat.scheduledMessages.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChatScheduledMessagesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['chat.scheduledMessages.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['chat.scheduledMessages.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChatUnfurlKey() {
  return ['chat.unfurl', '/chat.unfurl', 'POST'] as const
}

export function usePostChatUnfurl<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.unfurl']['post']>[0]
      options: Parameters<(typeof client)['chat.unfurl']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatUnfurlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['chat.unfurl']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.unfurl']['post']>[0]
        options: Parameters<(typeof client)['chat.unfurl']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.unfurl']['post']>[0]
            options: Parameters<(typeof client)['chat.unfurl']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.unfurl'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatUpdateKey() {
  return ['chat.update', '/chat.update', 'POST'] as const
}

export function usePostChatUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['chat.update']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['chat.update']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['chat.update']['post']>[0]
      options: Parameters<(typeof client)['chat.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['chat.update']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['chat.update']['post']>[0]
        options: Parameters<(typeof client)['chat.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['chat.update']['post']>[0]
            options: Parameters<(typeof client)['chat.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['chat.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsArchiveKey() {
  return ['conversations.archive', '/conversations.archive', 'POST'] as const
}

export function usePostConversationsArchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.archive']['post']>[0]
      options?: Parameters<(typeof client)['conversations.archive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.archive']['post']>[0]
        options?: Parameters<(typeof client)['conversations.archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.archive']['post']>[0]
            options?: Parameters<(typeof client)['conversations.archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.archive'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsCloseKey() {
  return ['conversations.close', '/conversations.close', 'POST'] as const
}

export function usePostConversationsClose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.close']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.close']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.close']['post']>[0]
      options?: Parameters<(typeof client)['conversations.close']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCloseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.close']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.close']['post']>[0]
        options?: Parameters<(typeof client)['conversations.close']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.close']['post']>[0]
            options?: Parameters<(typeof client)['conversations.close']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.close'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsCreateKey() {
  return ['conversations.create', '/conversations.create', 'POST'] as const
}

export function usePostConversationsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.create']['post']>[0]
      options?: Parameters<(typeof client)['conversations.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.create']['post']>[0]
        options?: Parameters<(typeof client)['conversations.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.create']['post']>[0]
            options?: Parameters<(typeof client)['conversations.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsHistoryKey(
  options?: Parameters<(typeof client)['conversations.history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.history', '/conversations.history', keyArgs] as const
}

export function useGetConversationsHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsHistory<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.history']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.history']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.history'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConversationsInfoKey(
  options?: Parameters<(typeof client)['conversations.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.info', '/conversations.info', keyArgs] as const
}

export function useGetConversationsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.info']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsInviteKey() {
  return ['conversations.invite', '/conversations.invite', 'POST'] as const
}

export function usePostConversationsInvite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.invite']['post']>[0]
      options?: Parameters<(typeof client)['conversations.invite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.invite']['post']>[0]
        options?: Parameters<(typeof client)['conversations.invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.invite']['post']>[0]
            options?: Parameters<(typeof client)['conversations.invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.invite'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsJoinKey() {
  return ['conversations.join', '/conversations.join', 'POST'] as const
}

export function usePostConversationsJoin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.join']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.join']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.join']['post']>[0]
      options?: Parameters<(typeof client)['conversations.join']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsJoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.join']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.join']['post']>[0]
        options?: Parameters<(typeof client)['conversations.join']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.join']['post']>[0]
            options?: Parameters<(typeof client)['conversations.join']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.join'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsKickKey() {
  return ['conversations.kick', '/conversations.kick', 'POST'] as const
}

export function usePostConversationsKick<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.kick']['post']>[0]
      options?: Parameters<(typeof client)['conversations.kick']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsKickKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.kick']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.kick']['post']>[0]
        options?: Parameters<(typeof client)['conversations.kick']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.kick']['post']>[0]
            options?: Parameters<(typeof client)['conversations.kick']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.kick'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsLeaveKey() {
  return ['conversations.leave', '/conversations.leave', 'POST'] as const
}

export function usePostConversationsLeave<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.leave']['post']>[0]
      options?: Parameters<(typeof client)['conversations.leave']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.leave']['post']>[0]
        options?: Parameters<(typeof client)['conversations.leave']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.leave']['post']>[0]
            options?: Parameters<(typeof client)['conversations.leave']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.leave'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsListKey(
  options?: Parameters<(typeof client)['conversations.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.list', '/conversations.list', keyArgs] as const
}

export function useGetConversationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.list']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsMarkKey() {
  return ['conversations.mark', '/conversations.mark', 'POST'] as const
}

export function usePostConversationsMark<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.mark']['post']>[0]
      options?: Parameters<(typeof client)['conversations.mark']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsMarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.mark']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.mark']['post']>[0]
        options?: Parameters<(typeof client)['conversations.mark']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.mark']['post']>[0]
            options?: Parameters<(typeof client)['conversations.mark']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.mark'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsMembersKey(
  options?: Parameters<(typeof client)['conversations.members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.members', '/conversations.members', keyArgs] as const
}

export function useGetConversationsMembers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.members']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.members'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsMembers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.members']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.members']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.members'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsOpenKey() {
  return ['conversations.open', '/conversations.open', 'POST'] as const
}

export function usePostConversationsOpen<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.open']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.open']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.open']['post']>[0]
      options?: Parameters<(typeof client)['conversations.open']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsOpenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.open']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.open']['post']>[0]
        options?: Parameters<(typeof client)['conversations.open']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.open']['post']>[0]
            options?: Parameters<(typeof client)['conversations.open']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.open'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsRenameKey() {
  return ['conversations.rename', '/conversations.rename', 'POST'] as const
}

export function usePostConversationsRename<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.rename']['post']>[0]
      options?: Parameters<(typeof client)['conversations.rename']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsRenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.rename']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.rename']['post']>[0]
        options?: Parameters<(typeof client)['conversations.rename']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.rename']['post']>[0]
            options?: Parameters<(typeof client)['conversations.rename']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.rename'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConversationsRepliesKey(
  options?: Parameters<(typeof client)['conversations.replies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['conversations.replies', '/conversations.replies', keyArgs] as const
}

export function useGetConversationsReplies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.replies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsRepliesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.replies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConversationsReplies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['conversations.replies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConversationsRepliesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.replies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['conversations.replies'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConversationsSetPurposeKey() {
  return ['conversations.setPurpose', '/conversations.setPurpose', 'POST'] as const
}

export function usePostConversationsSetPurpose<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.setPurpose']['post']>[0]
      options?: Parameters<(typeof client)['conversations.setPurpose']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsSetPurposeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.setPurpose']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.setPurpose']['post']>[0]
        options?: Parameters<(typeof client)['conversations.setPurpose']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.setPurpose']['post']>[0]
            options?: Parameters<(typeof client)['conversations.setPurpose']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.setPurpose'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsSetTopicKey() {
  return ['conversations.setTopic', '/conversations.setTopic', 'POST'] as const
}

export function usePostConversationsSetTopic<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.setTopic']['post']>[0]
      options?: Parameters<(typeof client)['conversations.setTopic']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsSetTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.setTopic']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.setTopic']['post']>[0]
        options?: Parameters<(typeof client)['conversations.setTopic']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.setTopic']['post']>[0]
            options?: Parameters<(typeof client)['conversations.setTopic']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.setTopic'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConversationsUnarchiveKey() {
  return ['conversations.unarchive', '/conversations.unarchive', 'POST'] as const
}

export function usePostConversationsUnarchive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['conversations.unarchive']['post']>[0]
      options?: Parameters<(typeof client)['conversations.unarchive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConversationsUnarchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['conversations.unarchive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['conversations.unarchive']['post']>[0]
        options?: Parameters<(typeof client)['conversations.unarchive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['conversations.unarchive']['post']>[0]
            options?: Parameters<(typeof client)['conversations.unarchive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['conversations.unarchive'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDialogOpenKey(options: Parameters<(typeof client)['dialog.open']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dialog.open', '/dialog.open', keyArgs] as const
}

export function useGetDialogOpen<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['dialog.open']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDialogOpenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dialog.open'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDialogOpen<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['dialog.open']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDialogOpenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['dialog.open']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dialog.open'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDndEndDndKey() {
  return ['dnd.endDnd', '/dnd.endDnd', 'POST'] as const
}

export function usePostDndEndDnd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['dnd.endDnd']['post']>[0]
      options: Parameters<(typeof client)['dnd.endDnd']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDndEndDndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['dnd.endDnd']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['dnd.endDnd']['post']>[0]
        options: Parameters<(typeof client)['dnd.endDnd']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['dnd.endDnd']['post']>[0]
            options: Parameters<(typeof client)['dnd.endDnd']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dnd.endDnd'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDndEndSnoozeKey() {
  return ['dnd.endSnooze', '/dnd.endSnooze', 'POST'] as const
}

export function usePostDndEndSnooze<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['dnd.endSnooze']['post']>[0]
      options: Parameters<(typeof client)['dnd.endSnooze']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDndEndSnoozeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dnd.endSnooze']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['dnd.endSnooze']['post']>[0]
        options: Parameters<(typeof client)['dnd.endSnooze']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['dnd.endSnooze']['post']>[0]
            options: Parameters<(typeof client)['dnd.endSnooze']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dnd.endSnooze'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDndInfoKey(options?: Parameters<(typeof client)['dnd.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dnd.info', '/dnd.info', keyArgs] as const
}

export function useGetDndInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dnd.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDndInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dnd.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDndInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dnd.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDndInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['dnd.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dnd.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDndSetSnoozeKey() {
  return ['dnd.setSnooze', '/dnd.setSnooze', 'POST'] as const
}

export function usePostDndSetSnooze<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['dnd.setSnooze']['post']>[0]
      options?: Parameters<(typeof client)['dnd.setSnooze']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDndSetSnoozeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['dnd.setSnooze']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['dnd.setSnooze']['post']>[0]
        options?: Parameters<(typeof client)['dnd.setSnooze']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['dnd.setSnooze']['post']>[0]
            options?: Parameters<(typeof client)['dnd.setSnooze']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['dnd.setSnooze'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDndTeamInfoKey(
  options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dnd.teamInfo', '/dnd.teamInfo', keyArgs] as const
}

export function useGetDndTeamInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDndTeamInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dnd.teamInfo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDndTeamInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['dnd.teamInfo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDndTeamInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['dnd.teamInfo']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dnd.teamInfo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEmojiListKey(options: Parameters<(typeof client)['emoji.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['emoji.list', '/emoji.list', keyArgs] as const
}

export function useGetEmojiList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['emoji.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmojiListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['emoji.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEmojiList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['emoji.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEmojiListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['emoji.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['emoji.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesCommentsDeleteKey() {
  return ['files.comments.delete', '/files.comments.delete', 'POST'] as const
}

export function usePostFilesCommentsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.comments.delete']['post']>[0]
      options?: Parameters<(typeof client)['files.comments.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesCommentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.comments.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.comments.delete']['post']>[0]
        options?: Parameters<(typeof client)['files.comments.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.comments.delete']['post']>[0]
            options?: Parameters<(typeof client)['files.comments.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.comments.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesDeleteKey() {
  return ['files.delete', '/files.delete', 'POST'] as const
}

export function usePostFilesDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['files.delete']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.delete']['post']>[0]
      options?: Parameters<(typeof client)['files.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.delete']['post']>[0]
        options?: Parameters<(typeof client)['files.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.delete']['post']>[0]
            options?: Parameters<(typeof client)['files.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesInfoKey(options?: Parameters<(typeof client)['files.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.info', '/files.info', keyArgs] as const
}

export function useGetFilesInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['files.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesListKey(options?: Parameters<(typeof client)['files.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.list', '/files.list', keyArgs] as const
}

export function useGetFilesList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['files.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesRemoteAddKey() {
  return ['files.remote.add', '/files.remote.add', 'POST'] as const
}

export function usePostFilesRemoteAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.remote.add']['post']>[0]
      options?: Parameters<(typeof client)['files.remote.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesRemoteAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.remote.add']['post']>[0]
        options?: Parameters<(typeof client)['files.remote.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.remote.add']['post']>[0]
            options?: Parameters<(typeof client)['files.remote.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.remote.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesRemoteInfoKey(
  options?: Parameters<(typeof client)['files.remote.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.remote.info', '/files.remote.info', keyArgs] as const
}

export function useGetFilesRemoteInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.remote.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesRemoteInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.remote.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesRemoteInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.remote.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesRemoteInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.remote.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilesRemoteListKey(
  options?: Parameters<(typeof client)['files.remote.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.remote.list', '/files.remote.list', keyArgs] as const
}

export function useGetFilesRemoteList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.remote.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesRemoteListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.remote.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesRemoteList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.remote.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesRemoteListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.remote.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesRemoteRemoveKey() {
  return ['files.remote.remove', '/files.remote.remove', 'POST'] as const
}

export function usePostFilesRemoteRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.remote.remove']['post']>[0]
      options?: Parameters<(typeof client)['files.remote.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesRemoteRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.remote.remove']['post']>[0]
        options?: Parameters<(typeof client)['files.remote.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.remote.remove']['post']>[0]
            options?: Parameters<(typeof client)['files.remote.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.remote.remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilesRemoteShareKey(
  options?: Parameters<(typeof client)['files.remote.share']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files.remote.share', '/files.remote.share', keyArgs] as const
}

export function useGetFilesRemoteShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.remote.share']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesRemoteShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.remote.share'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilesRemoteShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['files.remote.share']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilesRemoteShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.share']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['files.remote.share'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilesRemoteUpdateKey() {
  return ['files.remote.update', '/files.remote.update', 'POST'] as const
}

export function usePostFilesRemoteUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.remote.update']['post']>[0]
      options?: Parameters<(typeof client)['files.remote.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesRemoteUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.remote.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.remote.update']['post']>[0]
        options?: Parameters<(typeof client)['files.remote.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.remote.update']['post']>[0]
            options?: Parameters<(typeof client)['files.remote.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.remote.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesRevokePublicURLKey() {
  return ['files.revokePublicURL', '/files.revokePublicURL', 'POST'] as const
}

export function usePostFilesRevokePublicURL<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.revokePublicURL']['post']>[0]
      options?: Parameters<(typeof client)['files.revokePublicURL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesRevokePublicURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.revokePublicURL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.revokePublicURL']['post']>[0]
        options?: Parameters<(typeof client)['files.revokePublicURL']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.revokePublicURL']['post']>[0]
            options?: Parameters<(typeof client)['files.revokePublicURL']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.revokePublicURL'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesSharedPublicURLKey() {
  return ['files.sharedPublicURL', '/files.sharedPublicURL', 'POST'] as const
}

export function usePostFilesSharedPublicURL<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.sharedPublicURL']['post']>[0]
      options?: Parameters<(typeof client)['files.sharedPublicURL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesSharedPublicURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.sharedPublicURL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.sharedPublicURL']['post']>[0]
        options?: Parameters<(typeof client)['files.sharedPublicURL']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.sharedPublicURL']['post']>[0]
            options?: Parameters<(typeof client)['files.sharedPublicURL']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.sharedPublicURL'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilesUploadKey() {
  return ['files.upload', '/files.upload', 'POST'] as const
}

export function usePostFilesUpload<
  TError = Exclude<Awaited<ReturnType<(typeof client)['files.upload']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['files.upload']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['files.upload']['post']>[0]
      options?: Parameters<(typeof client)['files.upload']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilesUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['files.upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['files.upload']['post']>[0]
        options?: Parameters<(typeof client)['files.upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['files.upload']['post']>[0]
            options?: Parameters<(typeof client)['files.upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['files.upload'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMigrationExchangeKey(
  options: Parameters<(typeof client)['migration.exchange']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['migration.exchange', '/migration.exchange', keyArgs] as const
}

export function useGetMigrationExchange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['migration.exchange']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMigrationExchangeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['migration.exchange'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMigrationExchange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['migration.exchange']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMigrationExchangeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['migration.exchange']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['migration.exchange'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauthAccessKey(
  options?: Parameters<(typeof client)['oauth.access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth.access', '/oauth.access', keyArgs] as const
}

export function useGetOauthAccess<
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['oauth.access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['oauth.access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthAccess<
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['oauth.access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['oauth.access']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['oauth.access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauthTokenKey(
  options?: Parameters<(typeof client)['oauth.token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth.token', '/oauth.token', keyArgs] as const
}

export function useGetOauthToken<
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['oauth.token']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthTokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['oauth.token'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthToken<
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['oauth.token']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthTokenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['oauth.token']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['oauth.token'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauthV2AccessKey(
  options: Parameters<(typeof client)['oauth.v2.access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth.v2.access', '/oauth.v2.access', keyArgs] as const
}

export function useGetOauthV2Access<
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['oauth.v2.access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthV2AccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['oauth.v2.access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthV2Access<
  TError = Exclude<Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['oauth.v2.access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthV2AccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['oauth.v2.access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['oauth.v2.access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPinsAddKey() {
  return ['pins.add', '/pins.add', 'POST'] as const
}

export function usePostPinsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.add']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.add']['post']>[0]
      options: Parameters<(typeof client)['pins.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.add']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.add']['post']>[0]
        options: Parameters<(typeof client)['pins.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.add']['post']>[0]
            options: Parameters<(typeof client)['pins.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPinsListKey(options: Parameters<(typeof client)['pins.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pins.list', '/pins.list', keyArgs] as const
}

export function useGetPinsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['pins.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['pins.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPinsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['pins.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPinsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['pins.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['pins.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPinsRemoveKey() {
  return ['pins.remove', '/pins.remove', 'POST'] as const
}

export function usePostPinsRemove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['pins.remove']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['pins.remove']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['pins.remove']['post']>[0]
      options: Parameters<(typeof client)['pins.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPinsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['pins.remove']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['pins.remove']['post']>[0]
        options: Parameters<(typeof client)['pins.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['pins.remove']['post']>[0]
            options: Parameters<(typeof client)['pins.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['pins.remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReactionsAddKey() {
  return ['reactions.add', '/reactions.add', 'POST'] as const
}

export function usePostReactionsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reactions.add']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reactions.add']['post']>[0]
      options: Parameters<(typeof client)['reactions.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReactionsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reactions.add']['post']>[0]
        options: Parameters<(typeof client)['reactions.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reactions.add']['post']>[0]
            options: Parameters<(typeof client)['reactions.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reactions.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReactionsGetKey(
  options: Parameters<(typeof client)['reactions.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reactions.get', '/reactions.get', keyArgs] as const
}

export function useGetReactionsGet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['reactions.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReactionsGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reactions.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReactionsGet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reactions.get']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['reactions.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReactionsGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reactions.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReactionsListKey(
  options: Parameters<(typeof client)['reactions.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reactions.list', '/reactions.list', keyArgs] as const
}

export function useGetReactionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['reactions.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReactionsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reactions.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReactionsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reactions.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['reactions.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReactionsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reactions.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReactionsRemoveKey() {
  return ['reactions.remove', '/reactions.remove', 'POST'] as const
}

export function usePostReactionsRemove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reactions.remove']['post']>[0]
      options: Parameters<(typeof client)['reactions.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReactionsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reactions.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reactions.remove']['post']>[0]
        options: Parameters<(typeof client)['reactions.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reactions.remove']['post']>[0]
            options: Parameters<(typeof client)['reactions.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reactions.remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemindersAddKey() {
  return ['reminders.add', '/reminders.add', 'POST'] as const
}

export function usePostRemindersAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reminders.add']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reminders.add']['post']>[0]
      options: Parameters<(typeof client)['reminders.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemindersAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reminders.add']['post']>[0]
        options: Parameters<(typeof client)['reminders.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reminders.add']['post']>[0]
            options: Parameters<(typeof client)['reminders.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reminders.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemindersCompleteKey() {
  return ['reminders.complete', '/reminders.complete', 'POST'] as const
}

export function usePostRemindersComplete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reminders.complete']['post']>[0]
      options?: Parameters<(typeof client)['reminders.complete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemindersCompleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.complete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reminders.complete']['post']>[0]
        options?: Parameters<(typeof client)['reminders.complete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reminders.complete']['post']>[0]
            options?: Parameters<(typeof client)['reminders.complete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reminders.complete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRemindersDeleteKey() {
  return ['reminders.delete', '/reminders.delete', 'POST'] as const
}

export function usePostRemindersDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['reminders.delete']['post']>[0]
      options?: Parameters<(typeof client)['reminders.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRemindersDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['reminders.delete']['post']>[0]
        options?: Parameters<(typeof client)['reminders.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['reminders.delete']['post']>[0]
            options?: Parameters<(typeof client)['reminders.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['reminders.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRemindersInfoKey(
  options?: Parameters<(typeof client)['reminders.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reminders.info', '/reminders.info', keyArgs] as const
}

export function useGetRemindersInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['reminders.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemindersInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reminders.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRemindersInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reminders.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['reminders.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemindersInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reminders.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRemindersListKey(
  options?: Parameters<(typeof client)['reminders.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reminders.list', '/reminders.list', keyArgs] as const
}

export function useGetRemindersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['reminders.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemindersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reminders.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRemindersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['reminders.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['reminders.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRemindersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['reminders.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['reminders.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRtmConnectKey(options: Parameters<(typeof client)['rtm.connect']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rtm.connect', '/rtm.connect', keyArgs] as const
}

export function useGetRtmConnect<
  TError = Exclude<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['rtm.connect']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRtmConnectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['rtm.connect'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRtmConnect<
  TError = Exclude<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['rtm.connect']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRtmConnectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['rtm.connect']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['rtm.connect'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchMessagesKey(
  options: Parameters<(typeof client)['search.messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search.messages', '/search.messages', keyArgs] as const
}

export function useGetSearchMessages<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.messages']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['search.messages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['search.messages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchMessages<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.messages']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['search.messages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['search.messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['search.messages'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStarsAddKey() {
  return ['stars.add', '/stars.add', 'POST'] as const
}

export function usePostStarsAdd<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.add']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.add']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stars.add']['post']>[0]
      options: Parameters<(typeof client)['stars.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStarsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['stars.add']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stars.add']['post']>[0]
        options: Parameters<(typeof client)['stars.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stars.add']['post']>[0]
            options: Parameters<(typeof client)['stars.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stars.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStarsListKey(options?: Parameters<(typeof client)['stars.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stars.list', '/stars.list', keyArgs] as const
}

export function useGetStarsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['stars.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStarsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['stars.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStarsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['stars.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStarsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['stars.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['stars.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStarsRemoveKey() {
  return ['stars.remove', '/stars.remove', 'POST'] as const
}

export function usePostStarsRemove<
  TError = Exclude<Awaited<ReturnType<(typeof client)['stars.remove']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['stars.remove']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['stars.remove']['post']>[0]
      options: Parameters<(typeof client)['stars.remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStarsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['stars.remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['stars.remove']['post']>[0]
        options: Parameters<(typeof client)['stars.remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['stars.remove']['post']>[0]
            options: Parameters<(typeof client)['stars.remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['stars.remove'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTeamAccessLogsKey(
  options: Parameters<(typeof client)['team.accessLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.accessLogs', '/team.accessLogs', keyArgs] as const
}

export function useGetTeamAccessLogs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.accessLogs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamAccessLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.accessLogs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamAccessLogs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.accessLogs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamAccessLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['team.accessLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.accessLogs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamBillableInfoKey(
  options: Parameters<(typeof client)['team.billableInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.billableInfo', '/team.billableInfo', keyArgs] as const
}

export function useGetTeamBillableInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.billableInfo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamBillableInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.billableInfo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamBillableInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.billableInfo']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamBillableInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['team.billableInfo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.billableInfo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamInfoKey(options: Parameters<(typeof client)['team.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.info', '/team.info', keyArgs] as const
}

export function useGetTeamInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['team.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamIntegrationLogsKey(
  options: Parameters<(typeof client)['team.integrationLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.integrationLogs', '/team.integrationLogs', keyArgs] as const
}

export function useGetTeamIntegrationLogs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.integrationLogs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamIntegrationLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.integrationLogs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamIntegrationLogs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.integrationLogs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamIntegrationLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['team.integrationLogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.integrationLogs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTeamProfileGetKey(
  options: Parameters<(typeof client)['team.profile.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['team.profile.get', '/team.profile.get', keyArgs] as const
}

export function useGetTeamProfileGet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.profile.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamProfileGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.profile.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTeamProfileGet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['team.profile.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTeamProfileGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['team.profile.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['team.profile.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsergroupsCreateKey() {
  return ['usergroups.create', '/usergroups.create', 'POST'] as const
}

export function usePostUsergroupsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['usergroups.create']['post']>[0]
      options: Parameters<(typeof client)['usergroups.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsergroupsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['usergroups.create']['post']>[0]
        options: Parameters<(typeof client)['usergroups.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['usergroups.create']['post']>[0]
            options: Parameters<(typeof client)['usergroups.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['usergroups.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsergroupsDisableKey() {
  return ['usergroups.disable', '/usergroups.disable', 'POST'] as const
}

export function usePostUsergroupsDisable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['usergroups.disable']['post']>[0]
      options: Parameters<(typeof client)['usergroups.disable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsergroupsDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.disable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['usergroups.disable']['post']>[0]
        options: Parameters<(typeof client)['usergroups.disable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['usergroups.disable']['post']>[0]
            options: Parameters<(typeof client)['usergroups.disable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['usergroups.disable'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsergroupsEnableKey() {
  return ['usergroups.enable', '/usergroups.enable', 'POST'] as const
}

export function usePostUsergroupsEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['usergroups.enable']['post']>[0]
      options: Parameters<(typeof client)['usergroups.enable']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsergroupsEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.enable']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['usergroups.enable']['post']>[0]
        options: Parameters<(typeof client)['usergroups.enable']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['usergroups.enable']['post']>[0]
            options: Parameters<(typeof client)['usergroups.enable']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['usergroups.enable'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsergroupsListKey(
  options: Parameters<(typeof client)['usergroups.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usergroups.list', '/usergroups.list', keyArgs] as const
}

export function useGetUsergroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['usergroups.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsergroupsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usergroups.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsergroupsList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['usergroups.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsergroupsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usergroups.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsergroupsUpdateKey() {
  return ['usergroups.update', '/usergroups.update', 'POST'] as const
}

export function usePostUsergroupsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['usergroups.update']['post']>[0]
      options: Parameters<(typeof client)['usergroups.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsergroupsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['usergroups.update']['post']>[0]
        options: Parameters<(typeof client)['usergroups.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['usergroups.update']['post']>[0]
            options: Parameters<(typeof client)['usergroups.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['usergroups.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsergroupsUsersListKey(
  options: Parameters<(typeof client)['usergroups.users.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['usergroups.users.list', '/usergroups.users.list', keyArgs] as const
}

export function useGetUsergroupsUsersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['usergroups.users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsergroupsUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usergroups.users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsergroupsUsersList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['usergroups.users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsergroupsUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.users.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['usergroups.users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsergroupsUsersUpdateKey() {
  return ['usergroups.users.update', '/usergroups.users.update', 'POST'] as const
}

export function usePostUsergroupsUsersUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['usergroups.users.update']['post']>[0]
      options: Parameters<(typeof client)['usergroups.users.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsergroupsUsersUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['usergroups.users.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['usergroups.users.update']['post']>[0]
        options: Parameters<(typeof client)['usergroups.users.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['usergroups.users.update']['post']>[0]
            options: Parameters<(typeof client)['usergroups.users.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['usergroups.users.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersConversationsKey(
  options?: Parameters<(typeof client)['users.conversations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.conversations', '/users.conversations', keyArgs] as const
}

export function useGetUsersConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['users.conversations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.conversations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersConversations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.conversations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['users.conversations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['users.conversations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.conversations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersDeletePhotoKey() {
  return ['users.deletePhoto', '/users.deletePhoto', 'POST'] as const
}

export function usePostUsersDeletePhoto<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.deletePhoto']['post']>[0]
      options?: Parameters<(typeof client)['users.deletePhoto']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersDeletePhotoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.deletePhoto']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.deletePhoto']['post']>[0]
        options?: Parameters<(typeof client)['users.deletePhoto']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.deletePhoto']['post']>[0]
            options?: Parameters<(typeof client)['users.deletePhoto']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.deletePhoto'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersGetPresenceKey(
  options: Parameters<(typeof client)['users.getPresence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.getPresence', '/users.getPresence', keyArgs] as const
}

export function useGetUsersGetPresence<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.getPresence']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersGetPresenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.getPresence'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersGetPresence<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.getPresence']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersGetPresenceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['users.getPresence']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.getPresence'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdentityKey(
  options?: Parameters<(typeof client)['users.identity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.identity', '/users.identity', keyArgs] as const
}

export function useGetUsersIdentity<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.identity']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.identity']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['users.identity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.identity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdentity<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.identity']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.identity']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['users.identity']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdentityKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['users.identity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.identity'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersInfoKey(options: Parameters<(typeof client)['users.info']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.info', '/users.info', keyArgs] as const
}

export function useGetUsersInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.info']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['users.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersListKey(options?: Parameters<(typeof client)['users.list']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.list', '/users.list', keyArgs] as const
}

export function useGetUsersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersList<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.list']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['users.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['users.list']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersLookupByEmailKey(
  options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.lookupByEmail', '/users.lookupByEmail', keyArgs] as const
}

export function useGetUsersLookupByEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersLookupByEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.lookupByEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersLookupByEmail<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.lookupByEmail']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersLookupByEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['users.lookupByEmail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.lookupByEmail'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersProfileGetKey(
  options: Parameters<(typeof client)['users.profile.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users.profile.get', '/users.profile.get', keyArgs] as const
}

export function useGetUsersProfileGet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.profile.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersProfileGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.profile.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersProfileGet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['users.profile.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersProfileGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['users.profile.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['users.profile.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersProfileSetKey() {
  return ['users.profile.set', '/users.profile.set', 'POST'] as const
}

export function usePostUsersProfileSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.profile.set']['post']>[0]
      options: Parameters<(typeof client)['users.profile.set']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersProfileSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.profile.set']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.profile.set']['post']>[0]
        options: Parameters<(typeof client)['users.profile.set']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.profile.set']['post']>[0]
            options: Parameters<(typeof client)['users.profile.set']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.profile.set'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersSetActiveKey() {
  return ['users.setActive', '/users.setActive', 'POST'] as const
}

export function usePostUsersSetActive<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.setActive']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.setActive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['users.setActive']['post']>[0]
      options: Parameters<(typeof client)['users.setActive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersSetActiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.setActive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['users.setActive']['post']>[0]
        options: Parameters<(typeof client)['users.setActive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['users.setActive']['post']>[0]
            options: Parameters<(typeof client)['users.setActive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.setActive'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersSetPhotoKey() {
  return ['users.setPhoto', '/users.setPhoto', 'POST'] as const
}

export function usePostUsersSetPhoto<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.setPhoto']['post']>[0]
      options?: Parameters<(typeof client)['users.setPhoto']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersSetPhotoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.setPhoto']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.setPhoto']['post']>[0]
        options?: Parameters<(typeof client)['users.setPhoto']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.setPhoto']['post']>[0]
            options?: Parameters<(typeof client)['users.setPhoto']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.setPhoto'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersSetPresenceKey() {
  return ['users.setPresence', '/users.setPresence', 'POST'] as const
}

export function usePostUsersSetPresence<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.setPresence']['post']>[0]
      options: Parameters<(typeof client)['users.setPresence']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersSetPresenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['users.setPresence']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.setPresence']['post']>[0]
        options: Parameters<(typeof client)['users.setPresence']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.setPresence']['post']>[0]
            options: Parameters<(typeof client)['users.setPresence']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.setPresence'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetViewsOpenKey(options: Parameters<(typeof client)['views.open']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.open', '/views.open', keyArgs] as const
}

export function useGetViewsOpen<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.open']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.open']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsOpenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.open'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetViewsOpen<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.open']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.open']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsOpenKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['views.open']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.open'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetViewsPublishKey(
  options: Parameters<(typeof client)['views.publish']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.publish', '/views.publish', keyArgs] as const
}

export function useGetViewsPublish<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.publish']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.publish']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.publish']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsPublishKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.publish'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetViewsPublish<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.publish']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.publish']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.publish']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsPublishKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['views.publish']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.publish'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetViewsPushKey(options: Parameters<(typeof client)['views.push']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.push', '/views.push', keyArgs] as const
}

export function useGetViewsPush<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.push']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.push']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsPushKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.push'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetViewsPush<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.push']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.push']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsPushKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['views.push']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.push'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetViewsUpdateKey(
  options: Parameters<(typeof client)['views.update']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['views.update', '/views.update', keyArgs] as const
}

export function useGetViewsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.update']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.update']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.update']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsUpdateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['views.update']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.update'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetViewsUpdate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['views.update']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['views.update']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['views.update']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetViewsUpdateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['views.update']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['views.update'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkflowsStepCompletedKey(
  options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows.stepCompleted', '/workflows.stepCompleted', keyArgs] as const
}

export function useGetWorkflowsStepCompleted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsStepCompletedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['workflows.stepCompleted'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowsStepCompleted<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['workflows.stepCompleted']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsStepCompletedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['workflows.stepCompleted']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['workflows.stepCompleted'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkflowsStepFailedKey(
  options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows.stepFailed', '/workflows.stepFailed', keyArgs] as const
}

export function useGetWorkflowsStepFailed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsStepFailedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['workflows.stepFailed'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowsStepFailed<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['workflows.stepFailed']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsStepFailedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['workflows.stepFailed']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['workflows.stepFailed'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWorkflowsUpdateStepKey(
  options: Parameters<(typeof client)['workflows.updateStep']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows.updateStep', '/workflows.updateStep', keyArgs] as const
}

export function useGetWorkflowsUpdateStep<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['workflows.updateStep']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsUpdateStepKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['workflows.updateStep'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowsUpdateStep<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['workflows.updateStep']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsUpdateStepKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['workflows.updateStep']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['workflows.updateStep'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
