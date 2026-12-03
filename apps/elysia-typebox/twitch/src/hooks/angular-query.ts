import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostChannelsCommercial<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.commercial.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChannelsCommercialMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChannelsAdsQueryKey(options: Parameters<typeof client.channels.ads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/ads', keyArgs] as const
}

export function getChannelsAdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.ads.get>>['error'], null>,
>(options: Parameters<typeof client.channels.ads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsAdsQueryKey>
  >({
    queryKey: getChannelsAdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.ads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelsAds<
  TData = Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.ads.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.ads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.ads.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsAdsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostChannelsAdsScheduleSnooze<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channels.ads.schedule.snooze.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChannelsAdsScheduleSnoozeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnalyticsExtensionsQueryKey(
  options?: Parameters<typeof client.analytics.extensions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/extensions', keyArgs] as const
}

export function getAnalyticsExtensionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.extensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.extensions.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsExtensionsQueryKey>
  >({
    queryKey: getAnalyticsExtensionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalyticsExtensions<
  TData = Extract<
    Awaited<ReturnType<typeof client.analytics.extensions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.extensions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.analytics.extensions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.extensions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnalyticsExtensionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnalyticsGamesQueryKey(
  options?: Parameters<typeof client.analytics.games.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/games', keyArgs] as const
}

export function getAnalyticsGamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.games.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.games.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsGamesQueryKey>
  >({
    queryKey: getAnalyticsGamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalyticsGames<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.games.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.analytics.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.games.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnalyticsGamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBitsLeaderboardQueryKey(
  options?: Parameters<typeof client.bits.leaderboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/leaderboard', keyArgs] as const
}

export function getBitsLeaderboardQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.leaderboard.get>>['error'], null>,
>(options?: Parameters<typeof client.bits.leaderboard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBitsLeaderboardQueryKey>
  >({
    queryKey: getBitsLeaderboardQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bits.leaderboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBitsLeaderboard<
  TData = Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.leaderboard.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bits.leaderboard.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBitsLeaderboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bits.leaderboard.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBitsLeaderboardQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBitsCheermotesQueryKey(
  options?: Parameters<typeof client.bits.cheermotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/cheermotes', keyArgs] as const
}

export function getBitsCheermotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.cheermotes.get>>['error'], null>,
>(options?: Parameters<typeof client.bits.cheermotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBitsCheermotesQueryKey>
  >({
    queryKey: getBitsCheermotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bits.cheermotes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBitsCheermotes<
  TData = Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.cheermotes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bits.cheermotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBitsCheermotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bits.cheermotes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBitsCheermotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBitsCustomPowerUpsQueryKey(
  options: Parameters<typeof client.bits.custom_power_ups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/custom_power_ups', keyArgs] as const
}

export function getBitsCustomPowerUpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>['error'], null>,
>(options: Parameters<typeof client.bits.custom_power_ups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBitsCustomPowerUpsQueryKey>
  >({
    queryKey: getBitsCustomPowerUpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bits.custom_power_ups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBitsCustomPowerUps<
  TData = Extract<
    Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bits.custom_power_ups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBitsCustomPowerUpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.bits.custom_power_ups.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBitsCustomPowerUpsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getExtensionsTransactionsQueryKey(
  options: Parameters<typeof client.extensions.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/transactions', keyArgs] as const
}

export function getExtensionsTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.transactions.get>>['error'], null>,
>(options: Parameters<typeof client.extensions.transactions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.extensions.transactions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsTransactionsQueryKey>
  >({
    queryKey: getExtensionsTransactionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExtensionsTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.transactions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.extensions.transactions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.transactions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getExtensionsTransactionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChannelsQueryKey(options: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function getChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options: Parameters<typeof client.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsQueryKey>
  >({
    queryKey: getChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannels<
  TData = Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channels.patch>[0]
          options: Parameters<typeof client.channels.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchChannelsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChannelsEditorsQueryKey(
  options: Parameters<typeof client.channels.editors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/editors', keyArgs] as const
}

export function getChannelsEditorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.editors.get>>['error'], null>,
>(options: Parameters<typeof client.channels.editors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsEditorsQueryKey>
  >({
    queryKey: getChannelsEditorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.editors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelsEditors<
  TData = Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.editors.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.editors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsEditorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.editors.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsEditorsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChannelsFollowedQueryKey(
  options: Parameters<typeof client.channels.followed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/followed', keyArgs] as const
}

export function getChannelsFollowedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channels.followed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.followed.get>>['error'], null>,
>(options: Parameters<typeof client.channels.followed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.followed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsFollowedQueryKey>
  >({
    queryKey: getChannelsFollowedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.followed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelsFollowed<
  TData = Extract<
    Awaited<ReturnType<typeof client.channels.followed.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.followed.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.followed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsFollowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.followed.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsFollowedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChannelsFollowersQueryKey(
  options: Parameters<typeof client.channels.followers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/followers', keyArgs] as const
}

export function getChannelsFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channels.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.followers.get>>['error'], null>,
>(options: Parameters<typeof client.channels.followers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.followers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsFollowersQueryKey>
  >({
    queryKey: getChannelsFollowersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.followers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelsFollowers<
  TData = Extract<
    Awaited<ReturnType<typeof client.channels.followers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.followers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.followers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.followers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsFollowersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChannelPointsCustomRewardsQueryKey(
  options: Parameters<typeof client.channel_points.custom_rewards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel_points', '/channel_points/custom_rewards', keyArgs] as const
}

export function getChannelPointsCustomRewardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.channel_points.custom_rewards.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelPointsCustomRewardsQueryKey>
  >({
    queryKey: getChannelPointsCustomRewardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel_points.custom_rewards.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelPointsCustomRewards<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel_points.custom_rewards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelPointsCustomRewardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel_points.custom_rewards.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelPointsCustomRewardsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostChannelPointsCustomRewards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChannelPointsCustomRewardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteChannelPointsCustomRewards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChannelPointsCustomRewardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchChannelPointsCustomRewards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchChannelPointsCustomRewardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChannelPointsCustomRewardsRedemptionsQueryKey(
  options: Parameters<typeof client.channel_points.custom_rewards.redemptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel_points', '/channel_points/custom_rewards/redemptions', keyArgs] as const
}

export function getChannelPointsCustomRewardsRedemptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.channel_points.custom_rewards.redemptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelPointsCustomRewardsRedemptionsQueryKey>
  >({
    queryKey: getChannelPointsCustomRewardsRedemptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel_points.custom_rewards.redemptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelPointsCustomRewardsRedemptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelPointsCustomRewardsRedemptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel_points.custom_rewards.redemptions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChannelPointsCustomRewardsRedemptionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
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

export function injectPatchChannelPointsCustomRewardsRedemptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel_points.custom_rewards.redemptions.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchChannelPointsCustomRewardsRedemptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCharityCampaignsQueryKey(
  options: Parameters<typeof client.charity.campaigns.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charity', '/charity/campaigns', keyArgs] as const
}

export function getCharityCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.charity.campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity.campaigns.get>>['error'], null>,
>(options: Parameters<typeof client.charity.campaigns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.charity.campaigns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCharityCampaignsQueryKey>
  >({
    queryKey: getCharityCampaignsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.charity.campaigns.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCharityCampaigns<
  TData = Extract<
    Awaited<ReturnType<typeof client.charity.campaigns.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity.campaigns.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charity.campaigns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCharityCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity.campaigns.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCharityCampaignsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCharityDonationsQueryKey(
  options: Parameters<typeof client.charity.donations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charity', '/charity/donations', keyArgs] as const
}

export function getCharityDonationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.charity.donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity.donations.get>>['error'], null>,
>(options: Parameters<typeof client.charity.donations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.charity.donations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCharityDonationsQueryKey>
  >({
    queryKey: getCharityDonationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.charity.donations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCharityDonations<
  TData = Extract<
    Awaited<ReturnType<typeof client.charity.donations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity.donations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charity.donations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCharityDonationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity.donations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCharityDonationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatChattersQueryKey(options: Parameters<typeof client.chat.chatters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/chatters', keyArgs] as const
}

export function getChatChattersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.chatters.get>>['error'], null>,
>(options: Parameters<typeof client.chat.chatters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatChattersQueryKey>
  >({
    queryKey: getChatChattersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.chatters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatChatters<
  TData = Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.chatters.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.chatters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatChattersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.chatters.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatChattersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatEmotesQueryKey(options: Parameters<typeof client.chat.emotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/emotes', keyArgs] as const
}

export function getChatEmotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.get>>['error'], null>,
>(options: Parameters<typeof client.chat.emotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatEmotesQueryKey>
  >({
    queryKey: getChatEmotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.emotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatEmotes<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.emotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatEmotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.emotes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatEmotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatEmotesGlobalQueryKey() {
  return ['chat', '/chat/emotes/global'] as const
}

export function getChatEmotesGlobalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.emotes.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.global.get>>['error'], null>,
>(options?: Parameters<typeof client.chat.emotes.global.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.emotes.global.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatEmotesGlobalQueryKey>
  >({
    queryKey: getChatEmotesGlobalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.emotes.global.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatEmotesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.emotes.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.global.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.emotes.global.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatEmotesGlobalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.emotes.global.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChatEmotesGlobalQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatEmotesSetQueryKey(
  options: Parameters<typeof client.chat.emotes.set.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/emotes/set', keyArgs] as const
}

export function getChatEmotesSetQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.set.get>>['error'], null>,
>(options: Parameters<typeof client.chat.emotes.set.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatEmotesSetQueryKey>
  >({
    queryKey: getChatEmotesSetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.emotes.set.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatEmotesSet<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.set.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.emotes.set.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatEmotesSetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.emotes.set.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatEmotesSetQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatBadgesQueryKey(options: Parameters<typeof client.chat.badges.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/badges', keyArgs] as const
}

export function getChatBadgesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.badges.get>>['error'], null>,
>(options: Parameters<typeof client.chat.badges.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatBadgesQueryKey>
  >({
    queryKey: getChatBadgesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.badges.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatBadges<
  TData = Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.badges.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.badges.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatBadgesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.badges.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatBadgesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatBadgesGlobalQueryKey() {
  return ['chat', '/chat/badges/global'] as const
}

export function getChatBadgesGlobalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.badges.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.badges.global.get>>['error'], null>,
>(options?: Parameters<typeof client.chat.badges.global.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.badges.global.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatBadgesGlobalQueryKey>
  >({
    queryKey: getChatBadgesGlobalQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.badges.global.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatBadgesGlobal<
  TData = Extract<
    Awaited<ReturnType<typeof client.chat.badges.global.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.badges.global.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.badges.global.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatBadgesGlobalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chat.badges.global.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getChatBadgesGlobalQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatSettingsQueryKey(options: Parameters<typeof client.chat.settings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/settings', keyArgs] as const
}

export function getChatSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.settings.get>>['error'], null>,
>(options: Parameters<typeof client.chat.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatSettingsQueryKey>
  >({
    queryKey: getChatSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatSettings<
  TData = Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.settings.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchChatSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.settings.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chat.settings.patch>[0]
          options: Parameters<typeof client.chat.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchChatSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSharedChatSessionQueryKey(
  options: Parameters<typeof client.shared_chat.session.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shared_chat', '/shared_chat/session', keyArgs] as const
}

export function getSharedChatSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shared_chat.session.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_chat.session.get>>['error'], null>,
>(options: Parameters<typeof client.shared_chat.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shared_chat.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSharedChatSessionQueryKey>
  >({
    queryKey: getSharedChatSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shared_chat.session.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSharedChatSession<
  TData = Extract<
    Awaited<ReturnType<typeof client.shared_chat.session.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shared_chat.session.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.shared_chat.session.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSharedChatSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.shared_chat.session.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSharedChatSessionQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getChatEmotesUserQueryKey(
  options: Parameters<typeof client.chat.emotes.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/emotes/user', keyArgs] as const
}

export function getChatEmotesUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.user.get>>['error'], null>,
>(options: Parameters<typeof client.chat.emotes.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatEmotesUserQueryKey>
  >({
    queryKey: getChatEmotesUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.emotes.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatEmotesUser<
  TData = Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.emotes.user.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.emotes.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatEmotesUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.emotes.user.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatEmotesUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostChatAnnouncements<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.announcements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatAnnouncementsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostChatShoutouts<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.shoutouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.shoutouts.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.chat.shoutouts.post>[0]
          options: Parameters<typeof client.chat.shoutouts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatShoutoutsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostChatMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.messages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.chat.messages.post>[0]
          options?: Parameters<typeof client.chat.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChatMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChatPinsQueryKey(options: Parameters<typeof client.chat.pins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/pins', keyArgs] as const
}

export function getChatPinsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.get>>['error'], null>,
>(options: Parameters<typeof client.chat.pins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatPinsQueryKey>
  >({
    queryKey: getChatPinsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.pins.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatPins<
  TData = Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.pins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatPinsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.pins.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatPinsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutChatPins<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.pins.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.chat.pins.put>[0]
          options: Parameters<typeof client.chat.pins.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChatPinsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteChatPins<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.pins.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.chat.pins.delete>[0]
          options: Parameters<typeof client.chat.pins.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChatPinsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchChatPins<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.pins.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.pins.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.chat.pins.patch>[0]
          options: Parameters<typeof client.chat.pins.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchChatPinsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChatColorQueryKey(options: Parameters<typeof client.chat.color.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chat', '/chat/color', keyArgs] as const
}

export function getChatColorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.color.get>>['error'], null>,
>(options: Parameters<typeof client.chat.color.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChatColorQueryKey>
  >({
    queryKey: getChatColorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chat.color.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChatColor<
  TData = Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chat.color.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chat.color.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChatColorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chat.color.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChatColorQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutChatColor<
  TError = Exclude<Awaited<ReturnType<typeof client.chat.color.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.chat.color.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.chat.color.put>[0]
          options: Parameters<typeof client.chat.color.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutChatColorMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getClipsQueryKey(options?: Parameters<typeof client.clips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clips', '/clips', keyArgs] as const
}

export function getClipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clips.get>>['error'], null>,
>(options?: Parameters<typeof client.clips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClipsQueryKey>
  >({
    queryKey: getClipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectClips<
  TData = Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clips.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clips.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getClipsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostClips<
  TError = Exclude<Awaited<ReturnType<typeof client.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clips.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.clips.post>[0]
          options: Parameters<typeof client.clips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostClipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostVideosClips<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.videos.clips.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.videos.clips.post>[0]
          options: Parameters<typeof client.videos.clips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVideosClipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getClipsDownloadsQueryKey(
  options: Parameters<typeof client.clips.downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clips', '/clips/downloads', keyArgs] as const
}

export function getClipsDownloadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clips.downloads.get>>['error'], null>,
>(options: Parameters<typeof client.clips.downloads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClipsDownloadsQueryKey>
  >({
    queryKey: getClipsDownloadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clips.downloads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectClipsDownloads<
  TData = Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clips.downloads.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clips.downloads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClipsDownloadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.clips.downloads.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getClipsDownloadsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEventsubConduitsQueryKey() {
  return ['eventsub', '/eventsub/conduits'] as const
}

export function getEventsubConduitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.conduits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.get>>['error'], null>,
>(options?: Parameters<typeof client.eventsub.conduits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventsub.conduits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsubConduitsQueryKey>
  >({
    queryKey: getEventsubConduitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventsub.conduits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEventsubConduits<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.conduits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eventsub.conduits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsubConduitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventsub.conduits.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsubConduitsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostEventsubConduits<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.eventsub.conduits.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.eventsub.conduits.post>[0]
          options?: Parameters<typeof client.eventsub.conduits.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsubConduitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteEventsubConduits<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventsubConduitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchEventsubConduits<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEventsubConduitsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEventsubConduitsShardsQueryKey(
  options: Parameters<typeof client.eventsub.conduits.shards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventsub', '/eventsub/conduits/shards', keyArgs] as const
}

export function getEventsubConduitsShardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>['error'], null>,
>(options: Parameters<typeof client.eventsub.conduits.shards.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsubConduitsShardsQueryKey>
  >({
    queryKey: getEventsubConduitsShardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventsub.conduits.shards.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEventsubConduitsShards<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eventsub.conduits.shards.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsubConduitsShardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eventsub.conduits.shards.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEventsubConduitsShardsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchEventsubConduitsShards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.eventsub.conduits.shards.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEventsubConduitsShardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getContentClassificationLabelsQueryKey(
  options?: Parameters<typeof client.content_classification_labels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['content_classification_labels', '/content_classification_labels', keyArgs] as const
}

export function getContentClassificationLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_classification_labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.content_classification_labels.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.content_classification_labels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.content_classification_labels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContentClassificationLabelsQueryKey>
  >({
    queryKey: getContentClassificationLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.content_classification_labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectContentClassificationLabels<
  TData = Extract<
    Awaited<ReturnType<typeof client.content_classification_labels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.content_classification_labels.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.content_classification_labels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContentClassificationLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.content_classification_labels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContentClassificationLabelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEntitlementsDropsQueryKey(
  options?: Parameters<typeof client.entitlements.drops.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['entitlements', '/entitlements/drops', keyArgs] as const
}

export function getEntitlementsDropsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.entitlements.drops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entitlements.drops.get>>['error'], null>,
>(options?: Parameters<typeof client.entitlements.drops.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entitlements.drops.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitlementsDropsQueryKey>
  >({
    queryKey: getEntitlementsDropsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entitlements.drops.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEntitlementsDrops<
  TData = Extract<
    Awaited<ReturnType<typeof client.entitlements.drops.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entitlements.drops.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.entitlements.drops.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEntitlementsDropsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entitlements.drops.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitlementsDropsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchEntitlementsDrops<
  TError = Exclude<Awaited<ReturnType<typeof client.entitlements.drops.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchEntitlementsDropsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getExtensionsConfigurationsQueryKey(
  options: Parameters<typeof client.extensions.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/configurations', keyArgs] as const
}

export function getExtensionsConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.configurations.get>>['error'], null>,
>(options: Parameters<typeof client.extensions.configurations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.extensions.configurations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsConfigurationsQueryKey>
  >({
    queryKey: getExtensionsConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.configurations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExtensionsConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.configurations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.extensions.configurations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.configurations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getExtensionsConfigurationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutExtensionsConfigurations<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.configurations.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutExtensionsConfigurationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPutExtensionsRequiredConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.extensions.required_configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutExtensionsRequiredConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostExtensionsPubsub<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.pubsub.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.extensions.pubsub.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.extensions.pubsub.post>[0]
          options?: Parameters<typeof client.extensions.pubsub.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExtensionsPubsubMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getExtensionsLiveQueryKey(
  options: Parameters<typeof client.extensions.live.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/live', keyArgs] as const
}

export function getExtensionsLiveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.live.get>>['error'], null>,
>(options: Parameters<typeof client.extensions.live.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsLiveQueryKey>
  >({
    queryKey: getExtensionsLiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.live.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExtensionsLive<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.live.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extensions.live.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.live.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getExtensionsLiveQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getExtensionsJwtSecretsQueryKey() {
  return ['extensions', '/extensions/jwt/secrets'] as const
}

export function getExtensionsJwtSecretsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.extensions.jwt.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsJwtSecretsQueryKey>
  >({
    queryKey: getExtensionsJwtSecretsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.jwt.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExtensionsJwtSecrets<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.extensions.jwt.secrets.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsJwtSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.extensions.jwt.secrets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getExtensionsJwtSecretsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostExtensionsJwtSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.jwt.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExtensionsJwtSecretsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostExtensionsChat<
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.extensions.chat.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.extensions.chat.post>[0]
          options: Parameters<typeof client.extensions.chat.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostExtensionsChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getExtensionsQueryKey(options: Parameters<typeof client.extensions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions', keyArgs] as const
}

export function getExtensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(options: Parameters<typeof client.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsQueryKey>
  >({
    queryKey: getExtensionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getExtensionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getExtensionsReleasedQueryKey(
  options: Parameters<typeof client.extensions.released.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extensions', '/extensions/released', keyArgs] as const
}

export function getExtensionsReleasedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.released.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.released.get>>['error'], null>,
>(options: Parameters<typeof client.extensions.released.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.extensions.released.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getExtensionsReleasedQueryKey>
  >({
    queryKey: getExtensionsReleasedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.extensions.released.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectExtensionsReleased<
  TData = Extract<
    Awaited<ReturnType<typeof client.extensions.released.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.extensions.released.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.extensions.released.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExtensionsReleasedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.extensions.released.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getExtensionsReleasedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBitsExtensionsQueryKey(
  options?: Parameters<typeof client.bits.extensions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bits', '/bits/extensions', keyArgs] as const
}

export function getBitsExtensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.extensions.get>>['error'], null>,
>(options?: Parameters<typeof client.bits.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBitsExtensionsQueryKey>
  >({
    queryKey: getBitsExtensionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bits.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBitsExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bits.extensions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bits.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBitsExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bits.extensions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBitsExtensionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutBitsExtensions<
  TError = Exclude<Awaited<ReturnType<typeof client.bits.extensions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bits.extensions.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bits.extensions.put>[0]
          options?: Parameters<typeof client.bits.extensions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBitsExtensionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEventsubSubscriptionsQueryKey(
  options?: Parameters<typeof client.eventsub.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eventsub', '/eventsub/subscriptions', keyArgs] as const
}

export function getEventsubSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.eventsub.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsubSubscriptionsQueryKey>
  >({
    queryKey: getEventsubSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eventsub.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEventsubSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.eventsub.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsubSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.eventsub.subscriptions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsubSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostEventsubSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsubSubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteEventsubSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.eventsub.subscriptions.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventsubSubscriptionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGamesTopQueryKey(options?: Parameters<typeof client.games.top.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games/top', keyArgs] as const
}

export function getGamesTopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.top.get>>['error'], null>,
>(options?: Parameters<typeof client.games.top.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesTopQueryKey>
  >({
    queryKey: getGamesTopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGamesTop<
  TData = Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.top.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.top.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesTopQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getGamesQueryKey(options?: Parameters<typeof client.games.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['games', '/games', keyArgs] as const
}

export function getGamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(options?: Parameters<typeof client.games.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGamesQueryKey>
  >({
    queryKey: getGamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.games.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGames<
  TData = Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.games.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.games.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.games.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGamesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getGoalsQueryKey(options: Parameters<typeof client.goals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['goals', '/goals', keyArgs] as const
}

export function getGoalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(options: Parameters<typeof client.goals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGoalsQueryKey>
  >({
    queryKey: getGoalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.goals.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGoals<
  TData = Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.goals.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.goals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGoalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.goals.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGoalsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getGuestStarChannelSettingsQueryKey(
  options: Parameters<typeof client.guest_star.channel_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['guest_star', '/guest_star/channel_settings', keyArgs] as const
}

export function getGuestStarChannelSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.guest_star.channel_settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGuestStarChannelSettingsQueryKey>
  >({
    queryKey: getGuestStarChannelSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.guest_star.channel_settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGuestStarChannelSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.guest_star.channel_settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGuestStarChannelSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.guest_star.channel_settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGuestStarChannelSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutGuestStarChannelSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.channel_settings.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutGuestStarChannelSettingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGuestStarSessionQueryKey(
  options: Parameters<typeof client.guest_star.session.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['guest_star', '/guest_star/session', keyArgs] as const
}

export function getGuestStarSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.session.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.get>>['error'], null>,
>(options: Parameters<typeof client.guest_star.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGuestStarSessionQueryKey>
  >({
    queryKey: getGuestStarSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.guest_star.session.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGuestStarSession<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.session.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.guest_star.session.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGuestStarSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.guest_star.session.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGuestStarSessionQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGuestStarSession<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGuestStarSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGuestStarSession<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.session.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGuestStarSessionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGuestStarInvitesQueryKey(
  options: Parameters<typeof client.guest_star.invites.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['guest_star', '/guest_star/invites', keyArgs] as const
}

export function getGuestStarInvitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.invites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.get>>['error'], null>,
>(options: Parameters<typeof client.guest_star.invites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.guest_star.invites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGuestStarInvitesQueryKey>
  >({
    queryKey: getGuestStarInvitesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.guest_star.invites.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGuestStarInvites<
  TData = Extract<
    Awaited<ReturnType<typeof client.guest_star.invites.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.guest_star.invites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGuestStarInvitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.guest_star.invites.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGuestStarInvitesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostGuestStarInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGuestStarInvitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGuestStarInvites<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.invites.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGuestStarInvitesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostGuestStarSlot<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.guest_star.slot.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.guest_star.slot.post>[0]
          options: Parameters<typeof client.guest_star.slot.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGuestStarSlotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteGuestStarSlot<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.guest_star.slot.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.guest_star.slot.delete>[0]
          options: Parameters<typeof client.guest_star.slot.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGuestStarSlotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchGuestStarSlot<
  TError = Exclude<Awaited<ReturnType<typeof client.guest_star.slot.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.guest_star.slot.patch>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.guest_star.slot.patch>[0]
          options: Parameters<typeof client.guest_star.slot.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGuestStarSlotMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchGuestStarSlotSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.guest_star.slot_settings.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGuestStarSlotSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getHypetrainStatusQueryKey(
  options: Parameters<typeof client.hypetrain.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hypetrain', '/hypetrain/status', keyArgs] as const
}

export function getHypetrainStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypetrain.status.get>>['error'], null>,
>(options: Parameters<typeof client.hypetrain.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHypetrainStatusQueryKey>
  >({
    queryKey: getHypetrainStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hypetrain.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectHypetrainStatus<
  TData = Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hypetrain.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.hypetrain.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHypetrainStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hypetrain.status.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHypetrainStatusQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostModerationEnforcementsStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.enforcements.status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationEnforcementsStatusMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostModerationAutomodMessage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.message.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationAutomodMessageMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModerationAutomodSettingsQueryKey(
  options: Parameters<typeof client.moderation.automod.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/automod/settings', keyArgs] as const
}

export function getModerationAutomodSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.settings.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.moderation.automod.settings.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModerationAutomodSettingsQueryKey>
  >({
    queryKey: getModerationAutomodSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.automod.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationAutomodSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.settings.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.moderation.automod.settings.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModerationAutomodSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.automod.settings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationAutomodSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutModerationAutomodSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.automod.settings.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutModerationAutomodSettingsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModerationBannedQueryKey(
  options: Parameters<typeof client.moderation.banned.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/banned', keyArgs] as const
}

export function getModerationBannedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.banned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.banned.get>>['error'], null>,
>(options: Parameters<typeof client.moderation.banned.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.banned.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModerationBannedQueryKey>
  >({
    queryKey: getModerationBannedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.banned.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationBanned<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.banned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.banned.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.moderation.banned.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModerationBannedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.banned.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationBannedQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostModerationBans<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.bans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.moderation.bans.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.moderation.bans.post>[0]
          options: Parameters<typeof client.moderation.bans.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationBansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteModerationBans<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.bans.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.moderation.bans.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.moderation.bans.delete>[0]
          options: Parameters<typeof client.moderation.bans.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteModerationBansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModerationUnbanRequestsQueryKey(
  options: Parameters<typeof client.moderation.unban_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/unban_requests', keyArgs] as const
}

export function getModerationUnbanRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unban_requests.get>>['error'], null>,
>(options: Parameters<typeof client.moderation.unban_requests.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModerationUnbanRequestsQueryKey>
  >({
    queryKey: getModerationUnbanRequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.unban_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationUnbanRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.unban_requests.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.moderation.unban_requests.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModerationUnbanRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.unban_requests.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationUnbanRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchModerationUnbanRequests<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.unban_requests.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchModerationUnbanRequestsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModerationBlockedTermsQueryKey(
  options: Parameters<typeof client.moderation.blocked_terms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/blocked_terms', keyArgs] as const
}

export function getModerationBlockedTermsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>['error'], null>,
>(options: Parameters<typeof client.moderation.blocked_terms.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModerationBlockedTermsQueryKey>
  >({
    queryKey: getModerationBlockedTermsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.blocked_terms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationBlockedTerms<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.moderation.blocked_terms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModerationBlockedTermsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.blocked_terms.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationBlockedTermsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostModerationBlockedTerms<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.blocked_terms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationBlockedTermsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteModerationBlockedTerms<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.blocked_terms.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteModerationBlockedTermsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteModerationChat<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.chat.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.moderation.chat.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.moderation.chat.delete>[0]
          options: Parameters<typeof client.moderation.chat.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteModerationChatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModerationChannelsQueryKey(
  options: Parameters<typeof client.moderation.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/channels', keyArgs] as const
}

export function getModerationChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.channels.get>>['error'], null>,
>(options: Parameters<typeof client.moderation.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModerationChannelsQueryKey>
  >({
    queryKey: getModerationChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.channels.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.moderation.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModerationChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.channels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getModerationModeratorsQueryKey(
  options: Parameters<typeof client.moderation.moderators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/moderators', keyArgs] as const
}

export function getModerationModeratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.get>>['error'], null>,
>(options: Parameters<typeof client.moderation.moderators.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.moderators.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModerationModeratorsQueryKey>
  >({
    queryKey: getModerationModeratorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.moderators.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationModerators<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.moderators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.moderation.moderators.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModerationModeratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.moderators.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationModeratorsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostModerationModerators<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationModeratorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteModerationModerators<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.moderators.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteModerationModeratorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getChannelsVipsQueryKey(options: Parameters<typeof client.channels.vips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels/vips', keyArgs] as const
}

export function getChannelsVipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.get>>['error'], null>,
>(options: Parameters<typeof client.channels.vips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelsVipsQueryKey>
  >({
    queryKey: getChannelsVipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channels.vips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChannelsVips<
  TData = Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channels.vips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelsVipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channels.vips.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChannelsVipsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostChannelsVips<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.vips.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.channels.vips.post>[0]
          options: Parameters<typeof client.channels.vips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostChannelsVipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteChannelsVips<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.vips.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channels.vips.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.channels.vips.delete>[0]
          options: Parameters<typeof client.channels.vips.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteChannelsVipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModerationShieldModeQueryKey(
  options: Parameters<typeof client.moderation.shield_mode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['moderation', '/moderation/shield_mode', keyArgs] as const
}

export function getModerationShieldModeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.shield_mode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.shield_mode.get>>['error'], null>,
>(options: Parameters<typeof client.moderation.shield_mode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.moderation.shield_mode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModerationShieldModeQueryKey>
  >({
    queryKey: getModerationShieldModeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.moderation.shield_mode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModerationShieldMode<
  TData = Extract<
    Awaited<ReturnType<typeof client.moderation.shield_mode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.shield_mode.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.moderation.shield_mode.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getModerationShieldModeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.moderation.shield_mode.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getModerationShieldModeQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutModerationShieldMode<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.shield_mode.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutModerationShieldModeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostModerationWarnings<
  TError = Exclude<Awaited<ReturnType<typeof client.moderation.warnings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationWarningsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostModerationSuspiciousUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.suspicious_users.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModerationSuspiciousUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteModerationSuspiciousUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.moderation.suspicious_users.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteModerationSuspiciousUsersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPollsQueryKey(options: Parameters<typeof client.polls.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['polls', '/polls', keyArgs] as const
}

export function getPollsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.polls.get>>['error'], null>,
>(options: Parameters<typeof client.polls.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPollsQueryKey>
  >({
    queryKey: getPollsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.polls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPolls<
  TData = Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.polls.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.polls.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPollsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.polls.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPollsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPolls<
  TError = Exclude<Awaited<ReturnType<typeof client.polls.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.polls.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.polls.post>[0]
          options?: Parameters<typeof client.polls.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPollsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchPolls<
  TError = Exclude<Awaited<ReturnType<typeof client.polls.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.polls.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.polls.patch>[0]
          options?: Parameters<typeof client.polls.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPollsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPredictionsQueryKey(options: Parameters<typeof client.predictions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predictions', '/predictions', keyArgs] as const
}

export function getPredictionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(options: Parameters<typeof client.predictions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPredictionsQueryKey>
  >({
    queryKey: getPredictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.predictions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPredictions<
  TData = Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.predictions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPredictionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.predictions.post>[0]
          options?: Parameters<typeof client.predictions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPredictionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.predictions.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.predictions.patch>[0]
          options?: Parameters<typeof client.predictions.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPredictionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostRaids<
  TError = Exclude<Awaited<ReturnType<typeof client.raids.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.raids.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.raids.post>[0]
          options?: Parameters<typeof client.raids.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRaidsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteRaids<
  TError = Exclude<Awaited<ReturnType<typeof client.raids.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.raids.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.raids.delete>[0]
          options: Parameters<typeof client.raids.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRaidsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getScheduleQueryKey(options: Parameters<typeof client.schedule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule', keyArgs] as const
}

export function getScheduleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(options: Parameters<typeof client.schedule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleQueryKey>
  >({
    queryKey: getScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getScheduleQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getScheduleIcalendarQueryKey(
  options: Parameters<typeof client.schedule.icalendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule/icalendar', keyArgs] as const
}

export function getScheduleIcalendarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedule.icalendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.icalendar.get>>['error'], null>,
>(options: Parameters<typeof client.schedule.icalendar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.icalendar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleIcalendarQueryKey>
  >({
    queryKey: getScheduleIcalendarQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedule.icalendar.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectScheduleIcalendar<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedule.icalendar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.icalendar.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.icalendar.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleIcalendarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.icalendar.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getScheduleIcalendarQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPatchScheduleSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchScheduleSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostScheduleSegment<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.segment.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.schedule.segment.post>[0]
          options: Parameters<typeof client.schedule.segment.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScheduleSegmentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteScheduleSegment<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteScheduleSegmentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchScheduleSegment<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.segment.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.segment.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.schedule.segment.patch>[0]
          options: Parameters<typeof client.schedule.segment.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchScheduleSegmentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSearchCategoriesQueryKey(
  options: Parameters<typeof client.search.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/categories', keyArgs] as const
}

export function getSearchCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.categories.get>>['error'], null>,
>(options: Parameters<typeof client.search.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchCategoriesQueryKey>
  >({
    queryKey: getSearchCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.categories.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearchCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.categories.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.categories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.categories.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSearchChannelsQueryKey(
  options: Parameters<typeof client.search.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/channels', keyArgs] as const
}

export function getSearchChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.channels.get>>['error'], null>,
>(options: Parameters<typeof client.search.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchChannelsQueryKey>
  >({
    queryKey: getSearchChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.channels.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSearchChannels<
  TData = Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.channels.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.channels.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchChannelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStreamsKeyQueryKey(options: Parameters<typeof client.streams.key.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/key', keyArgs] as const
}

export function getStreamsKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.key.get>>['error'], null>,
>(options: Parameters<typeof client.streams.key.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsKeyQueryKey>
  >({
    queryKey: getStreamsKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.key.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStreamsKey<
  TData = Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.key.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.key.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.streams.key.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStreamsKeyQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStreamsQueryKey(options?: Parameters<typeof client.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams', keyArgs] as const
}

export function getStreamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(options?: Parameters<typeof client.streams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsQueryKey>
  >({
    queryKey: getStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStreams<
  TData = Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStreamsFollowedQueryKey(
  options: Parameters<typeof client.streams.followed.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/followed', keyArgs] as const
}

export function getStreamsFollowedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.followed.get>>['error'], null>,
>(options: Parameters<typeof client.streams.followed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsFollowedQueryKey>
  >({
    queryKey: getStreamsFollowedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.followed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStreamsFollowed<
  TData = Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.followed.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.followed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsFollowedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.streams.followed.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStreamsFollowedQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStreamsMarkersQueryKey(
  options?: Parameters<typeof client.streams.markers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/markers', keyArgs] as const
}

export function getStreamsMarkersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.markers.get>>['error'], null>,
>(options?: Parameters<typeof client.streams.markers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsMarkersQueryKey>
  >({
    queryKey: getStreamsMarkersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.markers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStreamsMarkers<
  TData = Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.markers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.markers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsMarkersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.streams.markers.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStreamsMarkersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostStreamsMarkers<
  TError = Exclude<Awaited<ReturnType<typeof client.streams.markers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.streams.markers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.streams.markers.post>[0]
          options?: Parameters<typeof client.streams.markers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostStreamsMarkersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSubscriptionsQueryKey(options: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSubscriptionsUserQueryKey(
  options: Parameters<typeof client.subscriptions.user.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/user', keyArgs] as const
}

export function getSubscriptionsUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.user.get>>['error'], null>,
>(options: Parameters<typeof client.subscriptions.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsUserQueryKey>
  >({
    queryKey: getSubscriptionsUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.user.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSubscriptionsUser<
  TData = Extract<
    Awaited<ReturnType<typeof client.subscriptions.user.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.user.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.subscriptions.user.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSubscriptionsUserQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTagsStreamsQueryKey(options?: Parameters<typeof client.tags.streams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags', '/tags/streams', keyArgs] as const
}

export function getTagsStreamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.streams.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.streams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsStreamsQueryKey>
  >({
    queryKey: getTagsStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.streams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTagsStreams<
  TData = Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.streams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.streams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.streams.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStreamsTagsQueryKey(options: Parameters<typeof client.streams.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['streams', '/streams/tags', keyArgs] as const
}

export function getStreamsTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.tags.get>>['error'], null>,
>(options: Parameters<typeof client.streams.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStreamsTagsQueryKey>
  >({
    queryKey: getStreamsTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.streams.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStreamsTags<
  TData = Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.streams.tags.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.streams.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStreamsTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.streams.tags.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStreamsTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTeamsChannelQueryKey(options: Parameters<typeof client.teams.channel.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/channel', keyArgs] as const
}

export function getTeamsChannelQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.channel.get>>['error'], null>,
>(options: Parameters<typeof client.teams.channel.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsChannelQueryKey>
  >({
    queryKey: getTeamsChannelQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.channel.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTeamsChannel<
  TData = Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.channel.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.channel.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsChannelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.teams.channel.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTeamsChannelQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTeamsQueryKey(options?: Parameters<typeof client.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams', keyArgs] as const
}

export function getTeamsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(options?: Parameters<typeof client.teams.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsQueryKey>
  >({
    queryKey: getTeamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTeams<
  TData = Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.teams.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.teams.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTeamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.teams.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTeamsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.put>[0]
          options?: Parameters<typeof client.users.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAuthorizationUsersQueryKey(
  options: Parameters<typeof client.authorization.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorization', '/authorization/users', keyArgs] as const
}

export function getAuthorizationUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.authorization.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.users.get>>['error'], null>,
>(options: Parameters<typeof client.authorization.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authorization.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizationUsersQueryKey>
  >({
    queryKey: getAuthorizationUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authorization.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAuthorizationUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.authorization.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorization.users.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.authorization.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizationUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.authorization.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAuthorizationUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersBlocksQueryKey(options: Parameters<typeof client.users.blocks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/blocks', keyArgs] as const
}

export function getUsersBlocksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.get>>['error'], null>,
>(options: Parameters<typeof client.users.blocks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersBlocksQueryKey>
  >({
    queryKey: getUsersBlocksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.blocks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersBlocks<
  TData = Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.blocks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersBlocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.users.blocks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUsersBlocksQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutUsersBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.blocks.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.blocks.put>[0]
          options: Parameters<typeof client.users.blocks.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersBlocksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteUsersBlocks<
  TError = Exclude<Awaited<ReturnType<typeof client.users.blocks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.blocks.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.users.blocks.delete>[0]
          options: Parameters<typeof client.users.blocks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersBlocksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersExtensionsListQueryKey() {
  return ['users', '/users/extensions/list'] as const
}

export function getUsersExtensionsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.extensions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.list.get>>['error'], null>,
>(options?: Parameters<typeof client.users.extensions.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.extensions.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersExtensionsListQueryKey>
  >({
    queryKey: getUsersExtensionsListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.extensions.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersExtensionsList<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.extensions.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.list.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.extensions.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersExtensionsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.extensions.list.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersExtensionsListQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getUsersExtensionsQueryKey(
  options?: Parameters<typeof client.users.extensions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/extensions', keyArgs] as const
}

export function getUsersExtensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.get>>['error'], null>,
>(options?: Parameters<typeof client.users.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersExtensionsQueryKey>
  >({
    queryKey: getUsersExtensionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.extensions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.extensions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersExtensionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutUsersExtensions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.extensions.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.extensions.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.extensions.put>[0]
          options?: Parameters<typeof client.users.extensions.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersExtensionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getVideosQueryKey(options?: Parameters<typeof client.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos', keyArgs] as const
}

export function getVideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videos.get>>['error'], null>,
>(options?: Parameters<typeof client.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVideosQueryKey>
  >({
    queryKey: getVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.videos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectVideos<
  TData = Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.videos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.videos.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideosQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectDeleteVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.videos.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.videos.delete>[0]
          options: Parameters<typeof client.videos.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVideosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostWhispers<
  TError = Exclude<Awaited<ReturnType<typeof client.whispers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.whispers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.whispers.post>[0]
          options: Parameters<typeof client.whispers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWhispersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
