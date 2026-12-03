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

export function getApiKey() {
  return ['api'] as const
}

export function getContentKey() {
  return ['content'] as const
}

export function getFeedKey() {
  return ['feed'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getLogoutKey() {
  return ['logout'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getApiV1AlbumQueryKey(options?: Parameters<typeof client.api.v1.album.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/album', keyArgs] as const
}

export function getApiV1AlbumQueryOptions(options?: Parameters<typeof client.api.v1.album.get>[0]) {
  return {
    queryKey: getApiV1AlbumQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.album.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Album<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.album.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.album.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.album.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.album.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1AlbumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.album.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AlbumQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.album.get({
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

export function getPostApiV1AlbumMutationKey() {
  return ['api', '/api/v1/album', 'POST'] as const
}

export function getPostApiV1AlbumMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.album.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.album.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.album.post>[0]
      options?: Parameters<typeof client.api.v1.album.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AlbumMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.album.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Album<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.album.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.album.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.album.post>[0]
            options?: Parameters<typeof client.api.v1.album.post>[1]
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
  const mutationDefaults = getPostApiV1AlbumMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AlbumIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>,
) {
  return ['api', '/api/v1/album/{id}', toValue(params)] as const
}

export function getApiV1AlbumIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.album>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AlbumIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .album(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AlbumId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AlbumIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.album>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AlbumIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .album(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AlbumIdMutationKey() {
  return ['api', '/api/v1/album/{id}', 'PUT'] as const
}

export function getPutApiV1AlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.album>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.album>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.album(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.album>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.album>['put']>[1]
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
  const mutationDefaults = getPutApiV1AlbumIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AlbumIdMutationKey() {
  return ['api', '/api/v1/album/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.album>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.album>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.album(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.album>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.album>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.album>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.album>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1AlbumIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1AlbumMonitorMutationKey() {
  return ['api', '/api/v1/album/monitor', 'PUT'] as const
}

export function getPutApiV1AlbumMonitorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.album.monitor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.album.monitor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.album.monitor.put>[0]
      options?: Parameters<typeof client.api.v1.album.monitor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AlbumMonitorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.album.monitor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AlbumMonitor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.album.monitor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.album.monitor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.album.monitor.put>[0]
            options?: Parameters<typeof client.api.v1.album.monitor.put>[1]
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
  const mutationDefaults = getPutApiV1AlbumMonitorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AlbumLookupQueryKey(
  options?: Parameters<typeof client.api.v1.album.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/album/lookup', keyArgs] as const
}

export function getApiV1AlbumLookupQueryOptions(
  options?: Parameters<typeof client.api.v1.album.lookup.get>[0],
) {
  return {
    queryKey: getApiV1AlbumLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.album.lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AlbumLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.album.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.album.lookup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.album.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.album.lookup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AlbumLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.album.lookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AlbumLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.album.lookup.get({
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

export function getPostApiV1AlbumstudioMutationKey() {
  return ['api', '/api/v1/albumstudio', 'POST'] as const
}

export function getPostApiV1AlbumstudioMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.albumstudio.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.albumstudio.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.albumstudio.post>[0]
      options?: Parameters<typeof client.api.v1.albumstudio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AlbumstudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.albumstudio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Albumstudio<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.albumstudio.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.albumstudio.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.albumstudio.post>[0]
            options?: Parameters<typeof client.api.v1.albumstudio.post>[1]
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
  const mutationDefaults = getPostApiV1AlbumstudioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQueryKey() {
  return ['api', '/api'] as const
}

export function getApiQueryOptions(options?: Parameters<typeof client.api.get>[0]) {
  return {
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApi<
  TData = Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.get>>, { error: null }>['data'],
          ReturnType<typeof getApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.get({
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

export function getApiV1ArtistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>,
) {
  return ['api', '/api/v1/artist/{id}', toValue(params)] as const
}

export function getApiV1ArtistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.artist>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ArtistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .artist(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ArtistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ArtistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.artist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ArtistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .artist(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ArtistIdMutationKey() {
  return ['api', '/api/v1/artist/{id}', 'PUT'] as const
}

export function getPutApiV1ArtistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.artist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.artist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ArtistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.artist(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ArtistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.artist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.artist>['put']>[1]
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
  const mutationDefaults = getPutApiV1ArtistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ArtistIdMutationKey() {
  return ['api', '/api/v1/artist/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ArtistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.artist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.artist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ArtistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.artist(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ArtistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.artist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.artist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.artist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.artist>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ArtistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ArtistQueryKey(options?: Parameters<typeof client.api.v1.artist.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/artist', keyArgs] as const
}

export function getApiV1ArtistQueryOptions(
  options?: Parameters<typeof client.api.v1.artist.get>[0],
) {
  return {
    queryKey: getApiV1ArtistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.artist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Artist<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.artist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.artist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.artist.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ArtistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.artist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ArtistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.artist.get({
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

export function getPostApiV1ArtistMutationKey() {
  return ['api', '/api/v1/artist', 'POST'] as const
}

export function getPostApiV1ArtistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.artist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.artist.post>[0]
      options?: Parameters<typeof client.api.v1.artist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ArtistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.artist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Artist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.artist.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.artist.post>[0]
            options?: Parameters<typeof client.api.v1.artist.post>[1]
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
  const mutationDefaults = getPostApiV1ArtistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1ArtistEditorMutationKey() {
  return ['api', '/api/v1/artist/editor', 'PUT'] as const
}

export function getPutApiV1ArtistEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.artist.editor.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.artist.editor.put>[0]
      options?: Parameters<typeof client.api.v1.artist.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ArtistEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.artist.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ArtistEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.artist.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.artist.editor.put>[0]
            options?: Parameters<typeof client.api.v1.artist.editor.put>[1]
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
  const mutationDefaults = getPutApiV1ArtistEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ArtistEditorMutationKey() {
  return ['api', '/api/v1/artist/editor', 'DELETE'] as const
}

export function getDeleteApiV1ArtistEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.artist.editor.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.artist.editor.delete>[0]
      options?: Parameters<typeof client.api.v1.artist.editor.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ArtistEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.artist.editor.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ArtistEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.editor.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.artist.editor.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.artist.editor.delete>[0]
            options?: Parameters<typeof client.api.v1.artist.editor.delete>[1]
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
  const mutationDefaults = getDeleteApiV1ArtistEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ArtistLookupQueryKey(
  options?: Parameters<typeof client.api.v1.artist.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/artist/lookup', keyArgs] as const
}

export function getApiV1ArtistLookupQueryOptions(
  options?: Parameters<typeof client.api.v1.artist.lookup.get>[0],
) {
  return {
    queryKey: getApiV1ArtistLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.artist.lookup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ArtistLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.artist.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.artist.lookup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.artist.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.artist.lookup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ArtistLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.artist.lookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ArtistLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.artist.lookup.get({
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

export function getLoginQueryKey() {
  return ['login', '/login'] as const
}

export function getLoginQueryOptions(options?: Parameters<typeof client.login.get>[0]) {
  return {
    queryKey: getLoginQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.login.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogin<
  TData = Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.login.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.login.get>>, { error: null }>['data'],
          ReturnType<typeof getLoginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLoginQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.login.get({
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

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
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
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogoutQueryKey() {
  return ['logout', '/logout'] as const
}

export function getLogoutQueryOptions(options?: Parameters<typeof client.logout.get>[0]) {
  return {
    queryKey: getLogoutQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogout<
  TData = Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.logout.get>>, { error: null }>['data'],
          ReturnType<typeof getLogoutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogoutQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.logout.get({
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

export function getApiV1AutotaggingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>,
) {
  return ['api', '/api/v1/autotagging/{id}', toValue(params)] as const
}

export function getApiV1AutotaggingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.autotagging>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1AutotaggingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .autotagging(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AutotaggingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AutotaggingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.autotagging>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1AutotaggingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .autotagging(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1AutotaggingIdMutationKey() {
  return ['api', '/api/v1/autotagging/{id}', 'PUT'] as const
}

export function getPutApiV1AutotaggingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.autotagging>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.autotagging>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AutotaggingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.autotagging(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.autotagging>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.autotagging>['put']>[1]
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
  const mutationDefaults = getPutApiV1AutotaggingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1AutotaggingIdMutationKey() {
  return ['api', '/api/v1/autotagging/{id}', 'DELETE'] as const
}

export function getDeleteApiV1AutotaggingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.autotagging>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.autotagging>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AutotaggingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.autotagging(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1AutotaggingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.autotagging>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.autotagging>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.autotagging>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.autotagging>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1AutotaggingIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1AutotaggingQueryKey() {
  return ['api', '/api/v1/autotagging'] as const
}

export function getApiV1AutotaggingQueryOptions(
  options?: Parameters<typeof client.api.v1.autotagging.get>[0],
) {
  return {
    queryKey: getApiV1AutotaggingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.autotagging.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Autotagging<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.autotagging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.autotagging.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.autotagging.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.autotagging.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AutotaggingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.autotagging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AutotaggingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.autotagging.get({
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

export function getPostApiV1AutotaggingMutationKey() {
  return ['api', '/api/v1/autotagging', 'POST'] as const
}

export function getPostApiV1AutotaggingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.autotagging.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.autotagging.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.autotagging.post>[0]
      options?: Parameters<typeof client.api.v1.autotagging.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AutotaggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.autotagging.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Autotagging<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.autotagging.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.autotagging.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.autotagging.post>[0]
            options?: Parameters<typeof client.api.v1.autotagging.post>[1]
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
  const mutationDefaults = getPostApiV1AutotaggingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AutotaggingSchemaQueryKey() {
  return ['api', '/api/v1/autotagging/schema'] as const
}

export function getApiV1AutotaggingSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.autotagging.schema.get>[0],
) {
  return {
    queryKey: getApiV1AutotaggingSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.autotagging.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1AutotaggingSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.autotagging.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.autotagging.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.autotagging.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.autotagging.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1AutotaggingSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.autotagging.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1AutotaggingSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.autotagging.schema.get({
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

export function getApiV1SystemBackupQueryKey() {
  return ['api', '/api/v1/system/backup'] as const
}

export function getApiV1SystemBackupQueryOptions(
  options?: Parameters<typeof client.api.v1.system.backup.get>[0],
) {
  return {
    queryKey: getApiV1SystemBackupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.backup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemBackup<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.backup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.backup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.backup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.backup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemBackupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.backup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemBackupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.backup.get({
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

export function getDeleteApiV1SystemBackupIdMutationKey() {
  return ['api', '/api/v1/system/backup/{id}', 'DELETE'] as const
}

export function getDeleteApiV1SystemBackupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.backup>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SystemBackupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system
        .backup(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SystemBackupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.backup>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.system.backup>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1SystemBackupIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1SystemBackupRestoreIdMutationKey() {
  return ['api', '/api/v1/system/backup/restore/{id}', 'POST'] as const
}

export function getPostApiV1SystemBackupRestoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.backup.restore>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemBackupRestoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.backup
        .restore(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SystemBackupRestoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.backup.restore>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.backup.restore>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.system.backup.restore>['post']>[1]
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
  const mutationDefaults = getPostApiV1SystemBackupRestoreIdMutationOptions<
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

export function getPostApiV1SystemBackupRestoreUploadMutationKey() {
  return ['api', '/api/v1/system/backup/restore/upload', 'POST'] as const
}

export function getPostApiV1SystemBackupRestoreUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[0]
      options?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemBackupRestoreUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.backup.restore.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SystemBackupRestoreUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.backup.restore.upload.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[0]
            options?: Parameters<typeof client.api.v1.system.backup.restore.upload.post>[1]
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
  const mutationDefaults = getPostApiV1SystemBackupRestoreUploadMutationOptions<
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

export function getApiV1BlocklistQueryKey(
  options?: Parameters<typeof client.api.v1.blocklist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/blocklist', keyArgs] as const
}

export function getApiV1BlocklistQueryOptions(
  options?: Parameters<typeof client.api.v1.blocklist.get>[0],
) {
  return {
    queryKey: getApiV1BlocklistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.blocklist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Blocklist<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.blocklist.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1BlocklistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.blocklist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BlocklistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.blocklist.get({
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

export function getDeleteApiV1BlocklistIdMutationKey() {
  return ['api', '/api/v1/blocklist/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BlocklistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.blocklist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BlocklistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.blocklist(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BlocklistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.blocklist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.blocklist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.blocklist>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1BlocklistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1BlocklistBulkMutationKey() {
  return ['api', '/api/v1/blocklist/bulk', 'DELETE'] as const
}

export function getDeleteApiV1BlocklistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.blocklist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.blocklist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BlocklistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.blocklist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BlocklistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.blocklist.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.blocklist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.blocklist.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1BlocklistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CalendarQueryKey(
  options?: Parameters<typeof client.api.v1.calendar.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/calendar', keyArgs] as const
}

export function getApiV1CalendarQueryOptions(
  options?: Parameters<typeof client.api.v1.calendar.get>[0],
) {
  return {
    queryKey: getApiV1CalendarQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.calendar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Calendar<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.calendar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.calendar.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1CalendarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.calendar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CalendarQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.calendar.get({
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

export function getApiV1CalendarIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.calendar>[0]>,
) {
  return ['api', '/api/v1/calendar/{id}', toValue(params)] as const
}

export function getApiV1CalendarIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.calendar>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.calendar>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CalendarIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .calendar(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CalendarId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.calendar>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.calendar>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CalendarIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.calendar>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CalendarIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .calendar(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFeedV1CalendarLidarrIcsQueryKey(
  options?: Parameters<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feed', '/feed/v1/calendar/lidarr.ics', keyArgs] as const
}

export function getFeedV1CalendarLidarrIcsQueryOptions(
  options?: Parameters<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>[0],
) {
  return {
    queryKey: getFeedV1CalendarLidarrIcsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.feed.v1.calendar['lidarr.ics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFeedV1CalendarLidarrIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedV1CalendarLidarrIcsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.feed.v1.calendar)['lidarr.ics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFeedV1CalendarLidarrIcsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.feed.v1.calendar['lidarr.ics'].get({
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

export function getApiV1CommandIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.command>[0]>,
) {
  return ['api', '/api/v1/command/{id}', toValue(params)] as const
}

export function getApiV1CommandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.command>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.command>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CommandIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .command(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CommandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.command>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CommandIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.command>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CommandIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .command(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1CommandIdMutationKey() {
  return ['api', '/api/v1/command/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CommandIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.command>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CommandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.command(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CommandId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.command>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.command>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.command>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CommandIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CommandQueryKey() {
  return ['api', '/api/v1/command'] as const
}

export function getApiV1CommandQueryOptions(
  options?: Parameters<typeof client.api.v1.command.get>[0],
) {
  return {
    queryKey: getApiV1CommandQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.command.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Command<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.command.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1CommandQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.command.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CommandQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.command.get({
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

export function getPostApiV1CommandMutationKey() {
  return ['api', '/api/v1/command', 'POST'] as const
}

export function getPostApiV1CommandMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.command.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.command.post>[0]
      options?: Parameters<typeof client.api.v1.command.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.command.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Command<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.command.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.command.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.command.post>[0]
            options?: Parameters<typeof client.api.v1.command.post>[1]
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
  const mutationDefaults = getPostApiV1CommandMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomfilterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>,
) {
  return ['api', '/api/v1/customfilter/{id}', toValue(params)] as const
}

export function getApiV1CustomfilterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CustomfilterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customfilter(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomfilterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomfilterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CustomfilterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customfilter(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CustomfilterIdMutationKey() {
  return ['api', '/api/v1/customfilter/{id}', 'PUT'] as const
}

export function getPutApiV1CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customfilter(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['put']>[1]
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
  const mutationDefaults = getPutApiV1CustomfilterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1CustomfilterIdMutationKey() {
  return ['api', '/api/v1/customfilter/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CustomfilterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomfilterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .customfilter(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CustomfilterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customfilter>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customfilter>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customfilter>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CustomfilterIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CustomfilterQueryKey() {
  return ['api', '/api/v1/customfilter'] as const
}

export function getApiV1CustomfilterQueryOptions(
  options?: Parameters<typeof client.api.v1.customfilter.get>[0],
) {
  return {
    queryKey: getApiV1CustomfilterQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.customfilter.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Customfilter<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customfilter.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customfilter.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customfilter.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomfilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customfilter.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CustomfilterQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.customfilter.get({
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

export function getPostApiV1CustomfilterMutationKey() {
  return ['api', '/api/v1/customfilter', 'POST'] as const
}

export function getPostApiV1CustomfilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customfilter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customfilter.post>[0]
      options?: Parameters<typeof client.api.v1.customfilter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomfilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customfilter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Customfilter<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customfilter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customfilter.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customfilter.post>[0]
            options?: Parameters<typeof client.api.v1.customfilter.post>[1]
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
  const mutationDefaults = getPostApiV1CustomfilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomformatIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>,
) {
  return ['api', '/api/v1/customformat/{id}', toValue(params)] as const
}

export function getApiV1CustomformatIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.customformat>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CustomformatIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .customformat(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomformatId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomformatIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.customformat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CustomformatIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .customformat(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CustomformatIdMutationKey() {
  return ['api', '/api/v1/customformat/{id}', 'PUT'] as const
}

export function getPutApiV1CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customformat>['put']>[1]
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
  const mutationDefaults = getPutApiV1CustomformatIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1CustomformatIdMutationKey() {
  return ['api', '/api/v1/customformat/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CustomformatIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomformatIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .customformat(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CustomformatId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.customformat>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.customformat>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.customformat>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CustomformatIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CustomformatQueryKey() {
  return ['api', '/api/v1/customformat'] as const
}

export function getApiV1CustomformatQueryOptions(
  options?: Parameters<typeof client.api.v1.customformat.get>[0],
) {
  return {
    queryKey: getApiV1CustomformatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.customformat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Customformat<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customformat.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomformatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customformat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CustomformatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.customformat.get({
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

export function getPostApiV1CustomformatMutationKey() {
  return ['api', '/api/v1/customformat', 'POST'] as const
}

export function getPostApiV1CustomformatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.customformat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customformat.post>[0]
      options?: Parameters<typeof client.api.v1.customformat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CustomformatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Customformat<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customformat.post>[0]
            options?: Parameters<typeof client.api.v1.customformat.post>[1]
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
  const mutationDefaults = getPostApiV1CustomformatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1CustomformatBulkMutationKey() {
  return ['api', '/api/v1/customformat/bulk', 'PUT'] as const
}

export function getPutApiV1CustomformatBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.customformat.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customformat.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.customformat.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CustomformatBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CustomformatBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.customformat.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customformat.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.customformat.bulk.put>[1]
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
  const mutationDefaults = getPutApiV1CustomformatBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1CustomformatBulkMutationKey() {
  return ['api', '/api/v1/customformat/bulk', 'DELETE'] as const
}

export function getDeleteApiV1CustomformatBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.customformat.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.customformat.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.customformat.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.customformat.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CustomformatBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.customformat.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CustomformatBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.customformat.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.customformat.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.customformat.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1CustomformatBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CustomformatSchemaQueryKey() {
  return ['api', '/api/v1/customformat/schema'] as const
}

export function getApiV1CustomformatSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.customformat.schema.get>[0],
) {
  return {
    queryKey: getApiV1CustomformatSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.customformat.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CustomformatSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.customformat.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CustomformatSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.customformat.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CustomformatSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.customformat.schema.get({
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

export function getApiV1WantedCutoffQueryKey(
  options?: Parameters<typeof client.api.v1.wanted.cutoff.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/wanted/cutoff', keyArgs] as const
}

export function getApiV1WantedCutoffQueryOptions(
  options?: Parameters<typeof client.api.v1.wanted.cutoff.get>[0],
) {
  return {
    queryKey: getApiV1WantedCutoffQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.wanted.cutoff.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WantedCutoff<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.wanted.cutoff.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WantedCutoffQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.wanted.cutoff.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WantedCutoffQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.wanted.cutoff.get({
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

export function getApiV1WantedCutoffIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.wanted.cutoff>[0]>,
) {
  return ['api', '/api/v1/wanted/cutoff/{id}', toValue(params)] as const
}

export function getApiV1WantedCutoffIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.wanted.cutoff>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WantedCutoffIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.wanted
        .cutoff(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WantedCutoffId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.wanted.cutoff>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WantedCutoffIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.wanted.cutoff>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WantedCutoffIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.wanted
          .cutoff(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1DelayprofileQueryKey() {
  return ['api', '/api/v1/delayprofile'] as const
}

export function getApiV1DelayprofileQueryOptions(
  options?: Parameters<typeof client.api.v1.delayprofile.get>[0],
) {
  return {
    queryKey: getApiV1DelayprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.delayprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Delayprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.delayprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DelayprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.delayprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DelayprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.delayprofile.get({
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

export function getPostApiV1DelayprofileMutationKey() {
  return ['api', '/api/v1/delayprofile', 'POST'] as const
}

export function getPostApiV1DelayprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.delayprofile.post>[0]
      options?: Parameters<typeof client.api.v1.delayprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DelayprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Delayprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.delayprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.delayprofile.post>[0]
            options?: Parameters<typeof client.api.v1.delayprofile.post>[1]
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
  const mutationDefaults = getPostApiV1DelayprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DelayprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>,
) {
  return ['api', '/api/v1/delayprofile/{id}', toValue(params)] as const
}

export function getApiV1DelayprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DelayprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .delayprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DelayprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DelayprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DelayprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .delayprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1DelayprofileIdMutationKey() {
  return ['api', '/api/v1/delayprofile/{id}', 'PUT'] as const
}

export function getPutApiV1DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['put']>[1]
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
  const mutationDefaults = getPutApiV1DelayprofileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1DelayprofileIdMutationKey() {
  return ['api', '/api/v1/delayprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1DelayprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DelayprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .delayprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DelayprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.delayprofile>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1DelayprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV1DelayprofileReorderIdMutationKey() {
  return ['api', '/api/v1/delayprofile/reorder/{id}', 'PUT'] as const
}

export function getPutApiV1DelayprofileReorderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile.reorder>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DelayprofileReorderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.delayprofile
        .reorder(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DelayprofileReorderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.delayprofile.reorder>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.delayprofile.reorder>['put']>[1]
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
  const mutationDefaults = getPutApiV1DelayprofileReorderIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1DiskspaceQueryKey() {
  return ['api', '/api/v1/diskspace'] as const
}

export function getApiV1DiskspaceQueryOptions(
  options?: Parameters<typeof client.api.v1.diskspace.get>[0],
) {
  return {
    queryKey: getApiV1DiskspaceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.diskspace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Diskspace<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.diskspace.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1DiskspaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.diskspace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DiskspaceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.diskspace.get({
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

export function getApiV1DownloadclientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>,
) {
  return ['api', '/api/v1/downloadclient/{id}', toValue(params)] as const
}

export function getApiV1DownloadclientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DownloadclientIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .downloadclient(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DownloadclientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DownloadclientIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .downloadclient(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1DownloadclientIdMutationKey() {
  return ['api', '/api/v1/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV1DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['put']>[1]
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
  const mutationDefaults = getPutApiV1DownloadclientIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1DownloadclientIdMutationKey() {
  return ['api', '/api/v1/downloadclient/{id}', 'DELETE'] as const
}

export function getDeleteApiV1DownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .downloadclient(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.downloadclient>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1DownloadclientIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1DownloadclientQueryKey() {
  return ['api', '/api/v1/downloadclient'] as const
}

export function getApiV1DownloadclientQueryOptions(
  options?: Parameters<typeof client.api.v1.downloadclient.get>[0],
) {
  return {
    queryKey: getApiV1DownloadclientQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Downloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DownloadclientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DownloadclientQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.downloadclient.get({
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

export function getPostApiV1DownloadclientMutationKey() {
  return ['api', '/api/v1/downloadclient', 'POST'] as const
}

export function getPostApiV1DownloadclientMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.post>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Downloadclient<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.post>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.post>[1]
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
  const mutationDefaults = getPostApiV1DownloadclientMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1DownloadclientBulkMutationKey() {
  return ['api', '/api/v1/downloadclient/bulk', 'PUT'] as const
}

export function getPutApiV1DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.bulk.put>[1]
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
  const mutationDefaults = getPutApiV1DownloadclientBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1DownloadclientBulkMutationKey() {
  return ['api', '/api/v1/downloadclient/bulk', 'DELETE'] as const
}

export function getDeleteApiV1DownloadclientBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DownloadclientBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DownloadclientBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1DownloadclientBulkMutationOptions<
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

export function getApiV1DownloadclientSchemaQueryKey() {
  return ['api', '/api/v1/downloadclient/schema'] as const
}

export function getApiV1DownloadclientSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.downloadclient.schema.get>[0],
) {
  return {
    queryKey: getApiV1DownloadclientSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.downloadclient.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DownloadclientSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DownloadclientSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.downloadclient.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DownloadclientSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.downloadclient.schema.get({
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

export function getPostApiV1DownloadclientTestMutationKey() {
  return ['api', '/api/v1/downloadclient/test', 'POST'] as const
}

export function getPostApiV1DownloadclientTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.downloadclient.test.post>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DownloadclientTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.downloadclient.test.post>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.test.post>[1]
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
  const mutationDefaults = getPostApiV1DownloadclientTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1DownloadclientTestallMutationKey() {
  return ['api', '/api/v1/downloadclient/testall', 'POST'] as const
}

export function getPostApiV1DownloadclientTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.downloadclient.testall.post>[0]
      options?: Parameters<typeof client.api.v1.downloadclient.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DownloadclientTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.downloadclient.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.downloadclient.testall.post>[0]
            options?: Parameters<typeof client.api.v1.downloadclient.testall.post>[1]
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
  const mutationDefaults = getPostApiV1DownloadclientTestallMutationOptions<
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

export function getPostApiV1DownloadclientActionNameMutationKey() {
  return ['api', '/api/v1/downloadclient/action/{name}', 'POST'] as const
}

export function getPostApiV1DownloadclientActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DownloadclientActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.downloadclient
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DownloadclientActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.downloadclient.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.downloadclient.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.downloadclient.action>['post']>[1]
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
  const mutationDefaults = getPostApiV1DownloadclientActionNameMutationOptions<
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

export function getApiV1ConfigDownloadclientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.downloadclient>[0]>,
) {
  return ['api', '/api/v1/config/downloadclient/{id}', toValue(params)] as const
}

export function getApiV1ConfigDownloadclientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.downloadclient>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigDownloadclientIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .downloadclient(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigDownloadclientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.downloadclient>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigDownloadclientIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigDownloadclientIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .downloadclient(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigDownloadclientIdMutationKey() {
  return ['api', '/api/v1/config/downloadclient/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigDownloadclientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.downloadclient>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigDownloadclientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config
        .downloadclient(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigDownloadclientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.downloadclient>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.downloadclient>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.downloadclient>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigDownloadclientIdMutationOptions<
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

export function getApiV1ConfigDownloadclientQueryKey() {
  return ['api', '/api/v1/config/downloadclient'] as const
}

export function getApiV1ConfigDownloadclientQueryOptions(
  options?: Parameters<typeof client.api.v1.config.downloadclient.get>[0],
) {
  return {
    queryKey: getApiV1ConfigDownloadclientQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.downloadclient.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigDownloadclient<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.downloadclient.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigDownloadclientQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.downloadclient.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigDownloadclientQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.downloadclient.get({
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

export function getApiV1FilesystemQueryKey(
  options?: Parameters<typeof client.api.v1.filesystem.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/filesystem', keyArgs] as const
}

export function getApiV1FilesystemQueryOptions(
  options?: Parameters<typeof client.api.v1.filesystem.get>[0],
) {
  return {
    queryKey: getApiV1FilesystemQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.filesystem.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Filesystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FilesystemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filesystem.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1FilesystemQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.filesystem.get({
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

export function getApiV1FilesystemTypeQueryKey(
  options?: Parameters<typeof client.api.v1.filesystem.type.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/filesystem/type', keyArgs] as const
}

export function getApiV1FilesystemTypeQueryOptions(
  options?: Parameters<typeof client.api.v1.filesystem.type.get>[0],
) {
  return {
    queryKey: getApiV1FilesystemTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.filesystem.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1FilesystemType<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.type.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FilesystemTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filesystem.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1FilesystemTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.filesystem.type.get({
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

export function getApiV1FilesystemMediafilesQueryKey(
  options?: Parameters<typeof client.api.v1.filesystem.mediafiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/filesystem/mediafiles', keyArgs] as const
}

export function getApiV1FilesystemMediafilesQueryOptions(
  options?: Parameters<typeof client.api.v1.filesystem.mediafiles.get>[0],
) {
  return {
    queryKey: getApiV1FilesystemMediafilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.filesystem.mediafiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1FilesystemMediafiles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.filesystem.mediafiles.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FilesystemMediafilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.filesystem.mediafiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1FilesystemMediafilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.filesystem.mediafiles.get({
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

export function getApiV1HealthQueryKey() {
  return ['api', '/api/v1/health'] as const
}

export function getApiV1HealthQueryOptions(
  options?: Parameters<typeof client.api.v1.health.get>[0],
) {
  return {
    queryKey: getApiV1HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.health.get({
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

export function getApiV1HistoryQueryKey(options?: Parameters<typeof client.api.v1.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history', keyArgs] as const
}

export function getApiV1HistoryQueryOptions(
  options?: Parameters<typeof client.api.v1.history.get>[0],
) {
  return {
    queryKey: getApiV1HistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1HistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.history.get({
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

export function getApiV1HistorySinceQueryKey(
  options?: Parameters<typeof client.api.v1.history.since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/since', keyArgs] as const
}

export function getApiV1HistorySinceQueryOptions(
  options?: Parameters<typeof client.api.v1.history.since.get>[0],
) {
  return {
    queryKey: getApiV1HistorySinceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.history.since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HistorySince<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.history.since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.since.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.history.since.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.history.since.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HistorySinceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.since.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HistorySinceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.history.since.get({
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

export function getApiV1HistoryArtistQueryKey(
  options?: Parameters<typeof client.api.v1.history.artist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/artist', keyArgs] as const
}

export function getApiV1HistoryArtistQueryOptions(
  options?: Parameters<typeof client.api.v1.history.artist.get>[0],
) {
  return {
    queryKey: getApiV1HistoryArtistQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.history.artist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HistoryArtist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.history.artist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.artist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.history.artist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.history.artist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HistoryArtistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.artist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HistoryArtistQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.history.artist.get({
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

export function getPostApiV1HistoryFailedIdMutationKey() {
  return ['api', '/api/v1/history/failed/{id}', 'POST'] as const
}

export function getPostApiV1HistoryFailedIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history.failed>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1HistoryFailedIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.history
        .failed(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1HistoryFailedId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history.failed>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.history.failed>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.history.failed>['post']>[1]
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
  const mutationDefaults = getPostApiV1HistoryFailedIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ConfigHostIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.host>[0]>,
) {
  return ['api', '/api/v1/config/host/{id}', toValue(params)] as const
}

export function getApiV1ConfigHostIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.host>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.host>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigHostIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .host(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigHostId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.host>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigHostIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.host>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigHostIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .host(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigHostIdMutationKey() {
  return ['api', '/api/v1/config/host/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigHostIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.host>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigHostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.host(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigHostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.host>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.host>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.host>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigHostIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ConfigHostQueryKey() {
  return ['api', '/api/v1/config/host'] as const
}

export function getApiV1ConfigHostQueryOptions(
  options?: Parameters<typeof client.api.v1.config.host.get>[0],
) {
  return {
    queryKey: getApiV1ConfigHostQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.host.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigHost<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.host.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.host.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.host.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.host.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigHostQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.host.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigHostQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.host.get({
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

export function getApiV1ImportlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>,
) {
  return ['api', '/api/v1/importlist/{id}', toValue(params)] as const
}

export function getApiV1ImportlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.importlist>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ImportlistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .importlist(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ImportlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ImportlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.importlist>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ImportlistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .importlist(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ImportlistIdMutationKey() {
  return ['api', '/api/v1/importlist/{id}', 'PUT'] as const
}

export function getPutApiV1ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlist>['put']>[1]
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
  const mutationDefaults = getPutApiV1ImportlistIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ImportlistIdMutationKey() {
  return ['api', '/api/v1/importlist/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ImportlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ImportlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ImportlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlist>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ImportlistIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ImportlistQueryKey() {
  return ['api', '/api/v1/importlist'] as const
}

export function getApiV1ImportlistQueryOptions(
  options?: Parameters<typeof client.api.v1.importlist.get>[0],
) {
  return {
    queryKey: getApiV1ImportlistQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.importlist.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Importlist<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ImportlistQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.importlist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ImportlistQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.importlist.get({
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

export function getPostApiV1ImportlistMutationKey() {
  return ['api', '/api/v1/importlist', 'POST'] as const
}

export function getPostApiV1ImportlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.importlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.post>[0]
      options?: Parameters<typeof client.api.v1.importlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Importlist<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.post>[0]
            options?: Parameters<typeof client.api.v1.importlist.post>[1]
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
  const mutationDefaults = getPostApiV1ImportlistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1ImportlistBulkMutationKey() {
  return ['api', '/api/v1/importlist/bulk', 'PUT'] as const
}

export function getPutApiV1ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.importlist.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.importlist.bulk.put>[1]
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
  const mutationDefaults = getPutApiV1ImportlistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ImportlistBulkMutationKey() {
  return ['api', '/api/v1/importlist/bulk', 'DELETE'] as const
}

export function getDeleteApiV1ImportlistBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.importlist.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ImportlistBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ImportlistBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.importlist.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1ImportlistBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ImportlistSchemaQueryKey() {
  return ['api', '/api/v1/importlist/schema'] as const
}

export function getApiV1ImportlistSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.importlist.schema.get>[0],
) {
  return {
    queryKey: getApiV1ImportlistSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.importlist.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ImportlistSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ImportlistSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.importlist.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ImportlistSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.importlist.schema.get({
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

export function getPostApiV1ImportlistTestMutationKey() {
  return ['api', '/api/v1/importlist/test', 'POST'] as const
}

export function getPostApiV1ImportlistTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlist.test.post>[0]
      options?: Parameters<typeof client.api.v1.importlist.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportlistTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlist.test.post>[0]
            options?: Parameters<typeof client.api.v1.importlist.test.post>[1]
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
  const mutationDefaults = getPostApiV1ImportlistTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportlistTestallMutationKey() {
  return ['api', '/api/v1/importlist/testall', 'POST'] as const
}

export function getPostApiV1ImportlistTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.importlist.testall.post>[0]
      options?: Parameters<typeof client.api.v1.importlist.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportlistTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlist.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.importlist.testall.post>[0]
            options?: Parameters<typeof client.api.v1.importlist.testall.post>[1]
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
  const mutationDefaults = getPostApiV1ImportlistTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportlistActionNameMutationKey() {
  return ['api', '/api/v1/importlist/action/{name}', 'POST'] as const
}

export function getPostApiV1ImportlistActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlist
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportlistActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlist.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlist.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlist.action>['post']>[1]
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
  const mutationDefaults = getPostApiV1ImportlistActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ImportlistexclusionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>,
) {
  return ['api', '/api/v1/importlistexclusion/{id}', toValue(params)] as const
}

export function getApiV1ImportlistexclusionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ImportlistexclusionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .importlistexclusion(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ImportlistexclusionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ImportlistexclusionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ImportlistexclusionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .importlistexclusion(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ImportlistexclusionIdMutationKey() {
  return ['api', '/api/v1/importlistexclusion/{id}', 'PUT'] as const
}

export function getPutApiV1ImportlistexclusionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ImportlistexclusionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .importlistexclusion(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['put']>[1]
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
  const mutationDefaults = getPutApiV1ImportlistexclusionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1ImportlistexclusionIdMutationKey() {
  return ['api', '/api/v1/importlistexclusion/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ImportlistexclusionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ImportlistexclusionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .importlistexclusion(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ImportlistexclusionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.importlistexclusion>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.importlistexclusion>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ImportlistexclusionIdMutationOptions<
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

export function getApiV1ImportlistexclusionQueryKey() {
  return ['api', '/api/v1/importlistexclusion'] as const
}

export function getApiV1ImportlistexclusionQueryOptions(
  options?: Parameters<typeof client.api.v1.importlistexclusion.get>[0],
) {
  return {
    queryKey: getApiV1ImportlistexclusionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.importlistexclusion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Importlistexclusion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlistexclusion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ImportlistexclusionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.importlistexclusion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ImportlistexclusionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.importlistexclusion.get({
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

export function getPostApiV1ImportlistexclusionMutationKey() {
  return ['api', '/api/v1/importlistexclusion', 'POST'] as const
}

export function getPostApiV1ImportlistexclusionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.importlistexclusion.post>[0]
      options?: Parameters<typeof client.api.v1.importlistexclusion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportlistexclusionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.importlistexclusion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Importlistexclusion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.importlistexclusion.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.importlistexclusion.post>[0]
            options?: Parameters<typeof client.api.v1.importlistexclusion.post>[1]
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
  const mutationDefaults = getPostApiV1ImportlistexclusionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1IndexerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>,
) {
  return ['api', '/api/v1/indexer/{id}', toValue(params)] as const
}

export function getApiV1IndexerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.indexer>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1IndexerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .indexer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1IndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1IndexerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1IndexerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .indexer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1IndexerIdMutationKey() {
  return ['api', '/api/v1/indexer/{id}', 'PUT'] as const
}

export function getPutApiV1IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.indexer>['put']>[1]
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
  const mutationDefaults = getPutApiV1IndexerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1IndexerIdMutationKey() {
  return ['api', '/api/v1/indexer/{id}', 'DELETE'] as const
}

export function getDeleteApiV1IndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1IndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1IndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.indexer>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1IndexerIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1IndexerQueryKey() {
  return ['api', '/api/v1/indexer'] as const
}

export function getApiV1IndexerQueryOptions(
  options?: Parameters<typeof client.api.v1.indexer.get>[0],
) {
  return {
    queryKey: getApiV1IndexerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Indexer<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.indexer.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1IndexerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1IndexerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.indexer.get({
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

export function getPostApiV1IndexerMutationKey() {
  return ['api', '/api/v1/indexer', 'POST'] as const
}

export function getPostApiV1IndexerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.post>[0]
      options?: Parameters<typeof client.api.v1.indexer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Indexer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.indexer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.post>[0]
            options?: Parameters<typeof client.api.v1.indexer.post>[1]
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
  const mutationDefaults = getPostApiV1IndexerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1IndexerBulkMutationKey() {
  return ['api', '/api/v1/indexer/bulk', 'PUT'] as const
}

export function getPutApiV1IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.bulk.put>[0]
      options?: Parameters<typeof client.api.v1.indexer.bulk.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.bulk.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.bulk.put>[0]
            options?: Parameters<typeof client.api.v1.indexer.bulk.put>[1]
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
  const mutationDefaults = getPutApiV1IndexerBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1IndexerBulkMutationKey() {
  return ['api', '/api/v1/indexer/bulk', 'DELETE'] as const
}

export function getDeleteApiV1IndexerBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.indexer.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1IndexerBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1IndexerBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.indexer.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1IndexerBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1IndexerSchemaQueryKey() {
  return ['api', '/api/v1/indexer/schema'] as const
}

export function getApiV1IndexerSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.indexer.schema.get>[0],
) {
  return {
    queryKey: getApiV1IndexerSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.indexer.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1IndexerSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1IndexerSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.indexer.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1IndexerSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.indexer.schema.get({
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

export function getPostApiV1IndexerTestMutationKey() {
  return ['api', '/api/v1/indexer/test', 'POST'] as const
}

export function getPostApiV1IndexerTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.indexer.test.post>[0]
      options?: Parameters<typeof client.api.v1.indexer.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IndexerTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.indexer.test.post>[0]
            options?: Parameters<typeof client.api.v1.indexer.test.post>[1]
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
  const mutationDefaults = getPostApiV1IndexerTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1IndexerTestallMutationKey() {
  return ['api', '/api/v1/indexer/testall', 'POST'] as const
}

export function getPostApiV1IndexerTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.indexer.testall.post>[0]
      options?: Parameters<typeof client.api.v1.indexer.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IndexerTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexer.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.indexer.testall.post>[0]
            options?: Parameters<typeof client.api.v1.indexer.testall.post>[1]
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
  const mutationDefaults = getPostApiV1IndexerTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1IndexerActionNameMutationKey() {
  return ['api', '/api/v1/indexer/action/{name}', 'POST'] as const
}

export function getPostApiV1IndexerActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1IndexerActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.indexer
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1IndexerActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.indexer.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.indexer.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.indexer.action>['post']>[1]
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
  const mutationDefaults = getPostApiV1IndexerActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ConfigIndexerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.indexer>[0]>,
) {
  return ['api', '/api/v1/config/indexer/{id}', toValue(params)] as const
}

export function getApiV1ConfigIndexerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.indexer>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigIndexerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .indexer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigIndexerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.indexer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigIndexerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigIndexerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .indexer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigIndexerIdMutationKey() {
  return ['api', '/api/v1/config/indexer/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigIndexerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.indexer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigIndexerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.indexer(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigIndexerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.indexer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.indexer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.indexer>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigIndexerIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ConfigIndexerQueryKey() {
  return ['api', '/api/v1/config/indexer'] as const
}

export function getApiV1ConfigIndexerQueryOptions(
  options?: Parameters<typeof client.api.v1.config.indexer.get>[0],
) {
  return {
    queryKey: getApiV1ConfigIndexerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.indexer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigIndexer<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.indexer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigIndexerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.indexer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigIndexerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.indexer.get({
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

export function getApiV1IndexerflagQueryKey() {
  return ['api', '/api/v1/indexerflag'] as const
}

export function getApiV1IndexerflagQueryOptions(
  options?: Parameters<typeof client.api.v1.indexerflag.get>[0],
) {
  return {
    queryKey: getApiV1IndexerflagQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.indexerflag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Indexerflag<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.indexerflag.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1IndexerflagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.indexerflag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1IndexerflagQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.indexerflag.get({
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

export function getApiV1LanguageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.language>[0]>,
) {
  return ['api', '/api/v1/language/{id}', toValue(params)] as const
}

export function getApiV1LanguageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.language>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.language>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1LanguageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .language(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LanguageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.language>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.language>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LanguageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1LanguageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .language(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1LanguageQueryKey() {
  return ['api', '/api/v1/language'] as const
}

export function getApiV1LanguageQueryOptions(
  options?: Parameters<typeof client.api.v1.language.get>[0],
) {
  return {
    queryKey: getApiV1LanguageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Language<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.language.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LanguageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.language.get({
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

export function getApiV1LocalizationQueryKey() {
  return ['api', '/api/v1/localization'] as const
}

export function getApiV1LocalizationQueryOptions(
  options?: Parameters<typeof client.api.v1.localization.get>[0],
) {
  return {
    queryKey: getApiV1LocalizationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.localization.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Localization<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.localization.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.localization.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.localization.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.localization.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LocalizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.localization.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LocalizationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.localization.get({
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

export function getApiV1LogQueryKey(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log', keyArgs] as const
}

export function getApiV1LogQueryOptions(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  return {
    queryKey: getApiV1LogQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Log<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LogQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LogQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.log.get({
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

export function getApiV1LogFileQueryKey() {
  return ['api', '/api/v1/log/file'] as const
}

export function getApiV1LogFileQueryOptions(
  options?: Parameters<typeof client.api.v1.log.file.get>[0],
) {
  return {
    queryKey: getApiV1LogFileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.log.file.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LogFile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.file.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.log.file.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LogFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.file.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LogFileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.log.file.get({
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

export function getApiV1LogFileFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.log.file>[0]>,
) {
  return ['api', '/api/v1/log/file/{filename}', toValue(params)] as const
}

export function getApiV1LogFileFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.log.file>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.log.file>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1LogFileFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.log
        .file(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LogFileFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.log.file>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LogFileFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.log.file>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1LogFileFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.log
          .file(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ManualimportQueryKey(
  options?: Parameters<typeof client.api.v1.manualimport.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/manualimport', keyArgs] as const
}

export function getApiV1ManualimportQueryOptions(
  options?: Parameters<typeof client.api.v1.manualimport.get>[0],
) {
  return {
    queryKey: getApiV1ManualimportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.manualimport.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Manualimport<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.manualimport.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.manualimport.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.manualimport.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ManualimportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.manualimport.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ManualimportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.manualimport.get({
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

export function getPostApiV1ManualimportMutationKey() {
  return ['api', '/api/v1/manualimport', 'POST'] as const
}

export function getPostApiV1ManualimportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.manualimport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.manualimport.post>[0]
      options?: Parameters<typeof client.api.v1.manualimport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ManualimportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.manualimport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Manualimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.manualimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.manualimport.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.manualimport.post>[0]
            options?: Parameters<typeof client.api.v1.manualimport.post>[1]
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
  const mutationDefaults = getPostApiV1ManualimportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MediacoverArtistArtistIdFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.mediacover.artist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.mediacover.artist>>[0]>,
) {
  return [
    'api',
    '/api/v1/mediacover/artist/{artistId}/{filename}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1MediacoverArtistArtistIdFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.mediacover.artist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.mediacover.artist>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.artist>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MediacoverArtistArtistIdFilenameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.mediacover
        .artist(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MediacoverArtistArtistIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.artist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.artist>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.mediacover.artist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.mediacover.artist>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.artist>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.artist>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MediacoverArtistArtistIdFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.artist>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MediacoverArtistArtistIdFilenameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.mediacover
          .artist(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MediacoverAlbumAlbumIdFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.mediacover.album>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.mediacover.album>>[0]>,
) {
  return [
    'api',
    '/api/v1/mediacover/album/{albumId}/{filename}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1MediacoverAlbumAlbumIdFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.mediacover.album>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.mediacover.album>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.album>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MediacoverAlbumAlbumIdFilenameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.mediacover
        .album(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MediacoverAlbumAlbumIdFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.album>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.album>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.mediacover.album>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.mediacover.album>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.album>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.mediacover.album>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MediacoverAlbumAlbumIdFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.mediacover.album>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MediacoverAlbumAlbumIdFilenameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.mediacover
          .album(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ConfigMediamanagementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.mediamanagement>[0]>,
) {
  return ['api', '/api/v1/config/mediamanagement/{id}', toValue(params)] as const
}

export function getApiV1ConfigMediamanagementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.mediamanagement>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigMediamanagementIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .mediamanagement(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigMediamanagementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.mediamanagement>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigMediamanagementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigMediamanagementIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .mediamanagement(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigMediamanagementIdMutationKey() {
  return ['api', '/api/v1/config/mediamanagement/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigMediamanagementIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.mediamanagement>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigMediamanagementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config
        .mediamanagement(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigMediamanagementId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.mediamanagement>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.mediamanagement>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigMediamanagementIdMutationOptions<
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

export function getApiV1ConfigMediamanagementQueryKey() {
  return ['api', '/api/v1/config/mediamanagement'] as const
}

export function getApiV1ConfigMediamanagementQueryOptions(
  options?: Parameters<typeof client.api.v1.config.mediamanagement.get>[0],
) {
  return {
    queryKey: getApiV1ConfigMediamanagementQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.mediamanagement.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigMediamanagement<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.mediamanagement.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigMediamanagementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.mediamanagement.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigMediamanagementQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.mediamanagement.get({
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

export function getApiV1MetadataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>,
) {
  return ['api', '/api/v1/metadata/{id}', toValue(params)] as const
}

export function getApiV1MetadataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.metadata>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MetadataIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .metadata(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetadataId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetadataIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.metadata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MetadataIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .metadata(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1MetadataIdMutationKey() {
  return ['api', '/api/v1/metadata/{id}', 'PUT'] as const
}

export function getPutApiV1MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadata>['put']>[1]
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
  const mutationDefaults = getPutApiV1MetadataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1MetadataIdMutationKey() {
  return ['api', '/api/v1/metadata/{id}', 'DELETE'] as const
}

export function getDeleteApiV1MetadataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1MetadataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1MetadataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadata>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1MetadataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MetadataQueryKey() {
  return ['api', '/api/v1/metadata'] as const
}

export function getApiV1MetadataQueryOptions(
  options?: Parameters<typeof client.api.v1.metadata.get>[0],
) {
  return {
    queryKey: getApiV1MetadataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Metadata<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.metadata.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1MetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetadataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.metadata.get({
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

export function getPostApiV1MetadataMutationKey() {
  return ['api', '/api/v1/metadata', 'POST'] as const
}

export function getPostApiV1MetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadata.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metadata.post>[0]
      options?: Parameters<typeof client.api.v1.metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Metadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.metadata.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.metadata.post>[0]
            options?: Parameters<typeof client.api.v1.metadata.post>[1]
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
  const mutationDefaults = getPostApiV1MetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MetadataSchemaQueryKey() {
  return ['api', '/api/v1/metadata/schema'] as const
}

export function getApiV1MetadataSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.metadata.schema.get>[0],
) {
  return {
    queryKey: getApiV1MetadataSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.metadata.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetadataSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetadataSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadata.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetadataSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.metadata.schema.get({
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

export function getPostApiV1MetadataTestMutationKey() {
  return ['api', '/api/v1/metadata/test', 'POST'] as const
}

export function getPostApiV1MetadataTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metadata.test.post>[0]
      options?: Parameters<typeof client.api.v1.metadata.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MetadataTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.metadata.test.post>[0]
            options?: Parameters<typeof client.api.v1.metadata.test.post>[1]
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
  const mutationDefaults = getPostApiV1MetadataTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1MetadataTestallMutationKey() {
  return ['api', '/api/v1/metadata/testall', 'POST'] as const
}

export function getPostApiV1MetadataTestallMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.metadata.testall.post>[0]
      options?: Parameters<typeof client.api.v1.metadata.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MetadataTestall<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadata.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.metadata.testall.post>[0]
            options?: Parameters<typeof client.api.v1.metadata.testall.post>[1]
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
  const mutationDefaults = getPostApiV1MetadataTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1MetadataActionNameMutationKey() {
  return ['api', '/api/v1/metadata/action/{name}', 'POST'] as const
}

export function getPostApiV1MetadataActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadata
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MetadataActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadata.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadata.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadata.action>['post']>[1]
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
  const mutationDefaults = getPostApiV1MetadataActionNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1MetadataprofileQueryKey() {
  return ['api', '/api/v1/metadataprofile'] as const
}

export function getApiV1MetadataprofileQueryOptions(
  options?: Parameters<typeof client.api.v1.metadataprofile.get>[0],
) {
  return {
    queryKey: getApiV1MetadataprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.metadataprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Metadataprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetadataprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadataprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetadataprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.metadataprofile.get({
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

export function getPostApiV1MetadataprofileMutationKey() {
  return ['api', '/api/v1/metadataprofile', 'POST'] as const
}

export function getPostApiV1MetadataprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.metadataprofile.post>[0]
      options?: Parameters<typeof client.api.v1.metadataprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MetadataprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.metadataprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Metadataprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.metadataprofile.post>[0]
            options?: Parameters<typeof client.api.v1.metadataprofile.post>[1]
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
  const mutationDefaults = getPostApiV1MetadataprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MetadataprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>,
) {
  return ['api', '/api/v1/metadataprofile/{id}', toValue(params)] as const
}

export function getApiV1MetadataprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MetadataprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .metadataprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetadataprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetadataprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MetadataprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .metadataprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1MetadataprofileIdMutationKey() {
  return ['api', '/api/v1/metadataprofile/{id}', 'PUT'] as const
}

export function getPutApiV1MetadataprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MetadataprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .metadataprofile(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1MetadataprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['put']>[1]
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
  const mutationDefaults = getPutApiV1MetadataprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1MetadataprofileIdMutationKey() {
  return ['api', '/api/v1/metadataprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1MetadataprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1MetadataprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .metadataprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1MetadataprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.metadataprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.metadataprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.metadataprofile>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1MetadataprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1MetadataprofileSchemaQueryKey() {
  return ['api', '/api/v1/metadataprofile/schema'] as const
}

export function getApiV1MetadataprofileSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.metadataprofile.schema.get>[0],
) {
  return {
    queryKey: getApiV1MetadataprofileSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.metadataprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MetadataprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.metadataprofile.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MetadataprofileSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.metadataprofile.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MetadataprofileSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.metadataprofile.schema.get({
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

export function getApiV1ConfigMetadataproviderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.metadataprovider>[0]>,
) {
  return ['api', '/api/v1/config/metadataprovider/{id}', toValue(params)] as const
}

export function getApiV1ConfigMetadataproviderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.metadataprovider>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigMetadataproviderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .metadataprovider(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigMetadataproviderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.metadataprovider>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigMetadataproviderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigMetadataproviderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .metadataprovider(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigMetadataproviderIdMutationKey() {
  return ['api', '/api/v1/config/metadataprovider/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigMetadataproviderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.metadataprovider>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigMetadataproviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config
        .metadataprovider(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigMetadataproviderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.metadataprovider>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.metadataprovider>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigMetadataproviderIdMutationOptions<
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

export function getApiV1ConfigMetadataproviderQueryKey() {
  return ['api', '/api/v1/config/metadataprovider'] as const
}

export function getApiV1ConfigMetadataproviderQueryOptions(
  options?: Parameters<typeof client.api.v1.config.metadataprovider.get>[0],
) {
  return {
    queryKey: getApiV1ConfigMetadataproviderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.metadataprovider.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigMetadataprovider<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.metadataprovider.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigMetadataproviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.metadataprovider.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigMetadataproviderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.metadataprovider.get({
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

export function getApiV1WantedMissingQueryKey(
  options?: Parameters<typeof client.api.v1.wanted.missing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/wanted/missing', keyArgs] as const
}

export function getApiV1WantedMissingQueryOptions(
  options?: Parameters<typeof client.api.v1.wanted.missing.get>[0],
) {
  return {
    queryKey: getApiV1WantedMissingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.wanted.missing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WantedMissing<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.wanted.missing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WantedMissingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.wanted.missing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WantedMissingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.wanted.missing.get({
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

export function getApiV1WantedMissingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.wanted.missing>[0]>,
) {
  return ['api', '/api/v1/wanted/missing/{id}', toValue(params)] as const
}

export function getApiV1WantedMissingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.wanted.missing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.wanted.missing>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WantedMissingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.wanted
        .missing(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WantedMissingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.wanted.missing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.wanted.missing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WantedMissingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.wanted.missing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WantedMissingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.wanted
          .missing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ConfigNamingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.naming>[0]>,
) {
  return ['api', '/api/v1/config/naming/{id}', toValue(params)] as const
}

export function getApiV1ConfigNamingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.naming>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigNamingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .naming(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigNamingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.naming>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigNamingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigNamingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .naming(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigNamingIdMutationKey() {
  return ['api', '/api/v1/config/naming/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigNamingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.naming>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigNamingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.naming(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigNamingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.naming>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.naming>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.naming>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigNamingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ConfigNamingQueryKey() {
  return ['api', '/api/v1/config/naming'] as const
}

export function getApiV1ConfigNamingQueryOptions(
  options?: Parameters<typeof client.api.v1.config.naming.get>[0],
) {
  return {
    queryKey: getApiV1ConfigNamingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.naming.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigNaming<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.naming.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.naming.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.naming.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.naming.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigNamingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.naming.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigNamingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.naming.get({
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

export function getApiV1ConfigNamingExamplesQueryKey(
  options?: Parameters<typeof client.api.v1.config.naming.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/config/naming/examples', keyArgs] as const
}

export function getApiV1ConfigNamingExamplesQueryOptions(
  options?: Parameters<typeof client.api.v1.config.naming.examples.get>[0],
) {
  return {
    queryKey: getApiV1ConfigNamingExamplesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.naming.examples.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigNamingExamples<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.config.naming.examples.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigNamingExamplesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.naming.examples.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigNamingExamplesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.naming.examples.get({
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

export function getApiV1NotificationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>,
) {
  return ['api', '/api/v1/notification/{id}', toValue(params)] as const
}

export function getApiV1NotificationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.notification>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NotificationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .notification(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.notification>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1NotificationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .notification(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1NotificationIdMutationKey() {
  return ['api', '/api/v1/notification/{id}', 'PUT'] as const
}

export function getPutApiV1NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification>['put']>[1]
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
  const mutationDefaults = getPutApiV1NotificationIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1NotificationIdMutationKey() {
  return ['api', '/api/v1/notification/{id}', 'DELETE'] as const
}

export function getDeleteApiV1NotificationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1NotificationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .notification(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1NotificationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1NotificationIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1NotificationQueryKey() {
  return ['api', '/api/v1/notification'] as const
}

export function getApiV1NotificationQueryOptions(
  options?: Parameters<typeof client.api.v1.notification.get>[0],
) {
  return {
    queryKey: getApiV1NotificationQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Notification<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NotificationQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification.get({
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

export function getPostApiV1NotificationMutationKey() {
  return ['api', '/api/v1/notification', 'POST'] as const
}

export function getPostApiV1NotificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.notification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.notification.post>[0]
      options?: Parameters<typeof client.api.v1.notification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Notification<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.notification.post>[0]
            options?: Parameters<typeof client.api.v1.notification.post>[1]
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
  const mutationDefaults = getPostApiV1NotificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1NotificationSchemaQueryKey() {
  return ['api', '/api/v1/notification/schema'] as const
}

export function getApiV1NotificationSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.notification.schema.get>[0],
) {
  return {
    queryKey: getApiV1NotificationSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.notification.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1NotificationSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NotificationSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.notification.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1NotificationSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.notification.schema.get({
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

export function getPostApiV1NotificationTestMutationKey() {
  return ['api', '/api/v1/notification/test', 'POST'] as const
}

export function getPostApiV1NotificationTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.notification.test.post>[0]
      options?: Parameters<typeof client.api.v1.notification.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.notification.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.test.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.notification.test.post>[0]
            options?: Parameters<typeof client.api.v1.notification.test.post>[1]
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
  const mutationDefaults = getPostApiV1NotificationTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NotificationTestallMutationKey() {
  return ['api', '/api/v1/notification/testall', 'POST'] as const
}

export function getPostApiV1NotificationTestallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.notification.testall.post>[0]
      options?: Parameters<typeof client.api.v1.notification.testall.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationTestallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification.testall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationTestall<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.notification.testall.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.notification.testall.post>[0]
            options?: Parameters<typeof client.api.v1.notification.testall.post>[1]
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
  const mutationDefaults = getPostApiV1NotificationTestallMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1NotificationActionNameMutationKey() {
  return ['api', '/api/v1/notification/action/{name}', 'POST'] as const
}

export function getPostApiV1NotificationActionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.action>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1NotificationActionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.notification
        .action(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1NotificationActionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.notification.action>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.notification.action>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.notification.action>['post']>[1]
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
  const mutationDefaults = getPostApiV1NotificationActionNameMutationOptions<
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

export function getApiV1ParseQueryKey(options?: Parameters<typeof client.api.v1.parse.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/parse', keyArgs] as const
}

export function getApiV1ParseQueryOptions(options?: Parameters<typeof client.api.v1.parse.get>[0]) {
  return {
    queryKey: getApiV1ParseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.parse.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Parse<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.parse.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.parse.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ParseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.parse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ParseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.parse.get({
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

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions(options?: Parameters<typeof client.ping.get>[0]) {
  return {
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ping.get({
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

export function getHeadPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getHeadPingQueryOptions(options?: Parameters<typeof client.ping.head>[0]) {
  return {
    queryKey: getHeadPingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ping.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
          ReturnType<typeof getHeadPingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeadPingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ping.head({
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

export function getApiV1QualitydefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualitydefinition>[0]>,
) {
  return ['api', '/api/v1/qualitydefinition/{id}', toValue(params)] as const
}

export function getApiV1QualitydefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualitydefinition>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1QualitydefinitionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .qualitydefinition(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QualitydefinitionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualitydefinition>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QualitydefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1QualitydefinitionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .qualitydefinition(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1QualitydefinitionIdMutationKey() {
  return ['api', '/api/v1/qualitydefinition/{id}', 'PUT'] as const
}

export function getPutApiV1QualitydefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualitydefinition>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QualitydefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .qualitydefinition(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1QualitydefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualitydefinition>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualitydefinition>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.qualitydefinition>['put']>[1]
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
  const mutationDefaults = getPutApiV1QualitydefinitionIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1QualitydefinitionQueryKey() {
  return ['api', '/api/v1/qualitydefinition'] as const
}

export function getApiV1QualitydefinitionQueryOptions(
  options?: Parameters<typeof client.api.v1.qualitydefinition.get>[0],
) {
  return {
    queryKey: getApiV1QualitydefinitionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.qualitydefinition.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Qualitydefinition<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualitydefinition.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QualitydefinitionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.qualitydefinition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QualitydefinitionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.qualitydefinition.get({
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

export function getPutApiV1QualitydefinitionUpdateMutationKey() {
  return ['api', '/api/v1/qualitydefinition/update', 'PUT'] as const
}

export function getPutApiV1QualitydefinitionUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.qualitydefinition.update.put>[0]
      options?: Parameters<typeof client.api.v1.qualitydefinition.update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QualitydefinitionUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualitydefinition.update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1QualitydefinitionUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualitydefinition.update.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.qualitydefinition.update.put>[0]
            options?: Parameters<typeof client.api.v1.qualitydefinition.update.put>[1]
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
  const mutationDefaults = getPutApiV1QualitydefinitionUpdateMutationOptions<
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

export function getApiV1QualityprofileQueryKey() {
  return ['api', '/api/v1/qualityprofile'] as const
}

export function getApiV1QualityprofileQueryOptions(
  options?: Parameters<typeof client.api.v1.qualityprofile.get>[0],
) {
  return {
    queryKey: getApiV1QualityprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.qualityprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Qualityprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QualityprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.qualityprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QualityprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.qualityprofile.get({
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

export function getPostApiV1QualityprofileMutationKey() {
  return ['api', '/api/v1/qualityprofile', 'POST'] as const
}

export function getPostApiV1QualityprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.qualityprofile.post>[0]
      options?: Parameters<typeof client.api.v1.qualityprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QualityprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualityprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Qualityprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.qualityprofile.post>[0]
            options?: Parameters<typeof client.api.v1.qualityprofile.post>[1]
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
  const mutationDefaults = getPostApiV1QualityprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QualityprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>,
) {
  return ['api', '/api/v1/qualityprofile/{id}', toValue(params)] as const
}

export function getApiV1QualityprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1QualityprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .qualityprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QualityprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QualityprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1QualityprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .qualityprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1QualityprofileIdMutationKey() {
  return ['api', '/api/v1/qualityprofile/{id}', 'PUT'] as const
}

export function getPutApiV1QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.qualityprofile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['put']>[1]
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
  const mutationDefaults = getPutApiV1QualityprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1QualityprofileIdMutationKey() {
  return ['api', '/api/v1/qualityprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1QualityprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QualityprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .qualityprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1QualityprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.qualityprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.qualityprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.qualityprofile>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1QualityprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1QualityprofileSchemaQueryKey() {
  return ['api', '/api/v1/qualityprofile/schema'] as const
}

export function getApiV1QualityprofileSchemaQueryOptions(
  options?: Parameters<typeof client.api.v1.qualityprofile.schema.get>[0],
) {
  return {
    queryKey: getApiV1QualityprofileSchemaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.qualityprofile.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QualityprofileSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.qualityprofile.schema.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QualityprofileSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.qualityprofile.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QualityprofileSchemaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.qualityprofile.schema.get({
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

export function getDeleteApiV1QueueIdMutationKey() {
  return ['api', '/api/v1/queue/{id}', 'DELETE'] as const
}

export function getDeleteApiV1QueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.queue>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1QueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.queue>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.queue>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.queue>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1QueueIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1QueueBulkMutationKey() {
  return ['api', '/api/v1/queue/bulk', 'DELETE'] as const
}

export function getDeleteApiV1QueueBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.queue.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.queue.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QueueBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1QueueBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.queue.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.queue.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1QueueBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QueueQueryKey(options?: Parameters<typeof client.api.v1.queue.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/queue', keyArgs] as const
}

export function getApiV1QueueQueryOptions(options?: Parameters<typeof client.api.v1.queue.get>[0]) {
  return {
    queryKey: getApiV1QueueQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Queue<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.queue.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1QueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QueueQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.queue.get({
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

export function getPostApiV1QueueGrabIdMutationKey() {
  return ['api', '/api/v1/queue/grab/{id}', 'POST'] as const
}

export function getPostApiV1QueueGrabIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.queue.grab>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QueueGrabIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue.grab(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1QueueGrabId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.queue.grab>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.queue.grab>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.queue.grab>['post']>[1]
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
  const mutationDefaults = getPostApiV1QueueGrabIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1QueueGrabBulkMutationKey() {
  return ['api', '/api/v1/queue/grab/bulk', 'POST'] as const
}

export function getPostApiV1QueueGrabBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.queue.grab.bulk.post>[0]
      options?: Parameters<typeof client.api.v1.queue.grab.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QueueGrabBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.queue.grab.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1QueueGrabBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.grab.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.queue.grab.bulk.post>[0]
            options?: Parameters<typeof client.api.v1.queue.grab.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1QueueGrabBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QueueDetailsQueryKey(
  options?: Parameters<typeof client.api.v1.queue.details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/queue/details', keyArgs] as const
}

export function getApiV1QueueDetailsQueryOptions(
  options?: Parameters<typeof client.api.v1.queue.details.get>[0],
) {
  return {
    queryKey: getApiV1QueueDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.queue.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QueueDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.queue.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QueueDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.queue.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QueueDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.queue.details.get({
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

export function getApiV1QueueStatusQueryKey() {
  return ['api', '/api/v1/queue/status'] as const
}

export function getApiV1QueueStatusQueryOptions(
  options?: Parameters<typeof client.api.v1.queue.status.get>[0],
) {
  return {
    queryKey: getApiV1QueueStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.queue.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QueueStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.queue.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.queue.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.queue.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QueueStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.queue.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QueueStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.queue.status.get({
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

export function getApiV1ReleaseQueryKey(options?: Parameters<typeof client.api.v1.release.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/release', keyArgs] as const
}

export function getApiV1ReleaseQueryOptions(
  options?: Parameters<typeof client.api.v1.release.get>[0],
) {
  return {
    queryKey: getApiV1ReleaseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.release.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Release<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.release.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ReleaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.release.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ReleaseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.release.get({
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

export function getPostApiV1ReleaseMutationKey() {
  return ['api', '/api/v1/release', 'POST'] as const
}

export function getPostApiV1ReleaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.release.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.release.post>[0]
      options?: Parameters<typeof client.api.v1.release.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.release.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Release<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.release.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.release.post>[0]
            options?: Parameters<typeof client.api.v1.release.post>[1]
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
  const mutationDefaults = getPostApiV1ReleaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ReleaseprofileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>,
) {
  return ['api', '/api/v1/releaseprofile/{id}', toValue(params)] as const
}

export function getApiV1ReleaseprofileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ReleaseprofileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .releaseprofile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ReleaseprofileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ReleaseprofileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ReleaseprofileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .releaseprofile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ReleaseprofileIdMutationKey() {
  return ['api', '/api/v1/releaseprofile/{id}', 'PUT'] as const
}

export function getPutApiV1ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.releaseprofile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['put']>[1]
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
  const mutationDefaults = getPutApiV1ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1ReleaseprofileIdMutationKey() {
  return ['api', '/api/v1/releaseprofile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ReleaseprofileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ReleaseprofileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .releaseprofile(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ReleaseprofileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.releaseprofile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.releaseprofile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.releaseprofile>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ReleaseprofileIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ReleaseprofileQueryKey() {
  return ['api', '/api/v1/releaseprofile'] as const
}

export function getApiV1ReleaseprofileQueryOptions(
  options?: Parameters<typeof client.api.v1.releaseprofile.get>[0],
) {
  return {
    queryKey: getApiV1ReleaseprofileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.releaseprofile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Releaseprofile<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.releaseprofile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ReleaseprofileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.releaseprofile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ReleaseprofileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.releaseprofile.get({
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

export function getPostApiV1ReleaseprofileMutationKey() {
  return ['api', '/api/v1/releaseprofile', 'POST'] as const
}

export function getPostApiV1ReleaseprofileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.releaseprofile.post>[0]
      options?: Parameters<typeof client.api.v1.releaseprofile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReleaseprofileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.releaseprofile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Releaseprofile<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.releaseprofile.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.releaseprofile.post>[0]
            options?: Parameters<typeof client.api.v1.releaseprofile.post>[1]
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
  const mutationDefaults = getPostApiV1ReleaseprofileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReleasePushMutationKey() {
  return ['api', '/api/v1/release/push', 'POST'] as const
}

export function getPostApiV1ReleasePushMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.release.push.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.release.push.post>[0]
      options?: Parameters<typeof client.api.v1.release.push.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReleasePushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.release.push.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReleasePush<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.release.push.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.release.push.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.release.push.post>[0]
            options?: Parameters<typeof client.api.v1.release.push.post>[1]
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
  const mutationDefaults = getPostApiV1ReleasePushMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RemotepathmappingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>,
) {
  return ['api', '/api/v1/remotepathmapping/{id}', toValue(params)] as const
}

export function getApiV1RemotepathmappingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RemotepathmappingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .remotepathmapping(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RemotepathmappingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RemotepathmappingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RemotepathmappingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .remotepathmapping(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1RemotepathmappingIdMutationKey() {
  return ['api', '/api/v1/remotepathmapping/{id}', 'PUT'] as const
}

export function getPutApiV1RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .remotepathmapping(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['put']>[1]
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
  const mutationDefaults = getPutApiV1RemotepathmappingIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1RemotepathmappingIdMutationKey() {
  return ['api', '/api/v1/remotepathmapping/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RemotepathmappingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RemotepathmappingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .remotepathmapping(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RemotepathmappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.remotepathmapping>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.remotepathmapping>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1RemotepathmappingIdMutationOptions<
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

export function getApiV1RemotepathmappingQueryKey() {
  return ['api', '/api/v1/remotepathmapping'] as const
}

export function getApiV1RemotepathmappingQueryOptions(
  options?: Parameters<typeof client.api.v1.remotepathmapping.get>[0],
) {
  return {
    queryKey: getApiV1RemotepathmappingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.remotepathmapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Remotepathmapping<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.remotepathmapping.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RemotepathmappingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.remotepathmapping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RemotepathmappingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.remotepathmapping.get({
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

export function getPostApiV1RemotepathmappingMutationKey() {
  return ['api', '/api/v1/remotepathmapping', 'POST'] as const
}

export function getPostApiV1RemotepathmappingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.remotepathmapping.post>[0]
      options?: Parameters<typeof client.api.v1.remotepathmapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RemotepathmappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.remotepathmapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Remotepathmapping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.remotepathmapping.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.remotepathmapping.post>[0]
            options?: Parameters<typeof client.api.v1.remotepathmapping.post>[1]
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
  const mutationDefaults = getPostApiV1RemotepathmappingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RenameQueryKey(options?: Parameters<typeof client.api.v1.rename.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rename', keyArgs] as const
}

export function getApiV1RenameQueryOptions(
  options?: Parameters<typeof client.api.v1.rename.get>[0],
) {
  return {
    queryKey: getApiV1RenameQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.rename.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Rename<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rename.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.rename.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1RenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.rename.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RenameQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.rename.get({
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

export function getApiV1RetagQueryKey(options?: Parameters<typeof client.api.v1.retag.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/retag', keyArgs] as const
}

export function getApiV1RetagQueryOptions(options?: Parameters<typeof client.api.v1.retag.get>[0]) {
  return {
    queryKey: getApiV1RetagQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.retag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Retag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.retag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.retag.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1RetagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.retag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RetagQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.retag.get({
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

export function getApiV1RootfolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>,
) {
  return ['api', '/api/v1/rootfolder/{id}', toValue(params)] as const
}

export function getApiV1RootfolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RootfolderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .rootfolder(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RootfolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RootfolderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RootfolderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .rootfolder(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1RootfolderIdMutationKey() {
  return ['api', '/api/v1/rootfolder/{id}', 'PUT'] as const
}

export function getPutApiV1RootfolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RootfolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rootfolder(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['put']>[1]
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
  const mutationDefaults = getPutApiV1RootfolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1RootfolderIdMutationKey() {
  return ['api', '/api/v1/rootfolder/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RootfolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RootfolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rootfolder(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RootfolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.rootfolder>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rootfolder>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rootfolder>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1RootfolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1RootfolderQueryKey() {
  return ['api', '/api/v1/rootfolder'] as const
}

export function getApiV1RootfolderQueryOptions(
  options?: Parameters<typeof client.api.v1.rootfolder.get>[0],
) {
  return {
    queryKey: getApiV1RootfolderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.rootfolder.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Rootfolder<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rootfolder.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RootfolderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.rootfolder.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RootfolderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.rootfolder.get({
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

export function getPostApiV1RootfolderMutationKey() {
  return ['api', '/api/v1/rootfolder', 'POST'] as const
}

export function getPostApiV1RootfolderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.rootfolder.post>[0]
      options?: Parameters<typeof client.api.v1.rootfolder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RootfolderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rootfolder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Rootfolder<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rootfolder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.rootfolder.post>[0]
            options?: Parameters<typeof client.api.v1.rootfolder.post>[1]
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
  const mutationDefaults = getPostApiV1RootfolderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SearchQueryKey(options?: Parameters<typeof client.api.v1.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search', keyArgs] as const
}

export function getApiV1SearchQueryOptions(
  options?: Parameters<typeof client.api.v1.search.get>[0],
) {
  return {
    queryKey: getApiV1SearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Search<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.search.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.search.get({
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

export function getContentPathQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
) {
  return ['content', '/content/{path}', toValue(params)] as const
}

export function getContentPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  options?: Parameters<ReturnType<typeof client.content>['get']>[0],
) {
  return {
    queryKey: computed(() => getContentPathQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .content(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContentPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.content>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContentPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContentPathQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .content(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getPathQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{path}', '/{path}', toValue(params)] as const
}

export function getPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getPathQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPathQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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

export function getApiV1SystemStatusQueryKey() {
  return ['api', '/api/v1/system/status'] as const
}

export function getApiV1SystemStatusQueryOptions(
  options?: Parameters<typeof client.api.v1.system.status.get>[0],
) {
  return {
    queryKey: getApiV1SystemStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.status.get({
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

export function getApiV1SystemRoutesQueryKey() {
  return ['api', '/api/v1/system/routes'] as const
}

export function getApiV1SystemRoutesQueryOptions(
  options?: Parameters<typeof client.api.v1.system.routes.get>[0],
) {
  return {
    queryKey: getApiV1SystemRoutesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.routes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.routes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemRoutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemRoutesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.routes.get({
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

export function getApiV1SystemRoutesDuplicateQueryKey() {
  return ['api', '/api/v1/system/routes/duplicate'] as const
}

export function getApiV1SystemRoutesDuplicateQueryOptions(
  options?: Parameters<typeof client.api.v1.system.routes.duplicate.get>[0],
) {
  return {
    queryKey: getApiV1SystemRoutesDuplicateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.routes.duplicate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemRoutesDuplicate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.routes.duplicate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemRoutesDuplicateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.routes.duplicate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemRoutesDuplicateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.routes.duplicate.get({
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

export function getPostApiV1SystemShutdownMutationKey() {
  return ['api', '/api/v1/system/shutdown', 'POST'] as const
}

export function getPostApiV1SystemShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.system.shutdown.post>[0]
      options?: Parameters<typeof client.api.v1.system.shutdown.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.shutdown.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SystemShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.shutdown.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.system.shutdown.post>[0]
            options?: Parameters<typeof client.api.v1.system.shutdown.post>[1]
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
  const mutationDefaults = getPostApiV1SystemShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SystemRestartMutationKey() {
  return ['api', '/api/v1/system/restart', 'POST'] as const
}

export function getPostApiV1SystemRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.system.restart.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.system.restart.post>[0]
      options?: Parameters<typeof client.api.v1.system.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SystemRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.system.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SystemRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.restart.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.system.restart.post>[0]
            options?: Parameters<typeof client.api.v1.system.restart.post>[1]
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
  const mutationDefaults = getPostApiV1SystemRestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>,
) {
  return ['api', '/api/v1/tag/{id}', toValue(params)] as const
}

export function getApiV1TagIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TagIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tag(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TagIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TagIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tag(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TagIdMutationKey() {
  return ['api', '/api/v1/tag/{id}', 'PUT'] as const
}

export function getPutApiV1TagIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TagId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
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
  const mutationDefaults = getPutApiV1TagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TagIdMutationKey() {
  return ['api', '/api/v1/tag/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TagIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagQueryKey() {
  return ['api', '/api/v1/tag'] as const
}

export function getApiV1TagQueryOptions(options?: Parameters<typeof client.api.v1.tag.get>[0]) {
  return {
    queryKey: getApiV1TagQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Tag<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TagQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TagQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tag.get({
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

export function getPostApiV1TagMutationKey() {
  return ['api', '/api/v1/tag', 'POST'] as const
}

export function getPostApiV1TagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tag.post>[0]
      options?: Parameters<typeof client.api.v1.tag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Tag<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tag.post>[0]
            options?: Parameters<typeof client.api.v1.tag.post>[1]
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
  const mutationDefaults = getPostApiV1TagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagDetailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag.detail>[0]>,
) {
  return ['api', '/api/v1/tag/detail/{id}', toValue(params)] as const
}

export function getApiV1TagDetailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag.detail>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.tag.detail>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TagDetailIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tag
        .detail(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TagDetailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tag.detail>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.detail>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TagDetailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tag.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TagDetailIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tag
          .detail(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TagDetailQueryKey() {
  return ['api', '/api/v1/tag/detail'] as const
}

export function getApiV1TagDetailQueryOptions(
  options?: Parameters<typeof client.api.v1.tag.detail.get>[0],
) {
  return {
    queryKey: getApiV1TagDetailQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tag.detail.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TagDetail<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tag.detail.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TagDetailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.detail.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TagDetailQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tag.detail.get({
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

export function getApiV1SystemTaskQueryKey() {
  return ['api', '/api/v1/system/task'] as const
}

export function getApiV1SystemTaskQueryOptions(
  options?: Parameters<typeof client.api.v1.system.task.get>[0],
) {
  return {
    queryKey: getApiV1SystemTaskQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system.task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.task.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system.task.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.system.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemTaskQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system.task.get({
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

export function getApiV1SystemTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.task>[0]>,
) {
  return ['api', '/api/v1/system/task/{id}', toValue(params)] as const
}

export function getApiV1SystemTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.task>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.system.task>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SystemTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system
        .task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system.task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system.task>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.system.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SystemTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TrackQueryKey(options?: Parameters<typeof client.api.v1.track.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/track', keyArgs] as const
}

export function getApiV1TrackQueryOptions(options?: Parameters<typeof client.api.v1.track.get>[0]) {
  return {
    queryKey: getApiV1TrackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.track.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Track<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.track.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.track.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.track.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.track.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TrackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.track.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TrackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.track.get({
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

export function getApiV1TrackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.track>[0]>,
) {
  return ['api', '/api/v1/track/{id}', toValue(params)] as const
}

export function getApiV1TrackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.track>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.track>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TrackIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .track(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TrackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.track>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.track>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.track>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.track>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.track>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TrackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.track>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TrackIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .track(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TrackfileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>,
) {
  return ['api', '/api/v1/trackfile/{id}', toValue(params)] as const
}

export function getApiV1TrackfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.trackfile>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TrackfileIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .trackfile(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TrackfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TrackfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.trackfile>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TrackfileIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .trackfile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TrackfileIdMutationKey() {
  return ['api', '/api/v1/trackfile/{id}', 'PUT'] as const
}

export function getPutApiV1TrackfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.trackfile>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.trackfile>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TrackfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.trackfile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TrackfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.trackfile>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.trackfile>['put']>[1]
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
  const mutationDefaults = getPutApiV1TrackfileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TrackfileIdMutationKey() {
  return ['api', '/api/v1/trackfile/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TrackfileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.trackfile>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.trackfile>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TrackfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.trackfile(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TrackfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.trackfile>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.trackfile>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.trackfile>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.trackfile>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TrackfileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TrackfileQueryKey(
  options?: Parameters<typeof client.api.v1.trackfile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/trackfile', keyArgs] as const
}

export function getApiV1TrackfileQueryOptions(
  options?: Parameters<typeof client.api.v1.trackfile.get>[0],
) {
  return {
    queryKey: getApiV1TrackfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.trackfile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Trackfile<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.trackfile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trackfile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.trackfile.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.trackfile.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TrackfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.trackfile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TrackfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.trackfile.get({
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

export function getPutApiV1TrackfileEditorMutationKey() {
  return ['api', '/api/v1/trackfile/editor', 'PUT'] as const
}

export function getPutApiV1TrackfileEditorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trackfile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.trackfile.editor.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.trackfile.editor.put>[0]
      options?: Parameters<typeof client.api.v1.trackfile.editor.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TrackfileEditorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.trackfile.editor.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TrackfileEditor<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trackfile.editor.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.trackfile.editor.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.trackfile.editor.put>[0]
            options?: Parameters<typeof client.api.v1.trackfile.editor.put>[1]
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
  const mutationDefaults = getPutApiV1TrackfileEditorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TrackfileBulkMutationKey() {
  return ['api', '/api/v1/trackfile/bulk', 'DELETE'] as const
}

export function getDeleteApiV1TrackfileBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trackfile.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.trackfile.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.trackfile.bulk.delete>[0]
      options?: Parameters<typeof client.api.v1.trackfile.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TrackfileBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.trackfile.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TrackfileBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.trackfile.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.trackfile.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.trackfile.bulk.delete>[0]
            options?: Parameters<typeof client.api.v1.trackfile.bulk.delete>[1]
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
  const mutationDefaults = getDeleteApiV1TrackfileBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ConfigUiIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.ui>[0]>,
) {
  return ['api', '/api/v1/config/ui/{id}', toValue(params)] as const
}

export function getApiV1ConfigUiIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.ui>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ConfigUiIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config
        .ui(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigUiId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.ui>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ConfigUiIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ConfigUiIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config
          .ui(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ConfigUiIdMutationKey() {
  return ['api', '/api/v1/config/ui/{id}', 'PUT'] as const
}

export function getPutApiV1ConfigUiIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.ui>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ConfigUiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.config.ui(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ConfigUiId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.config.ui>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.config.ui>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.config.ui>['put']>[1]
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
  const mutationDefaults = getPutApiV1ConfigUiIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ConfigUiQueryKey() {
  return ['api', '/api/v1/config/ui'] as const
}

export function getApiV1ConfigUiQueryOptions(
  options?: Parameters<typeof client.api.v1.config.ui.get>[0],
) {
  return {
    queryKey: getApiV1ConfigUiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.config.ui.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ConfigUi<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.config.ui.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ConfigUiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.config.ui.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ConfigUiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.config.ui.get({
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

export function getApiV1UpdateQueryKey() {
  return ['api', '/api/v1/update'] as const
}

export function getApiV1UpdateQueryOptions(
  options?: Parameters<typeof client.api.v1.update.get>[0],
) {
  return {
    queryKey: getApiV1UpdateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Update<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.update.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1UpdateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UpdateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.update.get({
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

export function getApiV1LogFileUpdateQueryKey() {
  return ['api', '/api/v1/log/file/update'] as const
}

export function getApiV1LogFileUpdateQueryOptions(
  options?: Parameters<typeof client.api.v1.log.file.update.get>[0],
) {
  return {
    queryKey: getApiV1LogFileUpdateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.log.file.update.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LogFileUpdate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.log.file.update.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LogFileUpdateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.file.update.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LogFileUpdateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.log.file.update.get({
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

export function getApiV1LogFileUpdateFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.log.file.update>[0]>,
) {
  return ['api', '/api/v1/log/file/update/{filename}', toValue(params)] as const
}

export function getApiV1LogFileUpdateFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.log.file.update>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.log.file.update>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1LogFileUpdateFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.log.file
        .update(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LogFileUpdateFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.log.file.update>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log.file.update>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LogFileUpdateFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.log.file.update>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1LogFileUpdateFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.log.file
          .update(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
