import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getAuthKey() {
  return ['auth'] as const
}

export function getLiveStreamsKey() {
  return ['live-streams'] as const
}

export function getPlayersKey() {
  return ['players'] as const
}

export function getUploadKey() {
  return ['upload'] as const
}

export function getUploadTokensKey() {
  return ['upload-tokens'] as const
}

export function getVideosKey() {
  return ['videos'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getAnalyticsLiveStreamsLiveStreamIdQueryKey(
  params: Parameters<(typeof client.analytics)['live-streams']>[0],
  options?: Parameters<ReturnType<(typeof client.analytics)['live-streams']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/live-streams/{liveStreamId}', params, keyArgs] as const
}

export function getAnalyticsLiveStreamsLiveStreamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.analytics)['live-streams']>[0],
  options?: Parameters<ReturnType<(typeof client.analytics)['live-streams']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsLiveStreamsLiveStreamIdQueryKey>
  >({
    queryKey: getAnalyticsLiveStreamsLiveStreamIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics['live-streams'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalyticsLiveStreamsLiveStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.analytics)['live-streams']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsLiveStreamsLiveStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.analytics)['live-streams']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalyticsLiveStreamsLiveStreamIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAnalyticsSessionsSessionIdEventsQueryKey(
  params: Parameters<typeof client.analytics.sessions>[0],
  options?: Parameters<ReturnType<typeof client.analytics.sessions>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/sessions/{sessionId}/events', params, keyArgs] as const
}

export function getAnalyticsSessionsSessionIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.sessions>[0],
  options?: Parameters<ReturnType<typeof client.analytics.sessions>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsSessionsSessionIdEventsQueryKey>
  >({
    queryKey: getAnalyticsSessionsSessionIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics
        .sessions(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalyticsSessionsSessionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analytics.sessions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsSessionsSessionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.sessions>['events']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalyticsSessionsSessionIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getAnalyticsVideosVideoIdQueryKey(
  params: Parameters<typeof client.analytics.videos>[0],
  options?: Parameters<ReturnType<typeof client.analytics.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/videos/{videoId}', params, keyArgs] as const
}

export function getAnalyticsVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.analytics.videos>[0],
  options?: Parameters<ReturnType<typeof client.analytics.videos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsVideosVideoIdQueryKey>
  >({
    queryKey: getAnalyticsVideosVideoIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnalyticsVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.analytics.videos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnalyticsVideosVideoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.videos>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnalyticsVideosVideoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostAuthApiKeyMutationKey() {
  return ['auth', '/auth/api-key', 'POST'] as const
}

export function getPostAuthApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.auth)['api-key']['post']>[0]
      options?: Parameters<(typeof client.auth)['api-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth['api-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.auth)['api-key']['post']>[0]
          options?: Parameters<(typeof client.auth)['api-key']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAuthRefreshMutationKey() {
  return ['auth', '/auth/refresh', 'POST'] as const
}

export function getPostAuthRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.auth.refresh.post>[0]
      options?: Parameters<typeof client.auth.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.auth.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.auth.refresh.post>[0]
          options?: Parameters<typeof client.auth.refresh.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAuthRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLiveStreamsQueryKey(
  options?: Parameters<(typeof client)['live-streams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['live-streams', '/live-streams', keyArgs] as const
}

export function getLiveStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['live-streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-streams']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['live-streams']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['live-streams']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLiveStreamsQueryKey>
  >({
    queryKey: getLiveStreamsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['live-streams'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLiveStreams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['live-streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-streams']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['live-streams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLiveStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['live-streams']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLiveStreamsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostLiveStreamsMutationKey() {
  return ['live-streams', '/live-streams', 'POST'] as const
}

export function getPostLiveStreamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-streams']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['live-streams']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['live-streams']['post']>[0]
      options?: Parameters<(typeof client)['live-streams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['live-streams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLiveStreams<
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-streams']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['live-streams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['live-streams']['post']>[0]
          options?: Parameters<(typeof client)['live-streams']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLiveStreamsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLiveStreamsLiveStreamIdQueryKey(
  params: Parameters<(typeof client)['live-streams']>[0],
) {
  return ['live-streams', '/live-streams/{liveStreamId}', params] as const
}

export function getLiveStreamsLiveStreamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['live-streams']>[0],
  options?: Parameters<ReturnType<(typeof client)['live-streams']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLiveStreamsLiveStreamIdQueryKey>
  >({
    queryKey: getLiveStreamsLiveStreamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['live-streams'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLiveStreamsLiveStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['live-streams']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLiveStreamsLiveStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['live-streams']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLiveStreamsLiveStreamIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteLiveStreamsLiveStreamIdMutationKey() {
  return ['live-streams', '/live-streams/{liveStreamId}', 'DELETE'] as const
}

export function getDeleteLiveStreamsLiveStreamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['live-streams']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['live-streams']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['live-streams']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveStreamsLiveStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['live-streams'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLiveStreamsLiveStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['live-streams']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['live-streams']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['live-streams']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLiveStreamsLiveStreamIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchLiveStreamsLiveStreamIdMutationKey() {
  return ['live-streams', '/live-streams/{liveStreamId}', 'PATCH'] as const
}

export function getPatchLiveStreamsLiveStreamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['live-streams']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['live-streams']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['live-streams']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLiveStreamsLiveStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['live-streams'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchLiveStreamsLiveStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['live-streams']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['live-streams']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['live-streams']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchLiveStreamsLiveStreamIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostLiveStreamsLiveStreamIdThumbnailMutationKey() {
  return ['live-streams', '/live-streams/{liveStreamId}/thumbnail', 'POST'] as const
}

export function getPostLiveStreamsLiveStreamIdThumbnailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['live-streams']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLiveStreamsLiveStreamIdThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['live-streams'](params).thumbnail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLiveStreamsLiveStreamIdThumbnail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['live-streams']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLiveStreamsLiveStreamIdThumbnailMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLiveStreamsLiveStreamIdThumbnailMutationKey() {
  return ['live-streams', '/live-streams/{liveStreamId}/thumbnail', 'DELETE'] as const
}

export function getDeleteLiveStreamsLiveStreamIdThumbnailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['live-streams']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLiveStreamsLiveStreamIdThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['live-streams'](params).thumbnail.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLiveStreamsLiveStreamIdThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['live-streams']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLiveStreamsLiveStreamIdThumbnailMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPlayersQueryKey(options?: Parameters<typeof client.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players', keyArgs] as const
}

export function getPlayersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(options?: Parameters<typeof client.players.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersQueryKey>
  >({
    queryKey: getPlayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostPlayersMutationKey() {
  return ['players', '/players', 'POST'] as const
}

export function getPostPlayersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.players.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.players.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.players.post>[0]
      options?: Parameters<typeof client.players.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlayersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.players.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPlayers<
  TError = Exclude<Awaited<ReturnType<typeof client.players.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.players.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.players.post>[0]
          options?: Parameters<typeof client.players.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlayersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPlayersPlayerIdQueryKey(params: Parameters<typeof client.players>[0]) {
  return ['players', '/players/{playerId}', params] as const
}

export function getPlayersPlayerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.players>[0],
  options?: Parameters<ReturnType<typeof client.players>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlayersPlayerIdQueryKey>
  >({
    queryKey: getPlayersPlayerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .players(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPlayersPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlayersPlayerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlayersPlayerIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeletePlayersPlayerIdMutationKey() {
  return ['players', '/players/{playerId}', 'DELETE'] as const
}

export function getDeletePlayersPlayerIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.players>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.players>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.players>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlayersPlayerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.players(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePlayersPlayerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.players>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.players>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePlayersPlayerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchPlayersPlayerIdMutationKey() {
  return ['players', '/players/{playerId}', 'PATCH'] as const
}

export function getPatchPlayersPlayerIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.players>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.players>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.players>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlayersPlayerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.players(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchPlayersPlayerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.players>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.players>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPlayersPlayerIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostPlayersPlayerIdLogoMutationKey() {
  return ['players', '/players/{playerId}/logo', 'POST'] as const
}

export function getPostPlayersPlayerIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.players>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['logo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.players>['logo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.players>['logo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlayersPlayerIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.players(params).logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPlayersPlayerIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['logo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.players>['logo']['post']>[0]
          options?: Parameters<ReturnType<typeof client.players>['logo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPlayersPlayerIdLogoMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeletePlayersPlayerIdLogoMutationKey() {
  return ['players', '/players/{playerId}/logo', 'DELETE'] as const
}

export function getDeletePlayersPlayerIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.players>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.players>['logo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.players>['logo']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.players>['logo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlayersPlayerIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.players(params).logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePlayersPlayerIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.players>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.players>['logo']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.players>['logo']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.players>['logo']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePlayersPlayerIdLogoMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostUploadMutationKey() {
  return ['upload', '/upload', 'POST'] as const
}

export function getPostUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.upload.post>[0]
      options: Parameters<typeof client.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.upload.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.upload.post>[0]
          options: Parameters<typeof client.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUploadTokensQueryKey(
  options?: Parameters<(typeof client)['upload-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['upload-tokens', '/upload-tokens', keyArgs] as const
}

export function getUploadTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['upload-tokens']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUploadTokensQueryKey>
  >({
    queryKey: getUploadTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['upload-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUploadTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUploadTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['upload-tokens']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUploadTokensQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostUploadTokensMutationKey() {
  return ['upload-tokens', '/upload-tokens', 'POST'] as const
}

export function getPostUploadTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['upload-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['upload-tokens']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['upload-tokens']['post']>[0]
      options?: Parameters<(typeof client)['upload-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['upload-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUploadTokens<
  TError = Exclude<Awaited<ReturnType<(typeof client)['upload-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['upload-tokens']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['upload-tokens']['post']>[0]
          options?: Parameters<(typeof client)['upload-tokens']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadTokensMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUploadTokensUploadTokenQueryKey(
  params: Parameters<(typeof client)['upload-tokens']>[0],
) {
  return ['upload-tokens', '/upload-tokens/{uploadToken}', params] as const
}

export function getUploadTokensUploadTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['upload-tokens']>[0],
  options?: Parameters<ReturnType<(typeof client)['upload-tokens']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUploadTokensUploadTokenQueryKey>
  >({
    queryKey: getUploadTokensUploadTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['upload-tokens'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUploadTokensUploadToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['upload-tokens']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUploadTokensUploadTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['upload-tokens']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUploadTokensUploadTokenQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteUploadTokensUploadTokenMutationKey() {
  return ['upload-tokens', '/upload-tokens/{uploadToken}', 'DELETE'] as const
}

export function getDeleteUploadTokensUploadTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['upload-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['upload-tokens']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['upload-tokens']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUploadTokensUploadTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['upload-tokens'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUploadTokensUploadToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['upload-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['upload-tokens']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['upload-tokens']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUploadTokensUploadTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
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

export function getPostVideosMutationKey() {
  return ['videos', '/videos', 'POST'] as const
}

export function getPostVideosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.videos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.videos.post>[0]
      options?: Parameters<typeof client.videos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.videos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.videos.post>[0]
          options?: Parameters<typeof client.videos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVideosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getVideosVideoIdQueryKey(params: Parameters<typeof client.videos>[0]) {
  return ['videos', '/videos/{videoId}', params] as const
}

export function getVideosVideoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdQueryKey>
  >({
    queryKey: getVideosVideoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideosVideoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVideosVideoIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteVideosVideoIdMutationKey() {
  return ['videos', '/videos/{videoId}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.videos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteVideosVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.videos>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.videos>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVideosVideoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchVideosVideoIdMutationKey() {
  return ['videos', '/videos/{videoId}', 'PATCH'] as const
}

export function getPatchVideosVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchVideosVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.videos>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.videos>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVideosVideoIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getVideosVideoIdCaptionsQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['captions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{videoId}/captions', params, keyArgs] as const
}

export function getVideosVideoIdCaptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['captions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCaptionsQueryKey>
  >({
    queryKey: getVideosVideoIdCaptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .captions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideosVideoIdCaptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideosVideoIdCaptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['captions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCaptionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getVideosVideoIdCaptionsLanguageQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['captions']>[0],
) {
  return ['videos', '/videos/{videoId}/captions/{language}', params, params2] as const
}

export function getVideosVideoIdCaptionsLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['captions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdCaptionsLanguageQueryKey>
  >({
    queryKey: getVideosVideoIdCaptionsLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .captions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideosVideoIdCaptionsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['captions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideosVideoIdCaptionsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdCaptionsLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostVideosVideoIdCaptionsLanguageMutationKey() {
  return ['videos', '/videos/{videoId}/captions/{language}', 'POST'] as const
}

export function getPostVideosVideoIdCaptionsLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['captions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdCaptionsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).captions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostVideosVideoIdCaptionsLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['captions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVideosVideoIdCaptionsLanguageMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteVideosVideoIdCaptionsLanguageMutationKey() {
  return ['videos', '/videos/{videoId}/captions/{language}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdCaptionsLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['captions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdCaptionsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).captions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteVideosVideoIdCaptionsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['captions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.videos>['captions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVideosVideoIdCaptionsLanguageMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchVideosVideoIdCaptionsLanguageMutationKey() {
  return ['videos', '/videos/{videoId}/captions/{language}', 'PATCH'] as const
}

export function getPatchVideosVideoIdCaptionsLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['captions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdCaptionsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).captions(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchVideosVideoIdCaptionsLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['captions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVideosVideoIdCaptionsLanguageMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getVideosVideoIdChaptersQueryKey(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['chapters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{videoId}/chapters', params, keyArgs] as const
}

export function getVideosVideoIdChaptersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['chapters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdChaptersQueryKey>
  >({
    queryKey: getVideosVideoIdChaptersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .chapters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideosVideoIdChapters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideosVideoIdChaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['chapters']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdChaptersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getVideosVideoIdChaptersLanguageQueryKey(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['chapters']>[0],
) {
  return ['videos', '/videos/{videoId}/chapters/{language}', params, params2] as const
}

export function getVideosVideoIdChaptersLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['chapters']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdChaptersLanguageQueryKey>
  >({
    queryKey: getVideosVideoIdChaptersLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .chapters(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideosVideoIdChaptersLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['chapters']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideosVideoIdChaptersLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdChaptersLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostVideosVideoIdChaptersLanguageMutationKey() {
  return ['videos', '/videos/{videoId}/chapters/{language}', 'POST'] as const
}

export function getPostVideosVideoIdChaptersLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['chapters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdChaptersLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).chapters(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostVideosVideoIdChaptersLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['chapters']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVideosVideoIdChaptersLanguageMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteVideosVideoIdChaptersLanguageMutationKey() {
  return ['videos', '/videos/{videoId}/chapters/{language}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdChaptersLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.videos>[0],
  params2: Parameters<ReturnType<typeof client.videos>['chapters']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVideosVideoIdChaptersLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).chapters(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteVideosVideoIdChaptersLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  params2: () => Parameters<ReturnType<typeof client.videos>['chapters']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteVideosVideoIdChaptersLanguageMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostVideosVideoIdSourceMutationKey() {
  return ['videos', '/videos/{videoId}/source', 'POST'] as const
}

export function getPostVideosVideoIdSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['source']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['source']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['source']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).source.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostVideosVideoIdSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['source']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.videos>['source']['post']>[0]
          options?: Parameters<ReturnType<typeof client.videos>['source']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVideosVideoIdSourceMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getVideosVideoIdStatusQueryKey(params: Parameters<typeof client.videos>[0]) {
  return ['videos', '/videos/{videoId}/status', params] as const
}

export function getVideosVideoIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.videos>[0],
  options?: Parameters<ReturnType<typeof client.videos>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVideosVideoIdStatusQueryKey>
  >({
    queryKey: getVideosVideoIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .videos(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectVideosVideoIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVideosVideoIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['status']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVideosVideoIdStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostVideosVideoIdThumbnailMutationKey() {
  return ['videos', '/videos/{videoId}/thumbnail', 'POST'] as const
}

export function getPostVideosVideoIdThumbnailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['thumbnail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['thumbnail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVideosVideoIdThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).thumbnail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostVideosVideoIdThumbnail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.videos>['thumbnail']['post']>[0]
          options?: Parameters<ReturnType<typeof client.videos>['thumbnail']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVideosVideoIdThumbnailMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchVideosVideoIdThumbnailMutationKey() {
  return ['videos', '/videos/{videoId}/thumbnail', 'PATCH'] as const
}

export function getPatchVideosVideoIdThumbnailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.videos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.videos>['thumbnail']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.videos>['thumbnail']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVideosVideoIdThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.videos(params).thumbnail.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchVideosVideoIdThumbnail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.videos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.videos>['thumbnail']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.videos>['thumbnail']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVideosVideoIdThumbnailMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksQueryKey>
  >({
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostWebhooksMutationKey() {
  return ['webhooks', '/webhooks', 'POST'] as const
}

export function getPostWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.post>[0]
      options?: Parameters<typeof client.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.post>[0]
          options?: Parameters<typeof client.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWebhooksWebhookIdQueryKey(params: Parameters<typeof client.webhooks>[0]) {
  return ['webhooks', '/webhooks/{webhookId}', params] as const
}

export function getWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWebhooksWebhookIdQueryKey>
  >({
    queryKey: getWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWebhooksWebhookIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteWebhooksWebhookIdMutationKey() {
  return ['webhooks', '/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
