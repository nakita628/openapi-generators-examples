import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCallPhoneNumberAuthKey() {
  return ['call_phone_number_auth'] as const
}

export function getCheckForUpdateKey() {
  return ['check_for_update'] as const
}

export function getCheckWaitlistStatusKey() {
  return ['check_waitlist_status'] as const
}

export function getCompletePhoneNumberAuthKey() {
  return ['complete_phone_number_auth'] as const
}

export function getCreateChannelKey() {
  return ['create_channel'] as const
}

export function getFollowKey() {
  return ['follow'] as const
}

export function getGetActionableNotificationsKey() {
  return ['get_actionable_notifications'] as const
}

export function getGetAllTopicsKey() {
  return ['get_all_topics'] as const
}

export function getGetChannelsKey() {
  return ['get_channels'] as const
}

export function getGetClubKey() {
  return ['get_club'] as const
}

export function getGetClubsForTopicKey() {
  return ['get_clubs_for_topic'] as const
}

export function getGetCreateChannelTargetsKey() {
  return ['get_create_channel_targets'] as const
}

export function getGetEventsKey() {
  return ['get_events'] as const
}

export function getGetFollowingKey() {
  return ['get_following'] as const
}

export function getGetNotificationsKey() {
  return ['get_notifications'] as const
}

export function getGetOnlineFriendsKey() {
  return ['get_online_friends'] as const
}

export function getGetProfileKey() {
  return ['get_profile'] as const
}

export function getGetReleaseNotesKey() {
  return ['get_release_notes'] as const
}

export function getGetSettingsKey() {
  return ['get_settings'] as const
}

export function getGetSuggestedClubInvitesKey() {
  return ['get_suggested_club_invites'] as const
}

export function getGetSuggestedFollowsAllKey() {
  return ['get_suggested_follows_all'] as const
}

export function getGetSuggestedFollowsFriendsOnlyKey() {
  return ['get_suggested_follows_friends_only'] as const
}

export function getGetSuggestedFollowsSimilarKey() {
  return ['get_suggested_follows_similar'] as const
}

export function getGetSuggestedInvitesKey() {
  return ['get_suggested_invites'] as const
}

export function getGetSuggestedSpeakersKey() {
  return ['get_suggested_speakers'] as const
}

export function getGetTopicKey() {
  return ['get_topic'] as const
}

export function getGetUsersForTopicKey() {
  return ['get_users_for_topic'] as const
}

export function getGetWelcomeChannelKey() {
  return ['get_welcome_channel'] as const
}

export function getInviteFromWaitlistKey() {
  return ['invite_from_waitlist'] as const
}

export function getInviteToAppKey() {
  return ['invite_to_app'] as const
}

export function getJoinChannelKey() {
  return ['join_channel'] as const
}

