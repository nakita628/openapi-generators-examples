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

export function getPostCallPhoneNumberAuthMutationKey() {
  return ['call_phone_number_auth', '/call_phone_number_auth', 'POST'] as const
}

export function getPostCallPhoneNumberAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.call_phone_number_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.call_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.call_phone_number_auth.post>[0]
      options?: Parameters<typeof client.call_phone_number_auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCallPhoneNumberAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.call_phone_number_auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCallPhoneNumberAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.call_phone_number_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.call_phone_number_auth.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.call_phone_number_auth.post>[0]
          options?: Parameters<typeof client.call_phone_number_auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCallPhoneNumberAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCheckForUpdateQueryKey(
  options?: Parameters<typeof client.check_for_update.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['check_for_update', '/check_for_update', keyArgs] as const
}

export function getCheckForUpdateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_for_update.get>>['error'], null>,
>(options?: Parameters<typeof client.check_for_update.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCheckForUpdateQueryKey>
  >({
    queryKey: getCheckForUpdateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.check_for_update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCheckForUpdate<
  TData = Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_for_update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCheckForUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.check_for_update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCheckForUpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCheckForUpdate<
  TData = Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.check_for_update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.check_for_update.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCheckForUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.check_for_update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCheckForUpdateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCheckWaitlistStatusMutationKey() {
  return ['check_waitlist_status', '/check_waitlist_status', 'POST'] as const
}

export function getPostCheckWaitlistStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.check_waitlist_status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.check_waitlist_status.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.check_waitlist_status.post>[0]
      options?: Parameters<typeof client.check_waitlist_status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckWaitlistStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check_waitlist_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckWaitlistStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.check_waitlist_status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.check_waitlist_status.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.check_waitlist_status.post>[0]
          options?: Parameters<typeof client.check_waitlist_status.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckWaitlistStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCompletePhoneNumberAuthMutationKey() {
  return ['complete_phone_number_auth', '/complete_phone_number_auth', 'POST'] as const
}

export function getPostCompletePhoneNumberAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.complete_phone_number_auth.post>[0]
      options?: Parameters<typeof client.complete_phone_number_auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompletePhoneNumberAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.complete_phone_number_auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompletePhoneNumberAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.complete_phone_number_auth.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.complete_phone_number_auth.post>[0]
          options?: Parameters<typeof client.complete_phone_number_auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompletePhoneNumberAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCreateChannelMutationKey() {
  return ['create_channel', '/create_channel', 'POST'] as const
}

export function getPostCreateChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.create_channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.create_channel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.create_channel.post>[0]
      options?: Parameters<typeof client.create_channel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCreateChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.create_channel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCreateChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.create_channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.create_channel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.create_channel.post>[0]
          options?: Parameters<typeof client.create_channel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCreateChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFollowMutationKey() {
  return ['follow', '/follow', 'POST'] as const
}

export function getPostFollowMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.follow.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.follow.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.follow.post>[0]
      options?: Parameters<typeof client.follow.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFollowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.follow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFollow<
  TError = Exclude<Awaited<ReturnType<typeof client.follow.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.follow.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.follow.post>[0]
          options?: Parameters<typeof client.follow.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFollowMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetActionableNotificationsQueryKey() {
  return ['get_actionable_notifications', '/get_actionable_notifications'] as const
}

export function getGetActionableNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.get_actionable_notifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetActionableNotificationsQueryKey>
  >({
    queryKey: getGetActionableNotificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_actionable_notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetActionableNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetActionableNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_actionable_notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetActionableNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetActionableNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_actionable_notifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_actionable_notifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetActionableNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_actionable_notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetActionableNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetAllTopicsQueryKey() {
  return ['get_all_topics', '/get_all_topics'] as const
}

export function getGetAllTopicsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_all_topics.get>>['error'], null>,
>(options?: Parameters<typeof client.get_all_topics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetAllTopicsQueryKey>
  >({
    queryKey: getGetAllTopicsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_all_topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetAllTopics<
  TData = Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_all_topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetAllTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_all_topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetAllTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetAllTopics<
  TData = Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_all_topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_all_topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetAllTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_all_topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetAllTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetChannelsQueryKey() {
  return ['get_channels', '/get_channels'] as const
}

export function getGetChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_channels.get>>['error'], null>,
>(options?: Parameters<typeof client.get_channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetChannelsQueryKey>
  >({
    queryKey: getGetChannelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetChannels<
  TData = Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetChannels<
  TData = Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGetClubMutationKey() {
  return ['get_club', '/get_club', 'POST'] as const
}

export function getPostGetClubMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_club.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_club.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_club.post>[0]
      options?: Parameters<typeof client.get_club.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetClubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_club.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetClub<
  TError = Exclude<Awaited<ReturnType<typeof client.get_club.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.get_club.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.get_club.post>[0]
          options?: Parameters<typeof client.get_club.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetClubMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetClubsForTopicMutationKey() {
  return ['get_clubs_for_topic', '/get_clubs_for_topic', 'POST'] as const
}

export function getPostGetClubsForTopicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_clubs_for_topic.post>[0]
      options?: Parameters<typeof client.get_clubs_for_topic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetClubsForTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_clubs_for_topic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetClubsForTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_clubs_for_topic.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_clubs_for_topic.post>[0]
          options?: Parameters<typeof client.get_clubs_for_topic.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetClubsForTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetCreateChannelTargetsMutationKey() {
  return ['get_create_channel_targets', '/get_create_channel_targets', 'POST'] as const
}

export function getPostGetCreateChannelTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_create_channel_targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_create_channel_targets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.get_create_channel_targets.post>[0]
      options?: Parameters<typeof client.get_create_channel_targets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetCreateChannelTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_create_channel_targets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetCreateChannelTargets<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_create_channel_targets.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_create_channel_targets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_create_channel_targets.post>[0]
          options?: Parameters<typeof client.get_create_channel_targets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetCreateChannelTargetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetEventsQueryKey(options?: Parameters<typeof client.get_events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_events', '/get_events', keyArgs] as const
}

export function getGetEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_events.get>>['error'], null>,
>(options?: Parameters<typeof client.get_events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetEventsQueryKey>
  >({
    queryKey: getGetEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetEvents<
  TData = Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetEvents<
  TData = Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGetFollowingMutationKey() {
  return ['get_following', '/get_following', 'POST'] as const
}

export function getPostGetFollowingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_following.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_following.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_following.post>[0]
      options?: Parameters<typeof client.get_following.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetFollowingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_following.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.get_following.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.get_following.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.get_following.post>[0]
          options?: Parameters<typeof client.get_following.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetFollowingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetNotificationsQueryKey(
  options?: Parameters<typeof client.get_notifications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_notifications', '/get_notifications', keyArgs] as const
}

export function getGetNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_notifications.get>>['error'], null>,
>(options?: Parameters<typeof client.get_notifications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetNotificationsQueryKey>
  >({
    queryKey: getGetNotificationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_notifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetNotifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_notifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_notifications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_notifications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_notifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetNotificationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGetOnlineFriendsMutationKey() {
  return ['get_online_friends', '/get_online_friends', 'POST'] as const
}

export function getPostGetOnlineFriendsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_online_friends.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_online_friends.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_online_friends.post>[0]
      options?: Parameters<typeof client.get_online_friends.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetOnlineFriendsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_online_friends.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetOnlineFriends<
  TError = Exclude<Awaited<ReturnType<typeof client.get_online_friends.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_online_friends.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_online_friends.post>[0]
          options?: Parameters<typeof client.get_online_friends.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetOnlineFriendsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetProfileMutationKey() {
  return ['get_profile', '/get_profile', 'POST'] as const
}

export function getPostGetProfileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_profile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_profile.post>[0]
      options?: Parameters<typeof client.get_profile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.get_profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.get_profile.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.get_profile.post>[0]
          options?: Parameters<typeof client.get_profile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetProfileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetReleaseNotesMutationKey() {
  return ['get_release_notes', '/get_release_notes', 'POST'] as const
}

export function getPostGetReleaseNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_release_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_release_notes.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.get_release_notes.post>[0]
      options?: Parameters<typeof client.get_release_notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetReleaseNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_release_notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetReleaseNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.get_release_notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.get_release_notes.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.get_release_notes.post>[0]
          options?: Parameters<typeof client.get_release_notes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetReleaseNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetSettingsQueryKey() {
  return ['get_settings', '/get_settings'] as const
}

export function getGetSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_settings.get>>['error'], null>,
>(options?: Parameters<typeof client.get_settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetSettingsQueryKey>
  >({
    queryKey: getGetSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetSettings<
  TData = Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetSettings<
  TData = Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get_settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGetSuggestedClubInvitesMutationKey() {
  return ['get_suggested_club_invites', '/get_suggested_club_invites', 'POST'] as const
}

export function getPostGetSuggestedClubInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.get_suggested_club_invites.post>[0]
      options?: Parameters<typeof client.get_suggested_club_invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSuggestedClubInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_suggested_club_invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetSuggestedClubInvites<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_club_invites.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_suggested_club_invites.post>[0]
          options?: Parameters<typeof client.get_suggested_club_invites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetSuggestedClubInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetSuggestedFollowsAllQueryKey(
  options?: Parameters<typeof client.get_suggested_follows_all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_suggested_follows_all', '/get_suggested_follows_all', keyArgs] as const
}

export function getGetSuggestedFollowsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>['error'], null>,
>(options?: Parameters<typeof client.get_suggested_follows_all.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetSuggestedFollowsAllQueryKey>
  >({
    queryKey: getGetSuggestedFollowsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_suggested_follows_all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetSuggestedFollowsAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetSuggestedFollowsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_suggested_follows_all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetSuggestedFollowsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetSuggestedFollowsAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_follows_all.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetSuggestedFollowsAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_suggested_follows_all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetSuggestedFollowsAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGetSuggestedFollowsFriendsOnlyMutationKey() {
  return [
    'get_suggested_follows_friends_only',
    '/get_suggested_follows_friends_only',
    'POST',
  ] as const
}

export function getPostGetSuggestedFollowsFriendsOnlyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.get_suggested_follows_friends_only.post>[0]
      options?: Parameters<typeof client.get_suggested_follows_friends_only.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSuggestedFollowsFriendsOnlyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_suggested_follows_friends_only.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetSuggestedFollowsFriendsOnly<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_follows_friends_only.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_suggested_follows_friends_only.post>[0]
          options?: Parameters<typeof client.get_suggested_follows_friends_only.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetSuggestedFollowsFriendsOnlyMutationOptions<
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

export function getPostGetSuggestedFollowsSimilarMutationKey() {
  return ['get_suggested_follows_similar', '/get_suggested_follows_similar', 'POST'] as const
}

export function getPostGetSuggestedFollowsSimilarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.get_suggested_follows_similar.post>[0]
      options?: Parameters<typeof client.get_suggested_follows_similar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSuggestedFollowsSimilarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_suggested_follows_similar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetSuggestedFollowsSimilar<
  TError = Exclude<
    Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_follows_similar.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_suggested_follows_similar.post>[0]
          options?: Parameters<typeof client.get_suggested_follows_similar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetSuggestedFollowsSimilarMutationOptions<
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

export function getPostGetSuggestedInvitesMutationKey() {
  return ['get_suggested_invites', '/get_suggested_invites', 'POST'] as const
}

export function getPostGetSuggestedInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_suggested_invites.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_suggested_invites.post>[0]
      options?: Parameters<typeof client.get_suggested_invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSuggestedInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_suggested_invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetSuggestedInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_invites.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_suggested_invites.post>[0]
          options?: Parameters<typeof client.get_suggested_invites.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetSuggestedInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetSuggestedSpeakersMutationKey() {
  return ['get_suggested_speakers', '/get_suggested_speakers', 'POST'] as const
}

export function getPostGetSuggestedSpeakersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_speakers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.get_suggested_speakers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.get_suggested_speakers.post>[0]
      options?: Parameters<typeof client.get_suggested_speakers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetSuggestedSpeakersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_suggested_speakers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetSuggestedSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.get_suggested_speakers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_suggested_speakers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.get_suggested_speakers.post>[0]
          options?: Parameters<typeof client.get_suggested_speakers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetSuggestedSpeakersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetTopicMutationKey() {
  return ['get_topic', '/get_topic', 'POST'] as const
}

export function getPostGetTopicMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_topic.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_topic.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_topic.post>[0]
      options?: Parameters<typeof client.get_topic.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTopicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_topic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetTopic<
  TError = Exclude<Awaited<ReturnType<typeof client.get_topic.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.get_topic.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.get_topic.post>[0]
          options?: Parameters<typeof client.get_topic.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetTopicMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGetUsersForTopicQueryKey(
  options?: Parameters<typeof client.get_users_for_topic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['get_users_for_topic', '/get_users_for_topic', keyArgs] as const
}

export function getGetUsersForTopicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_users_for_topic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_users_for_topic.get>>['error'], null>,
>(options?: Parameters<typeof client.get_users_for_topic.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_users_for_topic.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetUsersForTopicQueryKey>
  >({
    queryKey: getGetUsersForTopicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_users_for_topic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetUsersForTopic<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_users_for_topic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_users_for_topic.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_users_for_topic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetUsersForTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_users_for_topic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetUsersForTopicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetUsersForTopic<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_users_for_topic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_users_for_topic.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_users_for_topic.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetUsersForTopicQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_users_for_topic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetUsersForTopicQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGetWelcomeChannelQueryKey() {
  return ['get_welcome_channel', '/get_welcome_channel'] as const
}

export function getGetWelcomeChannelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_welcome_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_welcome_channel.get>>['error'], null>,
>(options?: Parameters<typeof client.get_welcome_channel.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get_welcome_channel.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetWelcomeChannelQueryKey>
  >({
    queryKey: getGetWelcomeChannelQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get_welcome_channel.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetWelcomeChannel<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_welcome_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_welcome_channel.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_welcome_channel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetWelcomeChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_welcome_channel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGetWelcomeChannelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetWelcomeChannel<
  TData = Extract<
    Awaited<ReturnType<typeof client.get_welcome_channel.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get_welcome_channel.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.get_welcome_channel.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetWelcomeChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get_welcome_channel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGetWelcomeChannelQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInviteFromWaitlistMutationKey() {
  return ['invite_from_waitlist', '/invite_from_waitlist', 'POST'] as const
}

export function getPostInviteFromWaitlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invite_from_waitlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invite_from_waitlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invite_from_waitlist.post>[0]
      options?: Parameters<typeof client.invite_from_waitlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInviteFromWaitlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invite_from_waitlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInviteFromWaitlist<
  TError = Exclude<Awaited<ReturnType<typeof client.invite_from_waitlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invite_from_waitlist.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invite_from_waitlist.post>[0]
          options?: Parameters<typeof client.invite_from_waitlist.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInviteFromWaitlistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInviteToAppMutationKey() {
  return ['invite_to_app', '/invite_to_app', 'POST'] as const
}

export function getPostInviteToAppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invite_to_app.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invite_to_app.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invite_to_app.post>[0]
      options?: Parameters<typeof client.invite_to_app.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInviteToAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invite_to_app.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInviteToApp<
  TError = Exclude<Awaited<ReturnType<typeof client.invite_to_app.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invite_to_app.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invite_to_app.post>[0]
          options?: Parameters<typeof client.invite_to_app.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInviteToAppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJoinChannelMutationKey() {
  return ['join_channel', '/join_channel', 'POST'] as const
}

export function getPostJoinChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.join_channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.join_channel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.join_channel.post>[0]
      options?: Parameters<typeof client.join_channel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJoinChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.join_channel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJoinChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.join_channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.join_channel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.join_channel.post>[0]
          options?: Parameters<typeof client.join_channel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJoinChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLeaveChannelMutationKey() {
  return ['leave_channel', '/leave_channel', 'POST'] as const
}

export function getPostLeaveChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.leave_channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.leave_channel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.leave_channel.post>[0]
      options?: Parameters<typeof client.leave_channel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.leave_channel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeaveChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.leave_channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.leave_channel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.leave_channel.post>[0]
          options?: Parameters<typeof client.leave_channel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLeaveChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMeMutationKey() {
  return ['me', '/me', 'POST'] as const
}

export function getPostMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.me.post>[0]; options?: Parameters<typeof client.me.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.me.post>[0]
          options?: Parameters<typeof client.me.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecordActionTrailsMutationKey() {
  return ['record_action_trails', '/record_action_trails', 'POST'] as const
}

export function getPostRecordActionTrailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.record_action_trails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.record_action_trails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.record_action_trails.post>[0]
      options?: Parameters<typeof client.record_action_trails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecordActionTrailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.record_action_trails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecordActionTrails<
  TError = Exclude<Awaited<ReturnType<typeof client.record_action_trails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.record_action_trails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.record_action_trails.post>[0]
          options?: Parameters<typeof client.record_action_trails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecordActionTrailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRefreshTokenMutationKey() {
  return ['refresh_token', '/refresh_token', 'POST'] as const
}

export function getPostRefreshTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.refresh_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.refresh_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.refresh_token.post>[0]
      options?: Parameters<typeof client.refresh_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRefreshTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.refresh_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRefreshToken<
  TError = Exclude<Awaited<ReturnType<typeof client.refresh_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.refresh_token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.refresh_token.post>[0]
          options?: Parameters<typeof client.refresh_token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRefreshTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResendPhoneNumberAuthMutationKey() {
  return ['resend_phone_number_auth', '/resend_phone_number_auth', 'POST'] as const
}

export function getPostResendPhoneNumberAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.resend_phone_number_auth.post>[0]
      options?: Parameters<typeof client.resend_phone_number_auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResendPhoneNumberAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.resend_phone_number_auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResendPhoneNumberAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.resend_phone_number_auth.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.resend_phone_number_auth.post>[0]
          options?: Parameters<typeof client.resend_phone_number_auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResendPhoneNumberAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchClubsMutationKey() {
  return ['search_clubs', '/search_clubs', 'POST'] as const
}

export function getPostSearchClubsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search_clubs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search_clubs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search_clubs.post>[0]
      options?: Parameters<typeof client.search_clubs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchClubsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search_clubs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchClubs<
  TError = Exclude<Awaited<ReturnType<typeof client.search_clubs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.search_clubs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.search_clubs.post>[0]
          options?: Parameters<typeof client.search_clubs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchClubsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchUsersMutationKey() {
  return ['search_users', '/search_users', 'POST'] as const
}

export function getPostSearchUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search_users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search_users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search_users.post>[0]
      options?: Parameters<typeof client.search_users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.search_users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.search_users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.search_users.post>[0]
          options?: Parameters<typeof client.search_users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStartPhoneNumberAuthMutationKey() {
  return ['start_phone_number_auth', '/start_phone_number_auth', 'POST'] as const
}

export function getPostStartPhoneNumberAuthMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.start_phone_number_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.start_phone_number_auth.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.start_phone_number_auth.post>[0]
      options?: Parameters<typeof client.start_phone_number_auth.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStartPhoneNumberAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.start_phone_number_auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStartPhoneNumberAuth<
  TError = Exclude<Awaited<ReturnType<typeof client.start_phone_number_auth.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.start_phone_number_auth.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.start_phone_number_auth.post>[0]
          options?: Parameters<typeof client.start_phone_number_auth.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStartPhoneNumberAuthMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateNotificationsMutationKey() {
  return ['update_notifications', '/update_notifications', 'POST'] as const
}

export function getPostUpdateNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.update_notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.update_notifications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.update_notifications.post>[0]
      options?: Parameters<typeof client.update_notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.update_notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.update_notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.update_notifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.update_notifications.post>[0]
          options?: Parameters<typeof client.update_notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUpdateUsernameMutationKey() {
  return ['update_username', '/update_username', 'POST'] as const
}

export function getPostUpdateUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.update_username.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.update_username.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.update_username.post>[0]
      options?: Parameters<typeof client.update_username.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUpdateUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.update_username.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUpdateUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.update_username.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.update_username.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.update_username.post>[0]
          options?: Parameters<typeof client.update_username.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUpdateUsernameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
