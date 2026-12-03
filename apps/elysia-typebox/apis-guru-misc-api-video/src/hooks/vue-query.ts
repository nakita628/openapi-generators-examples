import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAccountQueryOptions(options?: Parameters<typeof client.account.get>[0]) {
  return {
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.account.get({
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

export function getAnalyticsLiveStreamsLiveStreamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.analytics)['live-streams']>[0]>,
  options?: Parameters<ReturnType<(typeof client.analytics)['live-streams']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/live-streams/{liveStreamId}', toValue(params), keyArgs] as const
}

export function getAnalyticsLiveStreamsLiveStreamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.analytics)['live-streams']>[0]>,
  options?: Parameters<ReturnType<(typeof client.analytics)['live-streams']>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsLiveStreamsLiveStreamIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics['live-streams'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsLiveStreamsLiveStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.analytics)['live-streams']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.analytics)['live-streams']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsLiveStreamsLiveStreamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.analytics)['live-streams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsLiveStreamsLiveStreamIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics['live-streams'](toValue(params)).get({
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

export function getAnalyticsSessionsSessionIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.sessions>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/sessions/{sessionId}/events', toValue(params), keyArgs] as const
}

export function getAnalyticsSessionsSessionIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.sessions>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.sessions>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsSessionsSessionIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics
        .sessions(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsSessionsSessionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.sessions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.sessions>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsSessionsSessionIdEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.sessions>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsSessionsSessionIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics
          .sessions(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnalyticsVideosVideoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics/videos/{videoId}', toValue(params), keyArgs] as const
}

export function getAnalyticsVideosVideoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.analytics.videos>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnalyticsVideosVideoIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.analytics
        .videos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnalyticsVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.analytics.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.analytics.videos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnalyticsVideosVideoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.analytics.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnalyticsVideosVideoIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.analytics
          .videos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostAuthApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.auth)['api-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthApiKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAuthRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.auth.refresh.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.auth.refresh.post>[0]
            options?: Parameters<typeof client.auth.refresh.post>[1]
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
  const mutationDefaults = getPostAuthRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveStreamsQueryKey(
  options?: Parameters<(typeof client)['live-streams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['live-streams', '/live-streams', keyArgs] as const
}

export function getLiveStreamsQueryOptions(
  options?: Parameters<(typeof client)['live-streams']['get']>[0],
) {
  return {
    queryKey: getLiveStreamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['live-streams'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveStreams<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['live-streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-streams']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['live-streams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['live-streams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveStreamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['live-streams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLiveStreamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['live-streams'].get({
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

export function usePostLiveStreams<
  TError = Exclude<Awaited<ReturnType<(typeof client)['live-streams']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLiveStreamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLiveStreamsLiveStreamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
) {
  return ['live-streams', '/live-streams/{liveStreamId}', toValue(params)] as const
}

export function getLiveStreamsLiveStreamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['live-streams']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLiveStreamsLiveStreamIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['live-streams'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLiveStreamsLiveStreamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLiveStreamsLiveStreamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['live-streams']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLiveStreamsLiveStreamIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['live-streams'](toValue(params)).get({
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

export function getDeleteLiveStreamsLiveStreamIdMutationKey() {
  return ['live-streams', '/live-streams/{liveStreamId}', 'DELETE'] as const
}

export function getDeleteLiveStreamsLiveStreamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>) {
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
      const { data, error } = await client['live-streams'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLiveStreamsLiveStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveStreamsLiveStreamIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>) {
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
      const { data, error } = await client['live-streams'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLiveStreamsLiveStreamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLiveStreamsLiveStreamIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>) {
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
      const { data, error } = await client['live-streams'](toValue(params)).thumbnail.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostLiveStreamsLiveStreamIdThumbnail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['live-streams']>['thumbnail']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['live-streams']>['thumbnail']['post']
            >[1]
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
  const mutationDefaults = getPostLiveStreamsLiveStreamIdThumbnailMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>) {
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
      const { data, error } = await client['live-streams'](toValue(params)).thumbnail.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLiveStreamsLiveStreamIdThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['live-streams']>['thumbnail']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['live-streams']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLiveStreamsLiveStreamIdThumbnailMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlayersQueryKey(options?: Parameters<typeof client.players.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['players', '/players', keyArgs] as const
}

export function getPlayersQueryOptions(options?: Parameters<typeof client.players.get>[0]) {
  return {
    queryKey: getPlayersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.players.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlayers<
  TData = Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.players.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.players.get>>, { error: null }>['data'],
          ReturnType<typeof getPlayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.players.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlayersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.players.get({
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

export function usePostPlayers<
  TError = Exclude<Awaited<ReturnType<typeof client.players.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.players.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.players.post>[0]
            options?: Parameters<typeof client.players.post>[1]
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
  const mutationDefaults = getPostPlayersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlayersPlayerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
) {
  return ['players', '/players/{playerId}', toValue(params)] as const
}

export function getPlayersPlayerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: Parameters<ReturnType<typeof client.players>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlayersPlayerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .players(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlayersPlayerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.players>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlayersPlayerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.players>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlayersPlayerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .players(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeletePlayersPlayerIdMutationKey() {
  return ['players', '/players/{playerId}', 'DELETE'] as const
}

export function getDeletePlayersPlayerIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>) {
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
      const { data, error } = await client.players(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlayersPlayerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlayersPlayerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPlayersPlayerIdMutationKey() {
  return ['players', '/players/{playerId}', 'PATCH'] as const
}

export function getPatchPlayersPlayerIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>) {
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
      const { data, error } = await client.players(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlayersPlayerId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.players>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlayersPlayerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>) {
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
      const { data, error } = await client.players(toValue(params)).logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlayersPlayerIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlayersPlayerIdLogoMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>) {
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
      const { data, error } = await client.players(toValue(params)).logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlayersPlayerIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.players>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.players>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlayersPlayerIdLogoMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.upload.post>[0]
            options: Parameters<typeof client.upload.post>[1]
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
  const mutationDefaults = getPostUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUploadTokensQueryKey(
  options?: Parameters<(typeof client)['upload-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['upload-tokens', '/upload-tokens', keyArgs] as const
}

export function getUploadTokensQueryOptions(
  options?: Parameters<(typeof client)['upload-tokens']['get']>[0],
) {
  return {
    queryKey: getUploadTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['upload-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUploadTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['upload-tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUploadTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['upload-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUploadTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['upload-tokens'].get({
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

export function usePostUploadTokens<
  TError = Exclude<Awaited<ReturnType<(typeof client)['upload-tokens']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUploadTokensUploadTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['upload-tokens']>[0]>,
) {
  return ['upload-tokens', '/upload-tokens/{uploadToken}', toValue(params)] as const
}

export function getUploadTokensUploadTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['upload-tokens']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['upload-tokens']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUploadTokensUploadTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['upload-tokens'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUploadTokensUploadToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['upload-tokens']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUploadTokensUploadTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['upload-tokens']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUploadTokensUploadTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['upload-tokens'](toValue(params)).get({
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

export function getDeleteUploadTokensUploadTokenMutationKey() {
  return ['upload-tokens', '/upload-tokens/{uploadToken}', 'DELETE'] as const
}

export function getDeleteUploadTokensUploadTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['upload-tokens']>[0]>) {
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
      const { data, error } = await client['upload-tokens'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUploadTokensUploadToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['upload-tokens']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['upload-tokens']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUploadTokensUploadTokenMutationOptions<TError, TOnMutateResult>(
    params,
  )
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

export function usePostVideos<
  TError = Exclude<Awaited<ReturnType<typeof client.videos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.videos.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.videos.post>[0]
            options?: Parameters<typeof client.videos.post>[1]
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
  const mutationDefaults = getPostVideosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideosVideoIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
) {
  return ['videos', '/videos/{videoId}', toValue(params)] as const
}

export function getVideosVideoIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.videos>['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosVideoIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosVideoIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVideosVideoIdMutationKey() {
  return ['videos', '/videos/{videoId}', 'DELETE'] as const
}

export function getDeleteVideosVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>) {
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
      const { data, error } = await client.videos(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVideosVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosVideoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchVideosVideoIdMutationKey() {
  return ['videos', '/videos/{videoId}', 'PATCH'] as const
}

export function getPatchVideosVideoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>) {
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
      const { data, error } = await client.videos(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVideosVideoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.videos>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVideosVideoIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideosVideoIdCaptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.videos>['captions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{videoId}/captions', toValue(params), keyArgs] as const
}

export function getVideosVideoIdCaptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.videos>['captions']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosVideoIdCaptionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videos(toValue(params))
        .captions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoIdCaptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['captions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdCaptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['captions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosVideoIdCaptionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videos(toValue(params))
          .captions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosVideoIdCaptionsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
) {
  return [
    'videos',
    '/videos/{videoId}/captions/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVideosVideoIdCaptionsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosVideoIdCaptionsLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videos(toValue(params))
        .captions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoIdCaptionsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdCaptionsLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosVideoIdCaptionsLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videos(toValue(params))
          .captions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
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
      const { data, error } = await client
        .videos(toValue(params))
        .captions(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideosVideoIdCaptionsLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['captions']>['post']
            >[1]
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
  const mutationDefaults = getPostVideosVideoIdCaptionsLanguageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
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
      const { data, error } = await client
        .videos(toValue(params))
        .captions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVideosVideoIdCaptionsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosVideoIdCaptionsLanguageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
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
      const { data, error } = await client
        .videos(toValue(params))
        .captions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVideosVideoIdCaptionsLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['captions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['captions']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['captions']>['patch']
            >[1]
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
  const mutationDefaults = getPatchVideosVideoIdCaptionsLanguageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideosVideoIdChaptersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.videos>['chapters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['videos', '/videos/{videoId}/chapters', toValue(params), keyArgs] as const
}

export function getVideosVideoIdChaptersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.videos>['chapters']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosVideoIdChaptersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videos(toValue(params))
        .chapters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoIdChapters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['chapters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdChaptersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['chapters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosVideoIdChaptersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videos(toValue(params))
          .chapters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVideosVideoIdChaptersLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
) {
  return [
    'videos',
    '/videos/{videoId}/chapters/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVideosVideoIdChaptersLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosVideoIdChaptersLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videos(toValue(params))
        .chapters(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoIdChaptersLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdChaptersLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosVideoIdChaptersLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videos(toValue(params))
          .chapters(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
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
      const { data, error } = await client
        .videos(toValue(params))
        .chapters(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideosVideoIdChaptersLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.videos>['chapters']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.videos>['chapters']>['post']
            >[1]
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
  const mutationDefaults = getPostVideosVideoIdChaptersLanguageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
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
      const { data, error } = await client
        .videos(toValue(params))
        .chapters(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVideosVideoIdChaptersLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.videos>['chapters']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.videos>['chapters']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVideosVideoIdChaptersLanguageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>) {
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
      const { data, error } = await client.videos(toValue(params)).source.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideosVideoIdSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['source']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideosVideoIdSourceMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVideosVideoIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
) {
  return ['videos', '/videos/{videoId}/status', toValue(params)] as const
}

export function getVideosVideoIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.videos>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getVideosVideoIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .videos(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVideosVideoIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.videos>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVideosVideoIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.videos>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVideosVideoIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .videos(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>) {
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
      const { data, error } = await client.videos(toValue(params)).thumbnail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVideosVideoIdThumbnail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVideosVideoIdThumbnailMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>) {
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
      const { data, error } = await client.videos(toValue(params)).thumbnail.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVideosVideoIdThumbnail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.videos>['thumbnail']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.videos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVideosVideoIdThumbnailMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksQueryKey(options?: Parameters<typeof client.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhooks', '/webhooks', keyArgs] as const
}

export function getWebhooksQueryOptions(options?: Parameters<typeof client.webhooks.get>[0]) {
  return {
    queryKey: getWebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhooks.get({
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

export function usePostWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.post>[0]
            options?: Parameters<typeof client.webhooks.post>[1]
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
  const mutationDefaults = getPostWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhooksWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
) {
  return ['webhooks', '/webhooks/{webhookId}', toValue(params)] as const
}

export function getWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhooksWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>) {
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
      const { data, error } = await client.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