export function getLeaveChannelKey() {
  return ['leave_channel'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getRecordActionTrailsKey() {
  return ['record_action_trails'] as const
}

export function getRefreshTokenKey() {
  return ['refresh_token'] as const
}

export function getResendPhoneNumberAuthKey() {
  return ['resend_phone_number_auth'] as const
}

export function getSearchClubsKey() {
  return ['search_clubs'] as const
}

export function getSearchUsersKey() {
  return ['search_users'] as const
}

export function getStartPhoneNumberAuthKey() {
  return ['start_phone_number_auth'] as const
}

export function getUpdateNotificationsKey() {
  return ['update_notifications'] as const
}

export function getUpdateUsernameKey() {
  return ['update_username'] as const
}

export function getPostCallPhoneNumberAuthKey() {
  return ['call_phone_number_auth', '/call_phone_number_auth', 'POST'] as const
}

export function usePostCallPhoneNumberAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.call_phone_number_auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.call_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.call_phone_number_auth.post>[0]
      options?: Parameters<typeof client.call_phone_number_auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCallPhoneNumberAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.call_phone_number_auth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.call_phone_number_auth.post>[0]
        options?: Parameters<typeof client.call_phone_number_auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.call_phone_number_auth.post>[0]
            options?: Parameters<typeof client.call_phone_number_auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.call_phone_number_auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckForUpdateKey(
  options?: Parameters<typeof client.check_for_update.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['check_for_update', '/check_for_update', keyArgs] as const
}

export function useGetCheckForUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.check_for_update.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.check_for_update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckForUpdateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_for_update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckForUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.check_for_update.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.check_for_update.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckForUpdateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.check_for_update.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCheckWaitlistStatusKey() {
  return ['check_waitlist_status', '/check_waitlist_status', 'POST'] as const
}

export function usePostCheckWaitlistStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.check_waitlist_status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.check_waitlist_status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.check_waitlist_status.post>[0]
      options?: Parameters<typeof client.check_waitlist_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckWaitlistStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.check_waitlist_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.check_waitlist_status.post>[0]
        options?: Parameters<typeof client.check_waitlist_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.check_waitlist_status.post>[0]
            options?: Parameters<typeof client.check_waitlist_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.check_waitlist_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCompletePhoneNumberAuthKey() {
  return ['complete_phone_number_auth', '/complete_phone_number_auth', 'POST'] as const
}

export function usePostCompletePhoneNumberAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.complete_phone_number_auth.post>[0]
      options?: Parameters<typeof client.complete_phone_number_auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompletePhoneNumberAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.complete_phone_number_auth.post>[0]
        options?: Parameters<typeof client.complete_phone_number_auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.complete_phone_number_auth.post>[0]
            options?: Parameters<typeof client.complete_phone_number_auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.complete_phone_number_auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCreateChannelKey() {
  return ['create_channel', '/create_channel', 'POST'] as const
}

export function usePostCreateChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.create_channel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.create_channel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.create_channel.post>[0]
      options?: Parameters<typeof client.create_channel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCreateChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.create_channel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.create_channel.post>[0]
        options?: Parameters<typeof client.create_channel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.create_channel.post>[0]
            options?: Parameters<typeof client.create_channel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.create_channel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFollowKey() {
  return ['follow', '/follow', 'POST'] as const
}

export function usePostFollow<
  TError = Exclude<Awaited<ReturnType<typeof client.follow.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.follow.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.follow.post>[0]
      options?: Parameters<typeof client.follow.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFollowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.follow.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.follow.post>[0]
        options?: Parameters<typeof client.follow.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.follow.post>[0]
            options?: Parameters<typeof client.follow.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.follow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetActionableNotificationsKey() {
  return ['get_actionable_notifications', '/get_actionable_notifications'] as const
}

export function useGetGetActionableNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_actionable_notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetActionableNotificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_actionable_notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetActionableNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_actionable_notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetActionableNotificationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_actionable_notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetAllTopicsKey() {
  return ['get_all_topics', '/get_all_topics'] as const
}

export function useGetGetAllTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.get_all_topics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_all_topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetAllTopicsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_all_topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetAllTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.get_all_topics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_all_topics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetAllTopicsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_all_topics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetChannelsKey() {
  return ['get_channels', '/get_channels'] as const
}

export function useGetGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.get_channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetChannelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.get_channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetChannelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetClubKey() {
  return ['get_club', '/get_club', 'POST'] as const
}

export function usePostGetClub<
  TError = Exclude<Awaited<ReturnType<typeof client.get_club.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_club.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_club.post>[0]
      options?: Parameters<typeof client.get_club.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetClubKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_club.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_club.post>[0]
        options?: Parameters<typeof client.get_club.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_club.post>[0]
            options?: Parameters<typeof client.get_club.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_club.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetClubsForTopicKey() {
  return ['get_clubs_for_topic', '/get_clubs_for_topic', 'POST'] as const
}

export function usePostGetClubsForTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_clubs_for_topic.post>[0]
      options?: Parameters<typeof client.get_clubs_for_topic.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetClubsForTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_clubs_for_topic.post>[0]
        options?: Parameters<typeof client.get_clubs_for_topic.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_clubs_for_topic.post>[0]
            options?: Parameters<typeof client.get_clubs_for_topic.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_clubs_for_topic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetCreateChannelTargetsKey() {
  return ['get_create_channel_targets', '/get_create_channel_targets', 'POST'] as const
}

export function usePostGetCreateChannelTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_create_channel_targets.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_create_channel_targets.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_create_channel_targets.post>[0]
      options?: Parameters<typeof client.get_create_channel_targets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetCreateChannelTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.get_create_channel_targets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_create_channel_targets.post>[0]
        options?: Parameters<typeof client.get_create_channel_targets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_create_channel_targets.post>[0]
            options?: Parameters<typeof client.get_create_channel_targets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_create_channel_targets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetEventsKey(options?: Parameters<typeof client.get_events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_events', '/get_events', keyArgs] as const
}

export function useGetGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.get_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.get_events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetFollowingKey() {
  return ['get_following', '/get_following', 'POST'] as const
}

export function usePostGetFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.get_following.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_following.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_following.post>[0]
      options?: Parameters<typeof client.get_following.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetFollowingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_following.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_following.post>[0]
        options?: Parameters<typeof client.get_following.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_following.post>[0]
            options?: Parameters<typeof client.get_following.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_following.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetNotificationsKey(
  options?: Parameters<typeof client.get_notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_notifications', '/get_notifications', keyArgs] as const
}

export function useGetGetNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.get_notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.get_notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetOnlineFriendsKey() {
  return ['get_online_friends', '/get_online_friends', 'POST'] as const
}

export function usePostGetOnlineFriends<
  TError = Exclude<Awaited<ReturnType<typeof client.get_online_friends.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_online_friends.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_online_friends.post>[0]
      options?: Parameters<typeof client.get_online_friends.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetOnlineFriendsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_online_friends.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_online_friends.post>[0]
        options?: Parameters<typeof client.get_online_friends.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_online_friends.post>[0]
            options?: Parameters<typeof client.get_online_friends.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_online_friends.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetProfileKey() {
  return ['get_profile', '/get_profile', 'POST'] as const
}

export function usePostGetProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.get_profile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_profile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_profile.post>[0]
      options?: Parameters<typeof client.get_profile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_profile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_profile.post>[0]
        options?: Parameters<typeof client.get_profile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_profile.post>[0]
            options?: Parameters<typeof client.get_profile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_profile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetReleaseNotesKey() {
  return ['get_release_notes', '/get_release_notes', 'POST'] as const
}

export function usePostGetReleaseNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.get_release_notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_release_notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.get_release_notes.post>[0]
      options?: Parameters<typeof client.get_release_notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetReleaseNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_release_notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.get_release_notes.post>[0]
        options?: Parameters<typeof client.get_release_notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.get_release_notes.post>[0]
            options?: Parameters<typeof client.get_release_notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_release_notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetSettingsKey() {
  return ['get_settings', '/get_settings'] as const
}

export function useGetGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.get_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.get_settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetSuggestedClubInvitesKey() {
  return ['get_suggested_club_invites', '/get_suggested_club_invites', 'POST'] as const
}

export function usePostGetSuggestedClubInvites<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_suggested_club_invites.post>[0]
      options?: Parameters<typeof client.get_suggested_club_invites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSuggestedClubInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_suggested_club_invites.post>[0]
        options?: Parameters<typeof client.get_suggested_club_invites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_suggested_club_invites.post>[0]
            options?: Parameters<typeof client.get_suggested_club_invites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_suggested_club_invites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetSuggestedFollowsAllKey(
  options?: Parameters<typeof client.get_suggested_follows_all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_suggested_follows_all', '/get_suggested_follows_all', keyArgs] as const
}

export function useGetGetSuggestedFollowsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_suggested_follows_all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetSuggestedFollowsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_suggested_follows_all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetSuggestedFollowsAll<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_suggested_follows_all.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetSuggestedFollowsAllKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_suggested_follows_all.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGetSuggestedFollowsFriendsOnlyKey() {
  return [
    'get_suggested_follows_friends_only',
    '/get_suggested_follows_friends_only',
    'POST',
  ] as const
}

export function usePostGetSuggestedFollowsFriendsOnly<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_suggested_follows_friends_only.post>[0]
      options?: Parameters<typeof client.get_suggested_follows_friends_only.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSuggestedFollowsFriendsOnlyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_suggested_follows_friends_only.post>[0]
        options?: Parameters<typeof client.get_suggested_follows_friends_only.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_suggested_follows_friends_only.post>[0]
            options?: Parameters<typeof client.get_suggested_follows_friends_only.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_suggested_follows_friends_only.post(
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

export function getPostGetSuggestedFollowsSimilarKey() {
  return ['get_suggested_follows_similar', '/get_suggested_follows_similar', 'POST'] as const
}

export function usePostGetSuggestedFollowsSimilar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_suggested_follows_similar.post>[0]
      options?: Parameters<typeof client.get_suggested_follows_similar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSuggestedFollowsSimilarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_suggested_follows_similar.post>[0]
        options?: Parameters<typeof client.get_suggested_follows_similar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_suggested_follows_similar.post>[0]
            options?: Parameters<typeof client.get_suggested_follows_similar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_suggested_follows_similar.post(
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

export function getPostGetSuggestedInvitesKey() {
  return ['get_suggested_invites', '/get_suggested_invites', 'POST'] as const
}

export function usePostGetSuggestedInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_invites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_suggested_invites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_suggested_invites.post>[0]
      options?: Parameters<typeof client.get_suggested_invites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSuggestedInvitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_invites.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_suggested_invites.post>[0]
        options?: Parameters<typeof client.get_suggested_invites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_suggested_invites.post>[0]
            options?: Parameters<typeof client.get_suggested_invites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_suggested_invites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetSuggestedSpeakersKey() {
  return ['get_suggested_speakers', '/get_suggested_speakers', 'POST'] as const
}

export function usePostGetSuggestedSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_speakers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_speakers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_suggested_speakers.post>[0]
      options?: Parameters<typeof client.get_suggested_speakers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetSuggestedSpeakersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.get_suggested_speakers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_suggested_speakers.post>[0]
        options?: Parameters<typeof client.get_suggested_speakers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_suggested_speakers.post>[0]
            options?: Parameters<typeof client.get_suggested_speakers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_suggested_speakers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetTopicKey() {
  return ['get_topic', '/get_topic', 'POST'] as const
}

export function usePostGetTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.get_topic.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_topic.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_topic.post>[0]
      options?: Parameters<typeof client.get_topic.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetTopicKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_topic.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_topic.post>[0]
        options?: Parameters<typeof client.get_topic.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_topic.post>[0]
            options?: Parameters<typeof client.get_topic.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_topic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGetUsersForTopicKey(
  options?: Parameters<typeof client.get_users_for_topic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_users_for_topic', '/get_users_for_topic', keyArgs] as const
}

export function useGetGetUsersForTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.get_users_for_topic.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_users_for_topic.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_users_for_topic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetUsersForTopicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_users_for_topic.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_users_for_topic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetUsersForTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.get_users_for_topic.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_users_for_topic.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_users_for_topic.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGetUsersForTopicKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_users_for_topic.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_users_for_topic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGetWelcomeChannelKey() {
  return ['get_welcome_channel', '/get_welcome_channel'] as const
}

export function useGetGetWelcomeChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.get_welcome_channel.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_welcome_channel.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_welcome_channel.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetWelcomeChannelKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.get_welcome_channel.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_welcome_channel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGetWelcomeChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.get_welcome_channel.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_welcome_channel.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get_welcome_channel.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGetWelcomeChannelKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get_welcome_channel.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get_welcome_channel.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInviteFromWaitlistKey() {
  return ['invite_from_waitlist', '/invite_from_waitlist', 'POST'] as const
}

export function usePostInviteFromWaitlist<
  TError = Exclude<Awaited<ReturnType<typeof client.invite_from_waitlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invite_from_waitlist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invite_from_waitlist.post>[0]
      options?: Parameters<typeof client.invite_from_waitlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInviteFromWaitlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.invite_from_waitlist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invite_from_waitlist.post>[0]
        options?: Parameters<typeof client.invite_from_waitlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invite_from_waitlist.post>[0]
            options?: Parameters<typeof client.invite_from_waitlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invite_from_waitlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInviteToAppKey() {
  return ['invite_to_app', '/invite_to_app', 'POST'] as const
}

export function usePostInviteToApp<
  TError = Exclude<Awaited<ReturnType<typeof client.invite_to_app.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invite_to_app.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invite_to_app.post>[0]
      options?: Parameters<typeof client.invite_to_app.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInviteToAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invite_to_app.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invite_to_app.post>[0]
        options?: Parameters<typeof client.invite_to_app.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invite_to_app.post>[0]
            options?: Parameters<typeof client.invite_to_app.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invite_to_app.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostJoinChannelKey() {
  return ['join_channel', '/join_channel', 'POST'] as const
}

export function usePostJoinChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.join_channel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.join_channel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.join_channel.post>[0]
      options?: Parameters<typeof client.join_channel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJoinChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.join_channel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.join_channel.post>[0]
        options?: Parameters<typeof client.join_channel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.join_channel.post>[0]
            options?: Parameters<typeof client.join_channel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.join_channel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLeaveChannelKey() {
  return ['leave_channel', '/leave_channel', 'POST'] as const
}

export function usePostLeaveChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.leave_channel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.leave_channel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.leave_channel.post>[0]
      options?: Parameters<typeof client.leave_channel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLeaveChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.leave_channel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.leave_channel.post>[0]
        options?: Parameters<typeof client.leave_channel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.leave_channel.post>[0]
            options?: Parameters<typeof client.leave_channel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.leave_channel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMeKey() {
  return ['me', '/me', 'POST'] as const
}

export function usePostMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.me.post>[0]; options?: Parameters<typeof client.me.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.me.post>[0]; options?: Parameters<typeof client.me.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.me.post>[0]
            options?: Parameters<typeof client.me.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.me.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecordActionTrailsKey() {
  return ['record_action_trails', '/record_action_trails', 'POST'] as const
}

export function usePostRecordActionTrails<
  TError = Exclude<Awaited<ReturnType<typeof client.record_action_trails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.record_action_trails.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.record_action_trails.post>[0]
      options?: Parameters<typeof client.record_action_trails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecordActionTrailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.record_action_trails.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.record_action_trails.post>[0]
        options?: Parameters<typeof client.record_action_trails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.record_action_trails.post>[0]
            options?: Parameters<typeof client.record_action_trails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.record_action_trails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRefreshTokenKey() {
  return ['refresh_token', '/refresh_token', 'POST'] as const
}

export function usePostRefreshToken<
  TError = Exclude<Awaited<ReturnType<typeof client.refresh_token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.refresh_token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.refresh_token.post>[0]
      options?: Parameters<typeof client.refresh_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRefreshTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.refresh_token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.refresh_token.post>[0]
        options?: Parameters<typeof client.refresh_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.refresh_token.post>[0]
            options?: Parameters<typeof client.refresh_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.refresh_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostResendPhoneNumberAuthKey() {
  return ['resend_phone_number_auth', '/resend_phone_number_auth', 'POST'] as const
}

export function usePostResendPhoneNumberAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.resend_phone_number_auth.post>[0]
      options?: Parameters<typeof client.resend_phone_number_auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResendPhoneNumberAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.resend_phone_number_auth.post>[0]
        options?: Parameters<typeof client.resend_phone_number_auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.resend_phone_number_auth.post>[0]
            options?: Parameters<typeof client.resend_phone_number_auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.resend_phone_number_auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchClubsKey() {
  return ['search_clubs', '/search_clubs', 'POST'] as const
}

export function usePostSearchClubs<
  TError = Exclude<Awaited<ReturnType<typeof client.search_clubs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search_clubs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search_clubs.post>[0]
      options?: Parameters<typeof client.search_clubs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchClubsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search_clubs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search_clubs.post>[0]
        options?: Parameters<typeof client.search_clubs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search_clubs.post>[0]
            options?: Parameters<typeof client.search_clubs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search_clubs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSearchUsersKey() {
  return ['search_users', '/search_users', 'POST'] as const
}

export function usePostSearchUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.search_users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search_users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search_users.post>[0]
      options?: Parameters<typeof client.search_users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search_users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search_users.post>[0]
        options?: Parameters<typeof client.search_users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search_users.post>[0]
            options?: Parameters<typeof client.search_users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search_users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStartPhoneNumberAuthKey() {
  return ['start_phone_number_auth', '/start_phone_number_auth', 'POST'] as const
}

export function usePostStartPhoneNumberAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.start_phone_number_auth.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.start_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.start_phone_number_auth.post>[0]
      options?: Parameters<typeof client.start_phone_number_auth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStartPhoneNumberAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.start_phone_number_auth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.start_phone_number_auth.post>[0]
        options?: Parameters<typeof client.start_phone_number_auth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.start_phone_number_auth.post>[0]
            options?: Parameters<typeof client.start_phone_number_auth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.start_phone_number_auth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateNotificationsKey() {
  return ['update_notifications', '/update_notifications', 'POST'] as const
}

export function usePostUpdateNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.update_notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.update_notifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.update_notifications.post>[0]
      options?: Parameters<typeof client.update_notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.update_notifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.update_notifications.post>[0]
        options?: Parameters<typeof client.update_notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.update_notifications.post>[0]
            options?: Parameters<typeof client.update_notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.update_notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUpdateUsernameKey() {
  return ['update_username', '/update_username', 'POST'] as const
}

export function usePostUpdateUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.update_username.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.update_username.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.update_username.post>[0]
      options?: Parameters<typeof client.update_username.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUpdateUsernameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.update_username.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.update_username.post>[0]
        options?: Parameters<typeof client.update_username.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.update_username.post>[0]
            options?: Parameters<typeof client.update_username.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.update_username.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
