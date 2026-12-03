import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAuthorizationKey() {
  return ['authorization'] as const
}

export function getBitsKey() {
  return ['bits'] as const
}

export function getChannelPointsKey() {
  return ['channel_points'] as const
}

export function getChannelsKey() {
  return ['channels'] as const
}

export function getCharityKey() {
  return ['charity'] as const
}

export function getChatKey() {
  return ['chat'] as const
}

export function getClipsKey() {
  return ['clips'] as const
}

export function getContentClassificationLabelsKey() {
  return ['content_classification_labels'] as const
}

export function getEntitlementsKey() {
  return ['entitlements'] as const
}

export function getEventsubKey() {
  return ['eventsub'] as const
}

export function getExtensionsKey() {
  return ['extensions'] as const
}

export function getGamesKey() {
  return ['games'] as const
}

export function getGoalsKey() {
  return ['goals'] as const
}

export function getGuestStarKey() {
  return ['guest_star'] as const
}

export function getHypetrainKey() {
  return ['hypetrain'] as const
}

export function getModerationKey() {
  return ['moderation'] as const
}

export function getPollsKey() {
  return ['polls'] as const
}

export function getPredictionsKey() {
  return ['predictions'] as const
}

export function getRaidsKey() {
  return ['raids'] as const
}

export function getScheduleKey() {
  return ['schedule'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getSharedChatKey() {
  return ['shared_chat'] as const
}

export function getStreamsKey() {
  return ['streams'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVideosKey() {
  return ['videos'] as const
}

export function getWhispersKey() {
  return ['whispers'] as const
}

export function getPostChannelsCommercialMutationKey() {
  return ['channels', '/channels/commercial', 'POST'] as const
}

export function getPostChannelsCommercialMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.commercial.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.commercial.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.commercial.post>[0]
      options?: Parameters<typeof client.channels.commercial.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsCommercialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.commercial.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsCommercial<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.commercial.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.channels.commercial.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.channels.commercial.post>[0]
            options?: Parameters<typeof client.channels.commercial.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsCommercialMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsAdsQueryKey(options: Parameters<typeof client.channels.ads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/ads', keyArgs] as const
}

export function getChannelsAdsQueryOptions(options: Parameters<typeof client.channels.ads.get>[0]) {
  return {
    queryKey: getChannelsAdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.ads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsAds<
  TData = Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.ads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsAdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.ads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsAdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.ads.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChannelsAdsScheduleSnoozeMutationKey() {
  return ['channels', '/channels/ads/schedule/snooze', 'POST'] as const
}

export function getPostChannelsAdsScheduleSnoozeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channels.ads.schedule.snooze.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channels.ads.schedule.snooze.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.channels.ads.schedule.snooze.post>[0]
      options: Parameters<typeof client.channels.ads.schedule.snooze.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsAdsScheduleSnoozeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.ads.schedule.snooze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsAdsScheduleSnooze<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channels.ads.schedule.snooze.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.channels.ads.schedule.snooze.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.channels.ads.schedule.snooze.post>[0]
            options: Parameters<typeof client.channels.ads.schedule.snooze.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsAdsScheduleSnoozeMutationOptions<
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

export function getAnalyticsExtensionsQueryKey(
  options?: Parameters<typeof client.analytics.extensions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/extensions', keyArgs] as const
}

export function getAnalyticsExtensionsQueryOptions(
  options?: Parameters<typeof client.analytics.extensions.get>[0],
) {
  return {
    queryKey: getAnalyticsExtensionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsExtensions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.extensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.analytics.extensions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.analytics.extensions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsExtensionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.extensions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsGamesQueryKey(
  options?: Parameters<typeof client.analytics.games.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/games', keyArgs] as const
}

export function getAnalyticsGamesQueryOptions(
  options?: Parameters<typeof client.analytics.games.get>[0],
) {
  return {
    queryKey: getAnalyticsGamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsGames<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
          ReturnType<typeof getAnalyticsGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnalyticsGamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics.games.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBitsLeaderboardQueryKey(
  options?: Parameters<typeof client.bits.leaderboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/leaderboard', keyArgs] as const
}

export function getBitsLeaderboardQueryOptions(
  options?: Parameters<typeof client.bits.leaderboard.get>[0],
) {
  return {
    queryKey: getBitsLeaderboardQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bits.leaderboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBitsLeaderboard<
  TData = Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.leaderboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
          ReturnType<typeof getBitsLeaderboardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bits.leaderboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBitsLeaderboardQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bits.leaderboard.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBitsCheermotesQueryKey(
  options?: Parameters<typeof client.bits.cheermotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/cheermotes', keyArgs] as const
}

export function getBitsCheermotesQueryOptions(
  options?: Parameters<typeof client.bits.cheermotes.get>[0],
) {
  return {
    queryKey: getBitsCheermotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bits.cheermotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBitsCheermotes<
  TData = Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.cheermotes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
          ReturnType<typeof getBitsCheermotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bits.cheermotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBitsCheermotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bits.cheermotes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBitsCustomPowerUpsQueryKey(
  options: Parameters<typeof client.bits.custom_power_ups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/custom_power_ups', keyArgs] as const
}

export function getBitsCustomPowerUpsQueryOptions(
  options: Parameters<typeof client.bits.custom_power_ups.get>[0],
) {
  return {
    queryKey: getBitsCustomPowerUpsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bits.custom_power_ups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBitsCustomPowerUps<
  TData = Extract<
    Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBitsCustomPowerUpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bits.custom_power_ups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBitsCustomPowerUpsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bits.custom_power_ups.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtensionsTransactionsQueryKey(
  options: Parameters<typeof client.extensions.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/transactions', keyArgs] as const
}

export function getExtensionsTransactionsQueryOptions(
  options: Parameters<typeof client.extensions.transactions.get>[0],
) {
  return {
    queryKey: getExtensionsTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionsTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.transactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.transactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.extensions.transactions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionsTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.transactions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsQueryKey(options: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions(options: Parameters<typeof client.channels.get>[0]) {
  return {
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchChannelsMutationKey() {
  return ['channels', '/channels', 'PATCH'] as const
}

export function getPatchChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channels.patch>[0]
      options: Parameters<typeof client.channels.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.channels.patch>[0]
            options: Parameters<typeof client.channels.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsEditorsQueryKey(
  options: Parameters<typeof client.channels.editors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/editors', keyArgs] as const
}

export function getChannelsEditorsQueryOptions(
  options: Parameters<typeof client.channels.editors.get>[0],
) {
  return {
    queryKey: getChannelsEditorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.editors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsEditors<
  TData = Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.editors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsEditorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.editors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsEditorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.editors.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsFollowedQueryKey(
  options: Parameters<typeof client.channels.followed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/followed', keyArgs] as const
}

export function getChannelsFollowedQueryOptions(
  options: Parameters<typeof client.channels.followed.get>[0],
) {
  return {
    queryKey: getChannelsFollowedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.followed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsFollowed<
  TData = Extract<
    Awaited<ReturnType<typeof client.channels.followed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.followed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.channels.followed.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.channels.followed.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsFollowedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.followed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsFollowedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.followed.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelsFollowersQueryKey(
  options: Parameters<typeof client.channels.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/followers', keyArgs] as const
}

export function getChannelsFollowersQueryOptions(
  options: Parameters<typeof client.channels.followers.get>[0],
) {
  return {
    queryKey: getChannelsFollowersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.followers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsFollowers<
  TData = Extract<
    Awaited<ReturnType<typeof client.channels.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.followers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.channels.followers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.channels.followers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelsFollowersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.followers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsFollowersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.followers.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChannelPointsCustomRewardsQueryKey(
  options: Parameters<typeof client.channel_points.custom_rewards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel_points', '/channel_points/custom_rewards', keyArgs] as const
}

export function getChannelPointsCustomRewardsQueryOptions(
  options: Parameters<typeof client.channel_points.custom_rewards.get>[0],
) {
  return {
    queryKey: getChannelPointsCustomRewardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channel_points.custom_rewards.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelPointsCustomRewards<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelPointsCustomRewardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel_points.custom_rewards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelPointsCustomRewardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channel_points.custom_rewards.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChannelPointsCustomRewardsMutationKey() {
  return ['channel_points', '/channel_points/custom_rewards', 'POST'] as const
}

export function getPostChannelPointsCustomRewardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_points.custom_rewards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel_points.custom_rewards.post>[0]
      options: Parameters<typeof client.channel_points.custom_rewards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelPointsCustomRewardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_points.custom_rewards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelPointsCustomRewards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.channel_points.custom_rewards.post>[0]
            options: Parameters<typeof client.channel_points.custom_rewards.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelPointsCustomRewardsMutationOptions<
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

export function getDeleteChannelPointsCustomRewardsMutationKey() {
  return ['channel_points', '/channel_points/custom_rewards', 'DELETE'] as const
}

export function getDeleteChannelPointsCustomRewardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_points.custom_rewards.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.channel_points.custom_rewards.delete>[0]
      options: Parameters<typeof client.channel_points.custom_rewards.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelPointsCustomRewardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_points.custom_rewards.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelPointsCustomRewards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.channel_points.custom_rewards.delete>[0]
            options: Parameters<typeof client.channel_points.custom_rewards.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelPointsCustomRewardsMutationOptions<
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

export function getPatchChannelPointsCustomRewardsMutationKey() {
  return ['channel_points', '/channel_points/custom_rewards', 'PATCH'] as const
}

export function getPatchChannelPointsCustomRewardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_points.custom_rewards.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel_points.custom_rewards.patch>[0]
      options: Parameters<typeof client.channel_points.custom_rewards.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelPointsCustomRewardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_points.custom_rewards.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelPointsCustomRewards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.channel_points.custom_rewards.patch>[0]
            options: Parameters<typeof client.channel_points.custom_rewards.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChannelPointsCustomRewardsMutationOptions<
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

export function getChannelPointsCustomRewardsRedemptionsQueryKey(
  options: Parameters<typeof client.channel_points.custom_rewards.redemptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel_points', '/channel_points/custom_rewards/redemptions', keyArgs] as const
}

export function getChannelPointsCustomRewardsRedemptionsQueryOptions(
  options: Parameters<typeof client.channel_points.custom_rewards.redemptions.get>[0],
) {
  return {
    queryKey: getChannelPointsCustomRewardsRedemptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channel_points.custom_rewards.redemptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelPointsCustomRewardsRedemptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChannelPointsCustomRewardsRedemptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel_points.custom_rewards.redemptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelPointsCustomRewardsRedemptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channel_points.custom_rewards.redemptions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchChannelPointsCustomRewardsRedemptionsMutationKey() {
  return ['channel_points', '/channel_points/custom_rewards/redemptions', 'PATCH'] as const
}

export function getPatchChannelPointsCustomRewardsRedemptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel_points.custom_rewards.redemptions.patch>[0]
      options: Parameters<typeof client.channel_points.custom_rewards.redemptions.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChannelPointsCustomRewardsRedemptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel_points.custom_rewards.redemptions.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchChannelPointsCustomRewardsRedemptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.channel_points.custom_rewards.redemptions.patch>[0]
            options: Parameters<typeof client.channel_points.custom_rewards.redemptions.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChannelPointsCustomRewardsRedemptionsMutationOptions<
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

export function getCharityCampaignsQueryKey(
  options: Parameters<typeof client.charity.campaigns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charity', '/charity/campaigns', keyArgs] as const
}

export function getCharityCampaignsQueryOptions(
  options: Parameters<typeof client.charity.campaigns.get>[0],
) {
  return {
    queryKey: getCharityCampaignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.charity.campaigns.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCharityCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.charity.campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity.campaigns.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.charity.campaigns.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.charity.campaigns.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharityCampaignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity.campaigns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCharityCampaignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.charity.campaigns.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCharityDonationsQueryKey(
  options: Parameters<typeof client.charity.donations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charity', '/charity/donations', keyArgs] as const
}

export function getCharityDonationsQueryOptions(
  options: Parameters<typeof client.charity.donations.get>[0],
) {
  return {
    queryKey: getCharityDonationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.charity.donations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCharityDonations<
  TData = Extract<
    Awaited<ReturnType<typeof client.charity.donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity.donations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.charity.donations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.charity.donations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCharityDonationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity.donations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCharityDonationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.charity.donations.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatChattersQueryKey(options: Parameters<typeof client.chat.chatters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/chatters', keyArgs] as const
}

export function getChatChattersQueryOptions(
  options: Parameters<typeof client.chat.chatters.get>[0],
) {
  return {
    queryKey: getChatChattersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.chatters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatChatters<
  TData = Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.chatters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
          ReturnType<typeof getChatChattersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.chatters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatChattersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.chatters.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatEmotesQueryKey(options: Parameters<typeof client.chat.emotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/emotes', keyArgs] as const
}

export function getChatEmotesQueryOptions(options: Parameters<typeof client.chat.emotes.get>[0]) {
  return {
    queryKey: getChatEmotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.emotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatEmotes<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
          ReturnType<typeof getChatEmotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.emotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatEmotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.emotes.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatEmotesGlobalQueryKey() {
  return ['chat', '/chat/emotes/global'] as const
}

export function getChatEmotesGlobalQueryOptions(
  options?: Parameters<typeof client.chat.emotes.global.get>[0],
) {
  return {
    queryKey: getChatEmotesGlobalQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.emotes.global.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatEmotesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.emotes.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.global.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.emotes.global.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.chat.emotes.global.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatEmotesGlobalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.emotes.global.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatEmotesGlobalQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.emotes.global.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatEmotesSetQueryKey(
  options: Parameters<typeof client.chat.emotes.set.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/emotes/set', keyArgs] as const
}

export function getChatEmotesSetQueryOptions(
  options: Parameters<typeof client.chat.emotes.set.get>[0],
) {
  return {
    queryKey: getChatEmotesSetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.emotes.set.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatEmotesSet<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.set.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
          ReturnType<typeof getChatEmotesSetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.emotes.set.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatEmotesSetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.emotes.set.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatBadgesQueryKey(options: Parameters<typeof client.chat.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/badges', keyArgs] as const
}

export function getChatBadgesQueryOptions(options: Parameters<typeof client.chat.badges.get>[0]) {
  return {
    queryKey: getChatBadgesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.badges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatBadges<
  TData = Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.badges.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
          ReturnType<typeof getChatBadgesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.badges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatBadgesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.badges.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatBadgesGlobalQueryKey() {
  return ['chat', '/chat/badges/global'] as const
}

export function getChatBadgesGlobalQueryOptions(
  options?: Parameters<typeof client.chat.badges.global.get>[0],
) {
  return {
    queryKey: getChatBadgesGlobalQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.badges.global.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatBadgesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.badges.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.badges.global.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.badges.global.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.chat.badges.global.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChatBadgesGlobalQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.badges.global.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatBadgesGlobalQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.badges.global.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatSettingsQueryKey(options: Parameters<typeof client.chat.settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/settings', keyArgs] as const
}

export function getChatSettingsQueryOptions(
  options: Parameters<typeof client.chat.settings.get>[0],
) {
  return {
    queryKey: getChatSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatSettings<
  TData = Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getChatSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.settings.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchChatSettingsMutationKey() {
  return ['chat', '/chat/settings', 'PATCH'] as const
}

export function getPatchChatSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.settings.patch>[0]
      options: Parameters<typeof client.chat.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChatSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChatSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.settings.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.settings.patch>[0]
            options: Parameters<typeof client.chat.settings.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChatSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSharedChatSessionQueryKey(
  options: Parameters<typeof client.shared_chat.session.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_chat', '/shared_chat/session', keyArgs] as const
}

export function getSharedChatSessionQueryOptions(
  options: Parameters<typeof client.shared_chat.session.get>[0],
) {
  return {
    queryKey: getSharedChatSessionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shared_chat.session.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSharedChatSession<
  TData = Extract<
    Awaited<ReturnType<typeof client.shared_chat.session.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_chat.session.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shared_chat.session.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shared_chat.session.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSharedChatSessionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shared_chat.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSharedChatSessionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shared_chat.session.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChatEmotesUserQueryKey(
  options: Parameters<typeof client.chat.emotes.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/emotes/user', keyArgs] as const
}

export function getChatEmotesUserQueryOptions(
  options: Parameters<typeof client.chat.emotes.user.get>[0],
) {
  return {
    queryKey: getChatEmotesUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.emotes.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatEmotesUser<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.user.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
          ReturnType<typeof getChatEmotesUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.emotes.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatEmotesUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.emotes.user.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChatAnnouncementsMutationKey() {
  return ['chat', '/chat/announcements', 'POST'] as const
}

export function getPostChatAnnouncementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.announcements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.announcements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.announcements.post>[0]
      options: Parameters<typeof client.chat.announcements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatAnnouncementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.announcements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatAnnouncements<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.announcements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.chat.announcements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.chat.announcements.post>[0]
            options: Parameters<typeof client.chat.announcements.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatAnnouncementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatShoutoutsMutationKey() {
  return ['chat', '/chat/shoutouts', 'POST'] as const
}

export function getPostChatShoutoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.shoutouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.shoutouts.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chat.shoutouts.post>[0]
      options: Parameters<typeof client.chat.shoutouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatShoutoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.shoutouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatShoutouts<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.shoutouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.shoutouts.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.chat.shoutouts.post>[0]
            options: Parameters<typeof client.chat.shoutouts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatShoutoutsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChatMessagesMutationKey() {
  return ['chat', '/chat/messages', 'POST'] as const
}

export function getPostChatMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chat.messages.post>[0]
      options?: Parameters<typeof client.chat.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChatMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chat.messages.post>[0]
            options?: Parameters<typeof client.chat.messages.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChatMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChatPinsQueryKey(options: Parameters<typeof client.chat.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/pins', keyArgs] as const
}

export function getChatPinsQueryOptions(options: Parameters<typeof client.chat.pins.get>[0]) {
  return {
    queryKey: getChatPinsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatPins<
  TData = Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
          ReturnType<typeof getChatPinsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.pins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatPinsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.pins.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChatPinsMutationKey() {
  return ['chat', '/chat/pins', 'PUT'] as const
}

export function getPutChatPinsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.pins.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chat.pins.put>[0]
      options: Parameters<typeof client.chat.pins.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChatPinsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.pins.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChatPins<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.pins.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.chat.pins.put>[0]
            options: Parameters<typeof client.chat.pins.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChatPinsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChatPinsMutationKey() {
  return ['chat', '/chat/pins', 'DELETE'] as const
}

export function getDeleteChatPinsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.pins.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chat.pins.delete>[0]
      options: Parameters<typeof client.chat.pins.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChatPinsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.pins.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChatPins<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.pins.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.chat.pins.delete>[0]
            options: Parameters<typeof client.chat.pins.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChatPinsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchChatPinsMutationKey() {
  return ['chat', '/chat/pins', 'PATCH'] as const
}

export function getPatchChatPinsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.pins.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chat.pins.patch>[0]
      options: Parameters<typeof client.chat.pins.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChatPinsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.pins.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChatPins<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.pins.patch>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.chat.pins.patch>[0]
            options: Parameters<typeof client.chat.pins.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChatPinsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChatColorQueryKey(options: Parameters<typeof client.chat.color.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/color', keyArgs] as const
}

export function getChatColorQueryOptions(options: Parameters<typeof client.chat.color.get>[0]) {
  return {
    queryKey: getChatColorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chat.color.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChatColor<
  TData = Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.color.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
          ReturnType<typeof getChatColorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.color.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChatColorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chat.color.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChatColorMutationKey() {
  return ['chat', '/chat/color', 'PUT'] as const
}

export function getPutChatColorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.color.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chat.color.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chat.color.put>[0]
      options: Parameters<typeof client.chat.color.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChatColorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chat.color.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChatColor<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.color.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chat.color.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.chat.color.put>[0]
            options: Parameters<typeof client.chat.color.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChatColorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClipsQueryKey(options?: Parameters<typeof client.clips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clips', '/clips', keyArgs] as const
}

export function getClipsQueryOptions(options?: Parameters<typeof client.clips.get>[0]) {
  return {
    queryKey: getClipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClips<
  TData = Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
          ReturnType<typeof getClipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clips.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostClipsMutationKey() {
  return ['clips', '/clips', 'POST'] as const
}

export function getPostClipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clips.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.clips.post>[0]
      options: Parameters<typeof client.clips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClips<
  TError = Exclude<Awaited<ReturnType<typeof client.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.clips.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.clips.post>[0]
            options: Parameters<typeof client.clips.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVideosClipsMutationKey() {
  return ['videos', '/videos/clips', 'POST'] as const
}

export function getPostVideosClipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.videos.clips.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.videos.clips.post>[0]
      options: Parameters<typeof client.videos.clips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosClipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos.clips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideosClips<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.videos.clips.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.videos.clips.post>[0]
            options: Parameters<typeof client.videos.clips.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideosClipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClipsDownloadsQueryKey(
  options: Parameters<typeof client.clips.downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clips', '/clips/downloads', keyArgs] as const
}

export function getClipsDownloadsQueryOptions(
  options: Parameters<typeof client.clips.downloads.get>[0],
) {
  return {
    queryKey: getClipsDownloadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.clips.downloads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useClipsDownloads<
  TData = Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clips.downloads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
          ReturnType<typeof getClipsDownloadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.clips.downloads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getClipsDownloadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.clips.downloads.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsubConduitsQueryKey() {
  return ['eventsub', '/eventsub/conduits'] as const
}

export function getEventsubConduitsQueryOptions(
  options?: Parameters<typeof client.eventsub.conduits.get>[0],
) {
  return {
    queryKey: getEventsubConduitsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eventsub.conduits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsubConduits<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.conduits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsubConduitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventsub.conduits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsubConduitsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eventsub.conduits.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEventsubConduitsMutationKey() {
  return ['eventsub', '/eventsub/conduits', 'POST'] as const
}

export function getPostEventsubConduitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventsub.conduits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventsub.conduits.post>[0]
      options?: Parameters<typeof client.eventsub.conduits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsubConduitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsub.conduits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsubConduits<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eventsub.conduits.post>[0]
            options?: Parameters<typeof client.eventsub.conduits.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsubConduitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEventsubConduitsMutationKey() {
  return ['eventsub', '/eventsub/conduits', 'DELETE'] as const
}

export function getDeleteEventsubConduitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventsub.conduits.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.eventsub.conduits.delete>[0]
      options: Parameters<typeof client.eventsub.conduits.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsubConduitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsub.conduits.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsubConduits<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.eventsub.conduits.delete>[0]
            options: Parameters<typeof client.eventsub.conduits.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsubConduitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchEventsubConduitsMutationKey() {
  return ['eventsub', '/eventsub/conduits', 'PATCH'] as const
}

export function getPatchEventsubConduitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.eventsub.conduits.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.eventsub.conduits.patch>[0]
      options?: Parameters<typeof client.eventsub.conduits.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventsubConduitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsub.conduits.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventsubConduits<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eventsub.conduits.patch>[0]
            options?: Parameters<typeof client.eventsub.conduits.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventsubConduitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsubConduitsShardsQueryKey(
  options: Parameters<typeof client.eventsub.conduits.shards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventsub', '/eventsub/conduits/shards', keyArgs] as const
}

export function getEventsubConduitsShardsQueryOptions(
  options: Parameters<typeof client.eventsub.conduits.shards.get>[0],
) {
  return {
    queryKey: getEventsubConduitsShardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eventsub.conduits.shards.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsubConduitsShards<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsubConduitsShardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eventsub.conduits.shards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsubConduitsShardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eventsub.conduits.shards.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchEventsubConduitsShardsMutationKey() {
  return ['eventsub', '/eventsub/conduits/shards', 'PATCH'] as const
}

export function getPatchEventsubConduitsShardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eventsub.conduits.shards.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eventsub.conduits.shards.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eventsub.conduits.shards.patch>[0]
      options?: Parameters<typeof client.eventsub.conduits.shards.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventsubConduitsShardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsub.conduits.shards.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventsubConduitsShards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eventsub.conduits.shards.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.conduits.shards.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eventsub.conduits.shards.patch>[0]
            options?: Parameters<typeof client.eventsub.conduits.shards.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventsubConduitsShardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContentClassificationLabelsQueryKey(
  options?: Parameters<typeof client.content_classification_labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_classification_labels', '/content_classification_labels', keyArgs] as const
}

export function getContentClassificationLabelsQueryOptions(
  options?: Parameters<typeof client.content_classification_labels.get>[0],
) {
  return {
    queryKey: getContentClassificationLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.content_classification_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContentClassificationLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_classification_labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.content_classification_labels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.content_classification_labels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.content_classification_labels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentClassificationLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_classification_labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContentClassificationLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.content_classification_labels.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEntitlementsDropsQueryKey(
  options?: Parameters<typeof client.entitlements.drops.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entitlements', '/entitlements/drops', keyArgs] as const
}

export function getEntitlementsDropsQueryOptions(
  options?: Parameters<typeof client.entitlements.drops.get>[0],
) {
  return {
    queryKey: getEntitlementsDropsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.entitlements.drops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEntitlementsDrops<
  TData = Extract<
    Awaited<ReturnType<typeof client.entitlements.drops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entitlements.drops.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.entitlements.drops.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.entitlements.drops.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEntitlementsDropsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entitlements.drops.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEntitlementsDropsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.entitlements.drops.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchEntitlementsDropsMutationKey() {
  return ['entitlements', '/entitlements/drops', 'PATCH'] as const
}

export function getPatchEntitlementsDropsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.entitlements.drops.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.entitlements.drops.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.entitlements.drops.patch>[0]
      options?: Parameters<typeof client.entitlements.drops.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEntitlementsDropsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entitlements.drops.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEntitlementsDrops<
  TError = Exclude<Awaited<ReturnType<typeof client.entitlements.drops.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.entitlements.drops.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.entitlements.drops.patch>[0]
            options?: Parameters<typeof client.entitlements.drops.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEntitlementsDropsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtensionsConfigurationsQueryKey(
  options: Parameters<typeof client.extensions.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/configurations', keyArgs] as const
}

export function getExtensionsConfigurationsQueryOptions(
  options: Parameters<typeof client.extensions.configurations.get>[0],
) {
  return {
    queryKey: getExtensionsConfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.configurations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionsConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.configurations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.configurations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.extensions.configurations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionsConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsConfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.configurations.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutExtensionsConfigurationsMutationKey() {
  return ['extensions', '/extensions/configurations', 'PUT'] as const
}

export function getPutExtensionsConfigurationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.configurations.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.extensions.configurations.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.extensions.configurations.put>[0]
      options?: Parameters<typeof client.extensions.configurations.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtensionsConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions.configurations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtensionsConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.configurations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.configurations.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.extensions.configurations.put>[0]
            options?: Parameters<typeof client.extensions.configurations.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtensionsConfigurationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutExtensionsRequiredConfigurationMutationKey() {
  return ['extensions', '/extensions/required_configuration', 'PUT'] as const
}

export function getPutExtensionsRequiredConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.extensions.required_configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.extensions.required_configuration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.extensions.required_configuration.put>[0]
      options: Parameters<typeof client.extensions.required_configuration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutExtensionsRequiredConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions.required_configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutExtensionsRequiredConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.extensions.required_configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.required_configuration.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.extensions.required_configuration.put>[0]
            options: Parameters<typeof client.extensions.required_configuration.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutExtensionsRequiredConfigurationMutationOptions<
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

export function getPostExtensionsPubsubMutationKey() {
  return ['extensions', '/extensions/pubsub', 'POST'] as const
}

export function getPostExtensionsPubsubMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.pubsub.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.pubsub.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extensions.pubsub.post>[0]
      options?: Parameters<typeof client.extensions.pubsub.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtensionsPubsubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions.pubsub.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtensionsPubsub<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.pubsub.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.pubsub.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.extensions.pubsub.post>[0]
            options?: Parameters<typeof client.extensions.pubsub.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtensionsPubsubMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtensionsLiveQueryKey(
  options: Parameters<typeof client.extensions.live.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/live', keyArgs] as const
}

export function getExtensionsLiveQueryOptions(
  options: Parameters<typeof client.extensions.live.get>[0],
) {
  return {
    queryKey: getExtensionsLiveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.live.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionsLive<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.live.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
          ReturnType<typeof getExtensionsLiveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.live.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsLiveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.live.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtensionsJwtSecretsQueryKey() {
  return ['extensions', '/extensions/jwt/secrets'] as const
}

export function getExtensionsJwtSecretsQueryOptions(
  options?: Parameters<typeof client.extensions.jwt.secrets.get>[0],
) {
  return {
    queryKey: getExtensionsJwtSecretsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.jwt.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionsJwtSecrets<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionsJwtSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extensions.jwt.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsJwtSecretsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.jwt.secrets.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostExtensionsJwtSecretsMutationKey() {
  return ['extensions', '/extensions/jwt/secrets', 'POST'] as const
}

export function getPostExtensionsJwtSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.jwt.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.extensions.jwt.secrets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.extensions.jwt.secrets.post>[0]
      options: Parameters<typeof client.extensions.jwt.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtensionsJwtSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions.jwt.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtensionsJwtSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.jwt.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.jwt.secrets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.extensions.jwt.secrets.post>[0]
            options: Parameters<typeof client.extensions.jwt.secrets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtensionsJwtSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostExtensionsChatMutationKey() {
  return ['extensions', '/extensions/chat', 'POST'] as const
}

export function getPostExtensionsChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.chat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.extensions.chat.post>[0]
      options: Parameters<typeof client.extensions.chat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExtensionsChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.extensions.chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostExtensionsChat<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.extensions.chat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.extensions.chat.post>[0]
            options: Parameters<typeof client.extensions.chat.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExtensionsChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExtensionsQueryKey(options: Parameters<typeof client.extensions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions', keyArgs] as const
}

export function getExtensionsQueryOptions(options: Parameters<typeof client.extensions.get>[0]) {
  return {
    queryKey: getExtensionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
          ReturnType<typeof getExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getExtensionsReleasedQueryKey(
  options: Parameters<typeof client.extensions.released.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/released', keyArgs] as const
}

export function getExtensionsReleasedQueryOptions(
  options: Parameters<typeof client.extensions.released.get>[0],
) {
  return {
    queryKey: getExtensionsReleasedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.extensions.released.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useExtensionsReleased<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.released.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.released.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.extensions.released.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.extensions.released.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getExtensionsReleasedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.released.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getExtensionsReleasedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.extensions.released.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBitsExtensionsQueryKey(
  options?: Parameters<typeof client.bits.extensions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/extensions', keyArgs] as const
}

export function getBitsExtensionsQueryOptions(
  options?: Parameters<typeof client.bits.extensions.get>[0],
) {
  return {
    queryKey: getBitsExtensionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bits.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBitsExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
          ReturnType<typeof getBitsExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bits.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBitsExtensionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bits.extensions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBitsExtensionsMutationKey() {
  return ['bits', '/bits/extensions', 'PUT'] as const
}

export function getPutBitsExtensionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bits.extensions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bits.extensions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bits.extensions.put>[0]
      options?: Parameters<typeof client.bits.extensions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBitsExtensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bits.extensions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBitsExtensions<
  TError = Exclude<Awaited<ReturnType<typeof client.bits.extensions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bits.extensions.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.bits.extensions.put>[0]
            options?: Parameters<typeof client.bits.extensions.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBitsExtensionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsubSubscriptionsQueryKey(
  options?: Parameters<typeof client.eventsub.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventsub', '/eventsub/subscriptions', keyArgs] as const
}

export function getEventsubSubscriptionsQueryOptions(
  options?: Parameters<typeof client.eventsub.subscriptions.get>[0],
) {
  return {
    queryKey: getEventsubSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.eventsub.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsubSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsubSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventsub.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsubSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.eventsub.subscriptions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostEventsubSubscriptionsMutationKey() {
  return ['eventsub', '/eventsub/subscriptions', 'POST'] as const
}

export function getPostEventsubSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eventsub.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.eventsub.subscriptions.post>[0]
      options?: Parameters<typeof client.eventsub.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsubSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsub.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEventsubSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.eventsub.subscriptions.post>[0]
            options?: Parameters<typeof client.eventsub.subscriptions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEventsubSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEventsubSubscriptionsMutationKey() {
  return ['eventsub', '/eventsub/subscriptions', 'DELETE'] as const
}

export function getDeleteEventsubSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.eventsub.subscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.eventsub.subscriptions.delete>[0]
      options: Parameters<typeof client.eventsub.subscriptions.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsubSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.eventsub.subscriptions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsubSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.eventsub.subscriptions.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.eventsub.subscriptions.delete>[0]
            options: Parameters<typeof client.eventsub.subscriptions.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsubSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGamesTopQueryKey(options?: Parameters<typeof client.games.top.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/top', keyArgs] as const
}

export function getGamesTopQueryOptions(options?: Parameters<typeof client.games.top.get>[0]) {
  return {
    queryKey: getGamesTopQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGamesTop<
  TData = Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesTopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesTopQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.top.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGamesQueryKey(options?: Parameters<typeof client.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games', keyArgs] as const
}

export function getGamesQueryOptions(options?: Parameters<typeof client.games.get>[0]) {
  return {
    queryKey: getGamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
          ReturnType<typeof getGamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.games.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGoalsQueryKey(options: Parameters<typeof client.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals', keyArgs] as const
}

export function getGoalsQueryOptions(options: Parameters<typeof client.goals.get>[0]) {
  return {
    queryKey: getGoalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.goals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
          ReturnType<typeof getGoalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGoalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.goals.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGuestStarChannelSettingsQueryKey(
  options: Parameters<typeof client.guest_star.channel_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['guest_star', '/guest_star/channel_settings', keyArgs] as const
}

export function getGuestStarChannelSettingsQueryOptions(
  options: Parameters<typeof client.guest_star.channel_settings.get>[0],
) {
  return {
    queryKey: getGuestStarChannelSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.guest_star.channel_settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGuestStarChannelSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGuestStarChannelSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.guest_star.channel_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGuestStarChannelSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.guest_star.channel_settings.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGuestStarChannelSettingsMutationKey() {
  return ['guest_star', '/guest_star/channel_settings', 'PUT'] as const
}

export function getPutGuestStarChannelSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.guest_star.channel_settings.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.guest_star.channel_settings.put>[0]
      options: Parameters<typeof client.guest_star.channel_settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGuestStarChannelSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.channel_settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGuestStarChannelSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.channel_settings.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.guest_star.channel_settings.put>[0]
            options: Parameters<typeof client.guest_star.channel_settings.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGuestStarChannelSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGuestStarSessionQueryKey(
  options: Parameters<typeof client.guest_star.session.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['guest_star', '/guest_star/session', keyArgs] as const
}

export function getGuestStarSessionQueryOptions(
  options: Parameters<typeof client.guest_star.session.get>[0],
) {
  return {
    queryKey: getGuestStarSessionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.guest_star.session.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGuestStarSession<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.session.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.session.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.guest_star.session.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGuestStarSessionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.guest_star.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGuestStarSessionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.guest_star.session.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGuestStarSessionMutationKey() {
  return ['guest_star', '/guest_star/session', 'POST'] as const
}

export function getPostGuestStarSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.session.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.session.post>[0]
      options: Parameters<typeof client.guest_star.session.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGuestStarSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.session.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGuestStarSession<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.session.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.session.post>[0]
            options: Parameters<typeof client.guest_star.session.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGuestStarSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGuestStarSessionMutationKey() {
  return ['guest_star', '/guest_star/session', 'DELETE'] as const
}

export function getDeleteGuestStarSessionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.session.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.session.delete>[0]
      options: Parameters<typeof client.guest_star.session.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGuestStarSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGuestStarSession<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.session.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.session.delete>[0]
            options: Parameters<typeof client.guest_star.session.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGuestStarSessionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGuestStarInvitesQueryKey(
  options: Parameters<typeof client.guest_star.invites.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['guest_star', '/guest_star/invites', keyArgs] as const
}

export function getGuestStarInvitesQueryOptions(
  options: Parameters<typeof client.guest_star.invites.get>[0],
) {
  return {
    queryKey: getGuestStarInvitesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.guest_star.invites.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGuestStarInvites<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.invites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.invites.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.guest_star.invites.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGuestStarInvitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.guest_star.invites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGuestStarInvitesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.guest_star.invites.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostGuestStarInvitesMutationKey() {
  return ['guest_star', '/guest_star/invites', 'POST'] as const
}

export function getPostGuestStarInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.invites.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.invites.post>[0]
      options: Parameters<typeof client.guest_star.invites.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGuestStarInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGuestStarInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.invites.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.invites.post>[0]
            options: Parameters<typeof client.guest_star.invites.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGuestStarInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGuestStarInvitesMutationKey() {
  return ['guest_star', '/guest_star/invites', 'DELETE'] as const
}

export function getDeleteGuestStarInvitesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.invites.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.invites.delete>[0]
      options: Parameters<typeof client.guest_star.invites.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGuestStarInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.invites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGuestStarInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.invites.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.invites.delete>[0]
            options: Parameters<typeof client.guest_star.invites.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGuestStarInvitesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGuestStarSlotMutationKey() {
  return ['guest_star', '/guest_star/slot', 'POST'] as const
}

export function getPostGuestStarSlotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.slot.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.slot.post>[0]
      options: Parameters<typeof client.guest_star.slot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGuestStarSlotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.slot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGuestStarSlot<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.guest_star.slot.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.slot.post>[0]
            options: Parameters<typeof client.guest_star.slot.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGuestStarSlotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGuestStarSlotMutationKey() {
  return ['guest_star', '/guest_star/slot', 'DELETE'] as const
}

export function getDeleteGuestStarSlotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.slot.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.slot.delete>[0]
      options: Parameters<typeof client.guest_star.slot.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGuestStarSlotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.slot.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGuestStarSlot<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.slot.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.slot.delete>[0]
            options: Parameters<typeof client.guest_star.slot.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGuestStarSlotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchGuestStarSlotMutationKey() {
  return ['guest_star', '/guest_star/slot', 'PATCH'] as const
}

export function getPatchGuestStarSlotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.slot.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.slot.patch>[0]
      options: Parameters<typeof client.guest_star.slot.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGuestStarSlotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.slot.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGuestStarSlot<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.slot.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.slot.patch>[0]
            options: Parameters<typeof client.guest_star.slot.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGuestStarSlotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchGuestStarSlotSettingsMutationKey() {
  return ['guest_star', '/guest_star/slot_settings', 'PATCH'] as const
}

export function getPatchGuestStarSlotSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.slot_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.guest_star.slot_settings.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.guest_star.slot_settings.patch>[0]
      options: Parameters<typeof client.guest_star.slot_settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGuestStarSlotSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.guest_star.slot_settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGuestStarSlotSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.slot_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.guest_star.slot_settings.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.guest_star.slot_settings.patch>[0]
            options: Parameters<typeof client.guest_star.slot_settings.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGuestStarSlotSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHypetrainStatusQueryKey(
  options: Parameters<typeof client.hypetrain.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hypetrain', '/hypetrain/status', keyArgs] as const
}

export function getHypetrainStatusQueryOptions(
  options: Parameters<typeof client.hypetrain.status.get>[0],
) {
  return {
    queryKey: getHypetrainStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hypetrain.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHypetrainStatus<
  TData = Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypetrain.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
          ReturnType<typeof getHypetrainStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hypetrain.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHypetrainStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hypetrain.status.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModerationEnforcementsStatusMutationKey() {
  return ['moderation', '/moderation/enforcements/status', 'POST'] as const
}

export function getPostModerationEnforcementsStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.enforcements.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.enforcements.status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.enforcements.status.post>[0]
      options: Parameters<typeof client.moderation.enforcements.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationEnforcementsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.enforcements.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationEnforcementsStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.enforcements.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.enforcements.status.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.enforcements.status.post>[0]
            options: Parameters<typeof client.moderation.enforcements.status.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationEnforcementsStatusMutationOptions<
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

export function getPostModerationAutomodMessageMutationKey() {
  return ['moderation', '/moderation/automod/message', 'POST'] as const
}

export function getPostModerationAutomodMessageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.message.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.automod.message.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.automod.message.post>[0]
      options?: Parameters<typeof client.moderation.automod.message.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationAutomodMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.automod.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationAutomodMessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.message.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.automod.message.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.automod.message.post>[0]
            options?: Parameters<typeof client.moderation.automod.message.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationAutomodMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationAutomodSettingsQueryKey(
  options: Parameters<typeof client.moderation.automod.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/automod/settings', keyArgs] as const
}

export function getModerationAutomodSettingsQueryOptions(
  options: Parameters<typeof client.moderation.automod.settings.get>[0],
) {
  return {
    queryKey: getModerationAutomodSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.automod.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationAutomodSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.settings.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationAutomodSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.automod.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationAutomodSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.automod.settings.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutModerationAutomodSettingsMutationKey() {
  return ['moderation', '/moderation/automod/settings', 'PUT'] as const
}

export function getPutModerationAutomodSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.settings.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.automod.settings.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.automod.settings.put>[0]
      options: Parameters<typeof client.moderation.automod.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutModerationAutomodSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.automod.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutModerationAutomodSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.settings.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.automod.settings.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.automod.settings.put>[0]
            options: Parameters<typeof client.moderation.automod.settings.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutModerationAutomodSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationBannedQueryKey(
  options: Parameters<typeof client.moderation.banned.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/banned', keyArgs] as const
}

export function getModerationBannedQueryOptions(
  options: Parameters<typeof client.moderation.banned.get>[0],
) {
  return {
    queryKey: getModerationBannedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.banned.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationBanned<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.banned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.banned.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.banned.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.banned.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationBannedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.banned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationBannedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.banned.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModerationBansMutationKey() {
  return ['moderation', '/moderation/bans', 'POST'] as const
}

export function getPostModerationBansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.bans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.bans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.bans.post>[0]
      options: Parameters<typeof client.moderation.bans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationBansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.bans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationBans<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.bans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.moderation.bans.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.bans.post>[0]
            options: Parameters<typeof client.moderation.bans.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationBansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteModerationBansMutationKey() {
  return ['moderation', '/moderation/bans', 'DELETE'] as const
}

export function getDeleteModerationBansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.bans.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.bans.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.bans.delete>[0]
      options: Parameters<typeof client.moderation.bans.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModerationBansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.bans.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModerationBans<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.bans.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.bans.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.bans.delete>[0]
            options: Parameters<typeof client.moderation.bans.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModerationBansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationUnbanRequestsQueryKey(
  options: Parameters<typeof client.moderation.unban_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/unban_requests', keyArgs] as const
}

export function getModerationUnbanRequestsQueryOptions(
  options: Parameters<typeof client.moderation.unban_requests.get>[0],
) {
  return {
    queryKey: getModerationUnbanRequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.unban_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationUnbanRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unban_requests.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationUnbanRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.unban_requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationUnbanRequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.unban_requests.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchModerationUnbanRequestsMutationKey() {
  return ['moderation', '/moderation/unban_requests', 'PATCH'] as const
}

export function getPatchModerationUnbanRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.unban_requests.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.unban_requests.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.unban_requests.patch>[0]
      options: Parameters<typeof client.moderation.unban_requests.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchModerationUnbanRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.unban_requests.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchModerationUnbanRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.unban_requests.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.unban_requests.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.unban_requests.patch>[0]
            options: Parameters<typeof client.moderation.unban_requests.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchModerationUnbanRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationBlockedTermsQueryKey(
  options: Parameters<typeof client.moderation.blocked_terms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/blocked_terms', keyArgs] as const
}

export function getModerationBlockedTermsQueryOptions(
  options: Parameters<typeof client.moderation.blocked_terms.get>[0],
) {
  return {
    queryKey: getModerationBlockedTermsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.blocked_terms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationBlockedTerms<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationBlockedTermsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.blocked_terms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationBlockedTermsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.blocked_terms.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModerationBlockedTermsMutationKey() {
  return ['moderation', '/moderation/blocked_terms', 'POST'] as const
}

export function getPostModerationBlockedTermsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.blocked_terms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.blocked_terms.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.blocked_terms.post>[0]
      options: Parameters<typeof client.moderation.blocked_terms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationBlockedTermsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.blocked_terms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationBlockedTerms<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.blocked_terms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.blocked_terms.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.blocked_terms.post>[0]
            options: Parameters<typeof client.moderation.blocked_terms.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationBlockedTermsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteModerationBlockedTermsMutationKey() {
  return ['moderation', '/moderation/blocked_terms', 'DELETE'] as const
}

export function getDeleteModerationBlockedTermsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.blocked_terms.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.blocked_terms.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.blocked_terms.delete>[0]
      options: Parameters<typeof client.moderation.blocked_terms.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModerationBlockedTermsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.blocked_terms.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModerationBlockedTerms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.blocked_terms.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.blocked_terms.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.blocked_terms.delete>[0]
            options: Parameters<typeof client.moderation.blocked_terms.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModerationBlockedTermsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteModerationChatMutationKey() {
  return ['moderation', '/moderation/chat', 'DELETE'] as const
}

export function getDeleteModerationChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.chat.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.chat.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.chat.delete>[0]
      options: Parameters<typeof client.moderation.chat.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModerationChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.chat.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModerationChat<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.chat.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.chat.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.chat.delete>[0]
            options: Parameters<typeof client.moderation.chat.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModerationChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationChannelsQueryKey(
  options: Parameters<typeof client.moderation.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/channels', keyArgs] as const
}

export function getModerationChannelsQueryOptions(
  options: Parameters<typeof client.moderation.channels.get>[0],
) {
  return {
    queryKey: getModerationChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.channels.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.channels.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getModerationModeratorsQueryKey(
  options: Parameters<typeof client.moderation.moderators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/moderators', keyArgs] as const
}

export function getModerationModeratorsQueryOptions(
  options: Parameters<typeof client.moderation.moderators.get>[0],
) {
  return {
    queryKey: getModerationModeratorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.moderators.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationModerators<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.moderators.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.moderators.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationModeratorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.moderators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationModeratorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.moderators.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModerationModeratorsMutationKey() {
  return ['moderation', '/moderation/moderators', 'POST'] as const
}

export function getPostModerationModeratorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.moderators.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.moderators.post>[0]
      options: Parameters<typeof client.moderation.moderators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.moderators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationModerators<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.moderators.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.moderators.post>[0]
            options: Parameters<typeof client.moderation.moderators.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationModeratorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteModerationModeratorsMutationKey() {
  return ['moderation', '/moderation/moderators', 'DELETE'] as const
}

export function getDeleteModerationModeratorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.moderators.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.moderators.delete>[0]
      options: Parameters<typeof client.moderation.moderators.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModerationModeratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.moderators.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModerationModerators<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.moderators.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.moderators.delete>[0]
            options: Parameters<typeof client.moderation.moderators.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModerationModeratorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelsVipsQueryKey(options: Parameters<typeof client.channels.vips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/vips', keyArgs] as const
}

export function getChannelsVipsQueryOptions(
  options: Parameters<typeof client.channels.vips.get>[0],
) {
  return {
    queryKey: getChannelsVipsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.channels.vips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChannelsVips<
  TData = Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
          ReturnType<typeof getChannelsVipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.vips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChannelsVipsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.channels.vips.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostChannelsVipsMutationKey() {
  return ['channels', '/channels/vips', 'POST'] as const
}

export function getPostChannelsVipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.vips.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.channels.vips.post>[0]
      options: Parameters<typeof client.channels.vips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelsVipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.vips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelsVips<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.vips.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.channels.vips.post>[0]
            options: Parameters<typeof client.channels.vips.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelsVipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChannelsVipsMutationKey() {
  return ['channels', '/channels/vips', 'DELETE'] as const
}

export function getDeleteChannelsVipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channels.vips.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.channels.vips.delete>[0]
      options: Parameters<typeof client.channels.vips.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChannelsVipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channels.vips.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChannelsVips<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.channels.vips.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.channels.vips.delete>[0]
            options: Parameters<typeof client.channels.vips.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChannelsVipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModerationShieldModeQueryKey(
  options: Parameters<typeof client.moderation.shield_mode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/shield_mode', keyArgs] as const
}

export function getModerationShieldModeQueryOptions(
  options: Parameters<typeof client.moderation.shield_mode.get>[0],
) {
  return {
    queryKey: getModerationShieldModeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.moderation.shield_mode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModerationShieldMode<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.shield_mode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.shield_mode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.shield_mode.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.moderation.shield_mode.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModerationShieldModeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.shield_mode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModerationShieldModeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.moderation.shield_mode.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutModerationShieldModeMutationKey() {
  return ['moderation', '/moderation/shield_mode', 'PUT'] as const
}

export function getPutModerationShieldModeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.shield_mode.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.shield_mode.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.shield_mode.put>[0]
      options: Parameters<typeof client.moderation.shield_mode.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutModerationShieldModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.shield_mode.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutModerationShieldMode<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.shield_mode.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.shield_mode.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.shield_mode.put>[0]
            options: Parameters<typeof client.moderation.shield_mode.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutModerationShieldModeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationWarningsMutationKey() {
  return ['moderation', '/moderation/warnings', 'POST'] as const
}

export function getPostModerationWarningsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.warnings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.warnings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.warnings.post>[0]
      options: Parameters<typeof client.moderation.warnings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationWarningsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.warnings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.warnings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.warnings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.warnings.post>[0]
            options: Parameters<typeof client.moderation.warnings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationWarningsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostModerationSuspiciousUsersMutationKey() {
  return ['moderation', '/moderation/suspicious_users', 'POST'] as const
}

export function getPostModerationSuspiciousUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.suspicious_users.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.suspicious_users.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.moderation.suspicious_users.post>[0]
      options: Parameters<typeof client.moderation.suspicious_users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModerationSuspiciousUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.suspicious_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModerationSuspiciousUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.suspicious_users.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.suspicious_users.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.moderation.suspicious_users.post>[0]
            options: Parameters<typeof client.moderation.suspicious_users.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostModerationSuspiciousUsersMutationOptions<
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

export function getDeleteModerationSuspiciousUsersMutationKey() {
  return ['moderation', '/moderation/suspicious_users', 'DELETE'] as const
}

export function getDeleteModerationSuspiciousUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.suspicious_users.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.suspicious_users.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.moderation.suspicious_users.delete>[0]
      options: Parameters<typeof client.moderation.suspicious_users.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteModerationSuspiciousUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.moderation.suspicious_users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteModerationSuspiciousUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.suspicious_users.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.moderation.suspicious_users.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.moderation.suspicious_users.delete>[0]
            options: Parameters<typeof client.moderation.suspicious_users.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteModerationSuspiciousUsersMutationOptions<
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

export function getPollsQueryKey(options: Parameters<typeof client.polls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['polls', '/polls', keyArgs] as const
}

export function getPollsQueryOptions(options: Parameters<typeof client.polls.get>[0]) {
  return {
    queryKey: getPollsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.polls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePolls<
  TData = Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.polls.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
          ReturnType<typeof getPollsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.polls.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPollsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.polls.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPollsMutationKey() {
  return ['polls', '/polls', 'POST'] as const
}

export function getPostPollsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.polls.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.polls.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.polls.post>[0]
      options?: Parameters<typeof client.polls.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPollsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.polls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolls<
  TError = Exclude<Awaited<ReturnType<typeof client.polls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.polls.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.polls.post>[0]
            options?: Parameters<typeof client.polls.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPollsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPollsMutationKey() {
  return ['polls', '/polls', 'PATCH'] as const
}

export function getPatchPollsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.polls.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.polls.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.polls.patch>[0]
      options?: Parameters<typeof client.polls.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPollsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.polls.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPolls<
  TError = Exclude<Awaited<ReturnType<typeof client.polls.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.polls.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.polls.patch>[0]
            options?: Parameters<typeof client.polls.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPollsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPredictionsQueryKey(options: Parameters<typeof client.predictions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predictions', '/predictions', keyArgs] as const
}

export function getPredictionsQueryOptions(options: Parameters<typeof client.predictions.get>[0]) {
  return {
    queryKey: getPredictionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.predictions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePredictions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
          ReturnType<typeof getPredictionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPredictionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.predictions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPredictionsMutationKey() {
  return ['predictions', '/predictions', 'POST'] as const
}

export function getPostPredictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.predictions.post>[0]
      options?: Parameters<typeof client.predictions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.predictions.post>[0]
            options?: Parameters<typeof client.predictions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPredictionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPredictionsMutationKey() {
  return ['predictions', '/predictions', 'PATCH'] as const
}

export function getPatchPredictionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.predictions.patch>[0]
      options?: Parameters<typeof client.predictions.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predictions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.predictions.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.predictions.patch>[0]
            options?: Parameters<typeof client.predictions.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPredictionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRaidsMutationKey() {
  return ['raids', '/raids', 'POST'] as const
}

export function getPostRaidsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.raids.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.raids.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.raids.post>[0]
      options?: Parameters<typeof client.raids.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRaidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.raids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRaids<
  TError = Exclude<Awaited<ReturnType<typeof client.raids.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.raids.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.raids.post>[0]
            options?: Parameters<typeof client.raids.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRaidsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRaidsMutationKey() {
  return ['raids', '/raids', 'DELETE'] as const
}

export function getDeleteRaidsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.raids.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.raids.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.raids.delete>[0]
      options: Parameters<typeof client.raids.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRaidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.raids.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRaids<
  TError = Exclude<Awaited<ReturnType<typeof client.raids.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.raids.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.raids.delete>[0]
            options: Parameters<typeof client.raids.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRaidsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScheduleQueryKey(options: Parameters<typeof client.schedule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule', keyArgs] as const
}

export function getScheduleQueryOptions(options: Parameters<typeof client.schedule.get>[0]) {
  return {
    queryKey: getScheduleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          ReturnType<typeof getScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedule.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScheduleIcalendarQueryKey(
  options: Parameters<typeof client.schedule.icalendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule/icalendar', keyArgs] as const
}

export function getScheduleIcalendarQueryOptions(
  options: Parameters<typeof client.schedule.icalendar.get>[0],
) {
  return {
    queryKey: getScheduleIcalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedule.icalendar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScheduleIcalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedule.icalendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.icalendar.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedule.icalendar.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedule.icalendar.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduleIcalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.icalendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduleIcalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedule.icalendar.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchScheduleSettingsMutationKey() {
  return ['schedule', '/schedule/settings', 'PATCH'] as const
}

export function getPatchScheduleSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.schedule.settings.patch>[0]
      options: Parameters<typeof client.schedule.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScheduleSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScheduleSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedule.settings.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.schedule.settings.patch>[0]
            options: Parameters<typeof client.schedule.settings.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScheduleSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScheduleSegmentMutationKey() {
  return ['schedule', '/schedule/segment', 'POST'] as const
}

export function getPostScheduleSegmentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.segment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schedule.segment.post>[0]
      options: Parameters<typeof client.schedule.segment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduleSegmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule.segment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScheduleSegment<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedule.segment.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.schedule.segment.post>[0]
            options: Parameters<typeof client.schedule.segment.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScheduleSegmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScheduleSegmentMutationKey() {
  return ['schedule', '/schedule/segment', 'DELETE'] as const
}

export function getDeleteScheduleSegmentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.segment.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.schedule.segment.delete>[0]
      options: Parameters<typeof client.schedule.segment.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScheduleSegmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule.segment.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScheduleSegment<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedule.segment.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.schedule.segment.delete>[0]
            options: Parameters<typeof client.schedule.segment.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScheduleSegmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchScheduleSegmentMutationKey() {
  return ['schedule', '/schedule/segment', 'PATCH'] as const
}

export function getPatchScheduleSegmentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.segment.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schedule.segment.patch>[0]
      options: Parameters<typeof client.schedule.segment.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScheduleSegmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule.segment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScheduleSegment<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedule.segment.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.schedule.segment.patch>[0]
            options: Parameters<typeof client.schedule.segment.patch>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScheduleSegmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchCategoriesQueryKey(
  options: Parameters<typeof client.search.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/categories', keyArgs] as const
}

export function getSearchCategoriesQueryOptions(
  options: Parameters<typeof client.search.categories.get>[0],
) {
  return {
    queryKey: getSearchCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.categories.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.categories.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchChannelsQueryKey(
  options: Parameters<typeof client.search.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/channels', keyArgs] as const
}

export function getSearchChannelsQueryOptions(
  options: Parameters<typeof client.search.channels.get>[0],
) {
  return {
    queryKey: getSearchChannelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchChannels<
  TData = Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.channels.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchChannelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchChannelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.channels.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStreamsKeyQueryKey(options: Parameters<typeof client.streams.key.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/key', keyArgs] as const
}

export function getStreamsKeyQueryOptions(options: Parameters<typeof client.streams.key.get>[0]) {
  return {
    queryKey: getStreamsKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.streams.key.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStreamsKey<
  TData = Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.key.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
          ReturnType<typeof getStreamsKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.streams.key.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStreamsKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.streams.key.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStreamsQueryKey(options?: Parameters<typeof client.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams', keyArgs] as const
}

export function getStreamsQueryOptions(options?: Parameters<typeof client.streams.get>[0]) {
  return {
    queryKey: getStreamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStreams<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
          ReturnType<typeof getStreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStreamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.streams.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStreamsFollowedQueryKey(
  options: Parameters<typeof client.streams.followed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/followed', keyArgs] as const
}

export function getStreamsFollowedQueryOptions(
  options: Parameters<typeof client.streams.followed.get>[0],
) {
  return {
    queryKey: getStreamsFollowedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.streams.followed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStreamsFollowed<
  TData = Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.followed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
          ReturnType<typeof getStreamsFollowedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.streams.followed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStreamsFollowedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.streams.followed.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStreamsMarkersQueryKey(
  options?: Parameters<typeof client.streams.markers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/markers', keyArgs] as const
}

export function getStreamsMarkersQueryOptions(
  options?: Parameters<typeof client.streams.markers.get>[0],
) {
  return {
    queryKey: getStreamsMarkersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.streams.markers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStreamsMarkers<
  TData = Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.markers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
          ReturnType<typeof getStreamsMarkersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.markers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStreamsMarkersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.streams.markers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStreamsMarkersMutationKey() {
  return ['streams', '/streams/markers', 'POST'] as const
}

export function getPostStreamsMarkersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.markers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.streams.markers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.streams.markers.post>[0]
      options?: Parameters<typeof client.streams.markers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStreamsMarkersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.streams.markers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStreamsMarkers<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.markers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.streams.markers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.streams.markers.post>[0]
            options?: Parameters<typeof client.streams.markers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStreamsMarkersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSubscriptionsQueryKey(options: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions(
  options: Parameters<typeof client.subscriptions.get>[0],
) {
  return {
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
          ReturnType<typeof getSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSubscriptionsUserQueryKey(
  options: Parameters<typeof client.subscriptions.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/user', keyArgs] as const
}

export function getSubscriptionsUserQueryOptions(
  options: Parameters<typeof client.subscriptions.user.get>[0],
) {
  return {
    queryKey: getSubscriptionsUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.subscriptions.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSubscriptionsUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.user.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.user.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.subscriptions.user.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSubscriptionsUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSubscriptionsUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.subscriptions.user.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsStreamsQueryKey(options?: Parameters<typeof client.tags.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/streams', keyArgs] as const
}

export function getTagsStreamsQueryOptions(
  options?: Parameters<typeof client.tags.streams.get>[0],
) {
  return {
    queryKey: getTagsStreamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tags.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTagsStreams<
  TData = Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.streams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
          ReturnType<typeof getTagsStreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.streams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTagsStreamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tags.streams.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStreamsTagsQueryKey(options: Parameters<typeof client.streams.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/tags', keyArgs] as const
}

export function getStreamsTagsQueryOptions(options: Parameters<typeof client.streams.tags.get>[0]) {
  return {
    queryKey: getStreamsTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.streams.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStreamsTags<
  TData = Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getStreamsTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.streams.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStreamsTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.streams.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsChannelQueryKey(options: Parameters<typeof client.teams.channel.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/channel', keyArgs] as const
}

export function getTeamsChannelQueryOptions(
  options: Parameters<typeof client.teams.channel.get>[0],
) {
  return {
    queryKey: getTeamsChannelQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.channel.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsChannel<
  TData = Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.channel.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsChannelQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.teams.channel.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsChannelQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.channel.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions(options?: Parameters<typeof client.teams.get>[0]) {
  return {
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.teams.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUsersMutationKey() {
  return ['users', '/users', 'PUT'] as const
}

export function getPutUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.put>[0]
      options?: Parameters<typeof client.users.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.users.put>[0]
            options?: Parameters<typeof client.users.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthorizationUsersQueryKey(
  options: Parameters<typeof client.authorization.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorization', '/authorization/users', keyArgs] as const
}

export function getAuthorizationUsersQueryOptions(
  options: Parameters<typeof client.authorization.users.get>[0],
) {
  return {
    queryKey: getAuthorizationUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.authorization.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthorizationUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.authorization.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.authorization.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.authorization.users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthorizationUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authorization.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthorizationUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.authorization.users.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersBlocksQueryKey(options: Parameters<typeof client.users.blocks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/blocks', keyArgs] as const
}

export function getUsersBlocksQueryOptions(options: Parameters<typeof client.users.blocks.get>[0]) {
  return {
    queryKey: getUsersBlocksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.blocks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersBlocks<
  TData = Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersBlocksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.blocks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersBlocksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.blocks.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUsersBlocksMutationKey() {
  return ['users', '/users/blocks', 'PUT'] as const
}

export function getPutUsersBlocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.blocks.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.blocks.put>[0]
      options: Parameters<typeof client.users.blocks.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.blocks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.blocks.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.users.blocks.put>[0]
            options: Parameters<typeof client.users.blocks.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersBlocksMutationKey() {
  return ['users', '/users/blocks', 'DELETE'] as const
}

export function getDeleteUsersBlocksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.blocks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.users.blocks.delete>[0]
      options: Parameters<typeof client.users.blocks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.blocks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.blocks.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.users.blocks.delete>[0]
            options: Parameters<typeof client.users.blocks.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersBlocksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersExtensionsListQueryKey() {
  return ['users', '/users/extensions/list'] as const
}

export function getUsersExtensionsListQueryOptions(
  options?: Parameters<typeof client.users.extensions.list.get>[0],
) {
  return {
    queryKey: getUsersExtensionsListQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.extensions.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersExtensionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.extensions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.extensions.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.extensions.list.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersExtensionsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.extensions.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersExtensionsListQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.extensions.list.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersExtensionsQueryKey(
  options?: Parameters<typeof client.users.extensions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/extensions', keyArgs] as const
}

export function getUsersExtensionsQueryOptions(
  options?: Parameters<typeof client.users.extensions.get>[0],
) {
  return {
    queryKey: getUsersExtensionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersExtensionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.extensions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutUsersExtensionsMutationKey() {
  return ['users', '/users/extensions', 'PUT'] as const
}

export function getPutUsersExtensionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.extensions.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.extensions.put>[0]
      options?: Parameters<typeof client.users.extensions.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersExtensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.extensions.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersExtensions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.extensions.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.extensions.put>[0]
            options?: Parameters<typeof client.users.extensions.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersExtensionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideosQueryKey(options?: Parameters<typeof client.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos', keyArgs] as const
}

export function getVideosQueryOptions(options?: Parameters<typeof client.videos.get>[0]) {
  return {
    queryKey: getVideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVideos<
  TData = Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videos.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
          ReturnType<typeof getVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.videos.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVideosMutationKey() {
  return ['videos', '/videos', 'DELETE'] as const
}

export function getDeleteVideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.videos.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.videos.delete>[0]
      options: Parameters<typeof client.videos.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.videos.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.videos.delete>[0]
            options: Parameters<typeof client.videos.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWhispersMutationKey() {
  return ['whispers', '/whispers', 'POST'] as const
}

export function getPostWhispersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whispers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whispers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whispers.post>[0]
      options: Parameters<typeof client.whispers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhispersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whispers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWhispers<
  TError = Exclude<Awaited<ReturnType<typeof client.whispers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.whispers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.whispers.post>[0]
            options: Parameters<typeof client.whispers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhispersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
