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

export function getChannelKey() {
  return ['channel'] as const
}

export function getConnKey() {
  return ['conn'] as const
}

export function getConnzKey() {
  return ['connz'] as const
}

export function getConversationKey() {
  return ['conversation'] as const
}

export function getConversationsKey() {
  return ['conversations'] as const
}

export function getDocsKey() {
  return ['docs'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getManagerKey() {
  return ['manager'] as const
}

export function getMessageKey() {
  return ['message'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMigrateKey() {
  return ['migrate'] as const
}

export function getRouteKey() {
  return ['route'] as const
}

export function getTagKey() {
  return ['tag'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTmpchannelKey() {
  return ['tmpchannel'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getVarzKey() {
  return ['varz'] as const
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMigrateResultQueryKey() {
  return ['migrate', '/migrate/result'] as const
}

export function getMigrateResultQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrate.result.get>>['error'], null>,
>(options?: Parameters<typeof client.migrate.result.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMigrateResultQueryKey>
  >({
    queryKey: getMigrateResultQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.migrate.result.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMigrateResult<
  TData = Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrate.result.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMigrateResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.migrate.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMigrateResultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMigrateResult<
  TData = Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.migrate.result.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.migrate.result.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMigrateResultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.migrate.result.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMigrateResultQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocsQueryKey() {
  return ['docs', '/docs'] as const
}

export function getDocsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(options?: Parameters<typeof client.docs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocsQueryKey>
  >({
    queryKey: getDocsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocs<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocs<
  TData = Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocsOpenapiJsonQueryKey() {
  return ['docs', '/docs/openapi.json'] as const
}

export function getDocsOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.docs)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocsOpenapiJsonQueryKey>
  >({
    queryKey: getDocsOpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docs['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocsOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocsOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.docs)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocsOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.docs)['openapi.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocsOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.docs)['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsOpenapiJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocsHealthQueryKey() {
  return ['docs', '/docs/health'] as const
}

export function getDocsHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.health.get>>['error'], null>,
>(options?: Parameters<typeof client.docs.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocsHealthQueryKey>
  >({
    queryKey: getDocsHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.docs.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocsHealth<
  TData = Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocsHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocsHealth<
  TData = Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.docs.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.docs.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocsHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.docs.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocsHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRouteQueryKey(options?: Parameters<typeof client.route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['route', '/route', keyArgs] as const
}

export function getRouteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(options?: Parameters<typeof client.route.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRouteQueryKey>
  >({
    queryKey: getRouteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoute<
  TData = Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.route.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.route.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRouteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRouteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRouteBatchMutationKey() {
  return ['route', '/route/batch', 'POST'] as const
}

export function getPostRouteBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.route.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.route.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.route.batch.post>[0]
      options?: Parameters<typeof client.route.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRouteBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.route.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRouteBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.route.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.route.batch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.route.batch.post>[0]
          options?: Parameters<typeof client.route.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRouteBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserTokenMutationKey() {
  return ['user', '/user/token', 'POST'] as const
}

export function getPostUserTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.token.post>[0]
      options?: Parameters<typeof client.user.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserToken<
  TError = Exclude<Awaited<ReturnType<typeof client.user.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.token.post>[0]
          options?: Parameters<typeof client.user.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserDeviceQuitMutationKey() {
  return ['user', '/user/device_quit', 'POST'] as const
}

export function getPostUserDeviceQuitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.device_quit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.device_quit.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.device_quit.post>[0]
      options?: Parameters<typeof client.user.device_quit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserDeviceQuitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.device_quit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserDeviceQuit<
  TError = Exclude<Awaited<ReturnType<typeof client.user.device_quit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.device_quit.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.device_quit.post>[0]
          options?: Parameters<typeof client.user.device_quit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserDeviceQuitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserOnlinestatusMutationKey() {
  return ['user', '/user/onlinestatus', 'POST'] as const
}

export function getPostUserOnlinestatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.onlinestatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.onlinestatus.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.onlinestatus.post>[0]
      options?: Parameters<typeof client.user.onlinestatus.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserOnlinestatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.onlinestatus.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserOnlinestatus<
  TError = Exclude<Awaited<ReturnType<typeof client.user.onlinestatus.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.onlinestatus.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.onlinestatus.post>[0]
          options?: Parameters<typeof client.user.onlinestatus.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserOnlinestatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserSystemuidsQueryKey() {
  return ['user', '/user/systemuids'] as const
}

export function getUserSystemuidsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids.get>>['error'], null>,
>(options?: Parameters<typeof client.user.systemuids.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserSystemuidsQueryKey>
  >({
    queryKey: getUserSystemuidsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.systemuids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserSystemuids<
  TData = Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserSystemuidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.systemuids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserSystemuidsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserSystemuids<
  TData = Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.systemuids.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserSystemuidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.systemuids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserSystemuidsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserSystemuidsAddMutationKey() {
  return ['user', '/user/systemuids_add', 'POST'] as const
}

export function getPostUserSystemuidsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.systemuids_add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.systemuids_add.post>[0]
      options?: Parameters<typeof client.user.systemuids_add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSystemuidsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.systemuids_add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSystemuidsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.systemuids_add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.systemuids_add.post>[0]
          options?: Parameters<typeof client.user.systemuids_add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSystemuidsAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserSystemuidsRemoveMutationKey() {
  return ['user', '/user/systemuids_remove', 'POST'] as const
}

export function getPostUserSystemuidsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids_remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.systemuids_remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.systemuids_remove.post>[0]
      options?: Parameters<typeof client.user.systemuids_remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSystemuidsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.systemuids_remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSystemuidsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.user.systemuids_remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.systemuids_remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.systemuids_remove.post>[0]
          options?: Parameters<typeof client.user.systemuids_remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSystemuidsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserSystemuidsAddToCacheMutationKey() {
  return ['user', '/user/systemuids_add_to_cache', 'POST'] as const
}

export function getPostUserSystemuidsAddToCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.systemuids_add_to_cache.post>[0]
      options?: Parameters<typeof client.user.systemuids_add_to_cache.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSystemuidsAddToCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.systemuids_add_to_cache.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSystemuidsAddToCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.systemuids_add_to_cache.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.systemuids_add_to_cache.post>[0]
          options?: Parameters<typeof client.user.systemuids_add_to_cache.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSystemuidsAddToCacheMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserSystemuidsRemoveFromCacheMutationKey() {
  return ['user', '/user/systemuids_remove_from_cache', 'POST'] as const
}

export function getPostUserSystemuidsRemoveFromCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.user.systemuids_remove_from_cache.post>[0]
      options?: Parameters<typeof client.user.systemuids_remove_from_cache.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserSystemuidsRemoveFromCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.systemuids_remove_from_cache.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserSystemuidsRemoveFromCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.systemuids_remove_from_cache.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.systemuids_remove_from_cache.post>[0]
          options?: Parameters<typeof client.user.systemuids_remove_from_cache.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserSystemuidsRemoveFromCacheMutationOptions<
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

export function getPostUserUpdatePluginNoMutationKey() {
  return ['user', '/user/update_plugin_no', 'POST'] as const
}

export function getPostUserUpdatePluginNoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.update_plugin_no.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.update_plugin_no.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.update_plugin_no.post>[0]
      options?: Parameters<typeof client.user.update_plugin_no.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUpdatePluginNoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.update_plugin_no.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUpdatePluginNo<
  TError = Exclude<Awaited<ReturnType<typeof client.user.update_plugin_no.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.update_plugin_no.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user.update_plugin_no.post>[0]
          options?: Parameters<typeof client.user.update_plugin_no.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUpdatePluginNoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnRemoveMutationKey() {
  return ['conn', '/conn/remove', 'POST'] as const
}

export function getPostConnRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conn.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conn.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conn.remove.post>[0]
      options?: Parameters<typeof client.conn.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conn.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.conn.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.conn.remove.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.conn.remove.post>[0]
          options?: Parameters<typeof client.conn.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConnKickMutationKey() {
  return ['conn', '/conn/kick', 'POST'] as const
}

export function getPostConnKickMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conn.kick.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conn.kick.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conn.kick.post>[0]
      options?: Parameters<typeof client.conn.kick.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnKickMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conn.kick.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnKick<
  TError = Exclude<Awaited<ReturnType<typeof client.conn.kick.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.conn.kick.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.conn.kick.post>[0]
          options?: Parameters<typeof client.conn.kick.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnKickMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelMutationKey() {
  return ['channel', '/channel', 'POST'] as const
}

export function getPostChannelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.post>[0]
      options?: Parameters<typeof client.channel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannel<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channel.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channel.post>[0]
          options?: Parameters<typeof client.channel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelInfoMutationKey() {
  return ['channel', '/channel/info', 'POST'] as const
}

export function getPostChannelInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.info.post>[0]
      options?: Parameters<typeof client.channel.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channel.info.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channel.info.post>[0]
          options?: Parameters<typeof client.channel.info.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelDeleteMutationKey() {
  return ['channel', '/channel/delete', 'POST'] as const
}

export function getPostChannelDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.delete.post>[0]
      options?: Parameters<typeof client.channel.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.channel.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.channel.delete.post>[0]
          options?: Parameters<typeof client.channel.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelSubscriberAddMutationKey() {
  return ['channel', '/channel/subscriber_add', 'POST'] as const
}

export function getPostChannelSubscriberAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.subscriber_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.subscriber_add.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.subscriber_add.post>[0]
      options?: Parameters<typeof client.channel.subscriber_add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelSubscriberAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.subscriber_add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelSubscriberAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.subscriber_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.subscriber_add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.subscriber_add.post>[0]
          options?: Parameters<typeof client.channel.subscriber_add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelSubscriberAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelSubscriberRemoveMutationKey() {
  return ['channel', '/channel/subscriber_remove', 'POST'] as const
}

export function getPostChannelSubscriberRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.subscriber_remove.post>[0]
      options?: Parameters<typeof client.channel.subscriber_remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelSubscriberRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.subscriber_remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelSubscriberRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.subscriber_remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.subscriber_remove.post>[0]
          options?: Parameters<typeof client.channel.subscriber_remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelSubscriberRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelSubscriberRemoveAllMutationKey() {
  return ['channel', '/channel/subscriber_remove_all', 'POST'] as const
}

export function getPostChannelSubscriberRemoveAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.subscriber_remove_all.post>[0]
      options?: Parameters<typeof client.channel.subscriber_remove_all.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelSubscriberRemoveAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.subscriber_remove_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelSubscriberRemoveAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.subscriber_remove_all.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.subscriber_remove_all.post>[0]
          options?: Parameters<typeof client.channel.subscriber_remove_all.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelSubscriberRemoveAllMutationOptions<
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

export function getPostTmpchannelSubscriberSetMutationKey() {
  return ['tmpchannel', '/tmpchannel/subscriber_set', 'POST'] as const
}

export function getPostTmpchannelSubscriberSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.tmpchannel.subscriber_set.post>[0]
      options?: Parameters<typeof client.tmpchannel.subscriber_set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTmpchannelSubscriberSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tmpchannel.subscriber_set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTmpchannelSubscriberSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.tmpchannel.subscriber_set.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.tmpchannel.subscriber_set.post>[0]
          options?: Parameters<typeof client.tmpchannel.subscriber_set.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTmpchannelSubscriberSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageSendMutationKey() {
  return ['message', '/message/send', 'POST'] as const
}

export function getPostMessageSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.send.post>[0]
      options?: Parameters<typeof client.message.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessageSend<
  TError = Exclude<Awaited<ReturnType<typeof client.message.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.send.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.send.post>[0]
          options?: Parameters<typeof client.message.send.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageSendbatchMutationKey() {
  return ['message', '/message/sendbatch', 'POST'] as const
}

export function getPostMessageSendbatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.sendbatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.sendbatch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.sendbatch.post>[0]
      options?: Parameters<typeof client.message.sendbatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageSendbatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.sendbatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessageSendbatch<
  TError = Exclude<Awaited<ReturnType<typeof client.message.sendbatch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.sendbatch.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.sendbatch.post>[0]
          options?: Parameters<typeof client.message.sendbatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageSendbatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageSyncMutationKey() {
  return ['message', '/message/sync', 'POST'] as const
}

export function getPostMessageSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.sync.post>[0]
      options?: Parameters<typeof client.message.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessageSync<
  TError = Exclude<Awaited<ReturnType<typeof client.message.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.sync.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.sync.post>[0]
          options?: Parameters<typeof client.message.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageSyncackMutationKey() {
  return ['message', '/message/syncack', 'POST'] as const
}

export function getPostMessageSyncackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.syncack.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.syncack.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.syncack.post>[0]
      options?: Parameters<typeof client.message.syncack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageSyncackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.syncack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessageSyncack<
  TError = Exclude<Awaited<ReturnType<typeof client.message.syncack.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.syncack.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.syncack.post>[0]
          options?: Parameters<typeof client.message.syncack.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageSyncackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessagesMutationKey() {
  return ['messages', '/messages', 'POST'] as const
}

export function getPostMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.post>[0]
      options?: Parameters<typeof client.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.messages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.messages.post>[0]
          options?: Parameters<typeof client.messages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageMutationKey() {
  return ['message', '/message', 'POST'] as const
}

export function getPostMessageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.post>[0]
      options?: Parameters<typeof client.message.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessage<
  TError = Exclude<Awaited<ReturnType<typeof client.message.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.post>[0]
          options?: Parameters<typeof client.message.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageEventMutationKey() {
  return ['message', '/message/event', 'POST'] as const
}

export function getPostMessageEventMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.event.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.event.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.event.post>[0]
      options?: Parameters<typeof client.message.event.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageEventMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.event.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessageEvent<
  TError = Exclude<Awaited<ReturnType<typeof client.message.event.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.event.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.event.post>[0]
          options?: Parameters<typeof client.message.event.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageEventMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMessageEventsyncMutationKey() {
  return ['message', '/message/eventsync', 'POST'] as const
}

export function getPostMessageEventsyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.message.eventsync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.message.eventsync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.message.eventsync.post>[0]
      options?: Parameters<typeof client.message.eventsync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessageEventsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.message.eventsync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMessageEventsync<
  TError = Exclude<Awaited<ReturnType<typeof client.message.eventsync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.message.eventsync.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.message.eventsync.post>[0]
          options?: Parameters<typeof client.message.eventsync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMessageEventsyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelMessagesyncMutationKey() {
  return ['channel', '/channel/messagesync', 'POST'] as const
}

export function getPostChannelMessagesyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.messagesync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.messagesync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.messagesync.post>[0]
      options?: Parameters<typeof client.channel.messagesync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelMessagesyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.messagesync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelMessagesync<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.messagesync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.messagesync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.messagesync.post>[0]
          options?: Parameters<typeof client.channel.messagesync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelMessagesyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChannelMaxMessageSeqQueryKey(
  options: Parameters<typeof client.channel.max_message_seq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/max_message_seq', keyArgs] as const
}

export function getChannelMaxMessageSeqQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.max_message_seq.get>>['error'], null>,
>(options: Parameters<typeof client.channel.max_message_seq.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChannelMaxMessageSeqQueryKey>
  >({
    queryKey: getChannelMaxMessageSeqQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel.max_message_seq.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannelMaxMessageSeq<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.max_message_seq.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelMaxMessageSeqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel.max_message_seq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChannelMaxMessageSeqQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelMaxMessageSeq<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.max_message_seq.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.max_message_seq.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelMaxMessageSeqQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel.max_message_seq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChannelMaxMessageSeqQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChannelLastMessageQueryKey(
  options: Parameters<typeof client.channel.last_message.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/last_message', keyArgs] as const
}

export function getChannelLastMessageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.last_message.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.last_message.get>>['error'], null>,
>(options: Parameters<typeof client.channel.last_message.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channel.last_message.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelLastMessageQueryKey>
  >({
    queryKey: getChannelLastMessageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel.last_message.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannelLastMessage<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.last_message.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.last_message.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.last_message.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelLastMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel.last_message.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChannelLastMessageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelLastMessage<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.last_message.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.last_message.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.last_message.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChannelLastMessageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel.last_message.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChannelLastMessageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConversationsClearUnreadMutationKey() {
  return ['conversations', '/conversations/clearUnread', 'POST'] as const
}

export function getPostConversationsClearUnreadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.clearUnread.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.clearUnread.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.clearUnread.post>[0]
      options?: Parameters<typeof client.conversations.clearUnread.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsClearUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.clearUnread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsClearUnread<
  TError = Exclude<
    Awaited<ReturnType<typeof client.conversations.clearUnread.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.clearUnread.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.clearUnread.post>[0]
          options?: Parameters<typeof client.conversations.clearUnread.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsClearUnreadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsSetUnreadMutationKey() {
  return ['conversations', '/conversations/setUnread', 'POST'] as const
}

export function getPostConversationsSetUnreadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.setUnread.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.setUnread.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.setUnread.post>[0]
      options?: Parameters<typeof client.conversations.setUnread.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsSetUnreadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.setUnread.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsSetUnread<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.setUnread.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.setUnread.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.setUnread.post>[0]
          options?: Parameters<typeof client.conversations.setUnread.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsSetUnreadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsDeleteMutationKey() {
  return ['conversations', '/conversations/delete', 'POST'] as const
}

export function getPostConversationsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversations.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.delete.post>[0]
      options?: Parameters<typeof client.conversations.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.delete.post>[0]
          options?: Parameters<typeof client.conversations.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationListMutationKey() {
  return ['conversation', '/conversation/list', 'POST'] as const
}

export function getPostConversationListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversation.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversation.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversation.list.post>[0]
      options?: Parameters<typeof client.conversation.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversation.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationList<
  TError = Exclude<Awaited<ReturnType<typeof client.conversation.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.conversation.list.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.conversation.list.post>[0]
          options?: Parameters<typeof client.conversation.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationSyncMutationKey() {
  return ['conversation', '/conversation/sync', 'POST'] as const
}

export function getPostConversationSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversation.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.conversation.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.conversation.sync.post>[0]
      options?: Parameters<typeof client.conversation.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversation.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationSync<
  TError = Exclude<Awaited<ReturnType<typeof client.conversation.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.conversation.sync.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.conversation.sync.post>[0]
          options?: Parameters<typeof client.conversation.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostConversationsActivateMutationKey() {
  return ['conversations', '/conversations/activate', 'POST'] as const
}

export function getPostConversationsActivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.conversations.activate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.conversations.activate.post>[0]
      options?: Parameters<typeof client.conversations.activate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConversationsActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.conversations.activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConversationsActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.conversations.activate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.conversations.activate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.conversations.activate.post>[0]
          options?: Parameters<typeof client.conversations.activate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConversationsActivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnzQueryKey(options?: Parameters<typeof client.connz.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connz', '/connz', keyArgs] as const
}

export function getConnzQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connz.get>>['error'], null>,
>(options?: Parameters<typeof client.connz.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnzQueryKey>
  >({
    queryKey: getConnzQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.connz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConnz<
  TData = Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConnzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConnz<
  TData = Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.connz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.connz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.connz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConnzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVarzQueryKey(options?: Parameters<typeof client.varz.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['varz', '/varz', keyArgs] as const
}

export function getVarzQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.varz.get>>['error'], null>,
>(options?: Parameters<typeof client.varz.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVarzQueryKey>
  >({
    queryKey: getVarzQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.varz.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVarz<
  TData = Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.varz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.varz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVarzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVarz<
  TData = Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.varz.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.varz.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.varz.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVarzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChannelBlacklistAddMutationKey() {
  return ['channel', '/channel/blacklist_add', 'POST'] as const
}

export function getPostChannelBlacklistAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.blacklist_add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.blacklist_add.post>[0]
      options?: Parameters<typeof client.channel.blacklist_add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelBlacklistAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.blacklist_add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelBlacklistAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.blacklist_add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.blacklist_add.post>[0]
          options?: Parameters<typeof client.channel.blacklist_add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelBlacklistAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelBlacklistSetMutationKey() {
  return ['channel', '/channel/blacklist_set', 'POST'] as const
}

export function getPostChannelBlacklistSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.blacklist_set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.blacklist_set.post>[0]
      options?: Parameters<typeof client.channel.blacklist_set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelBlacklistSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.blacklist_set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelBlacklistSet<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.blacklist_set.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.blacklist_set.post>[0]
          options?: Parameters<typeof client.channel.blacklist_set.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelBlacklistSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelBlacklistRemoveMutationKey() {
  return ['channel', '/channel/blacklist_remove', 'POST'] as const
}

export function getPostChannelBlacklistRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.blacklist_remove.post>[0]
      options?: Parameters<typeof client.channel.blacklist_remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelBlacklistRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.blacklist_remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelBlacklistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.blacklist_remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.blacklist_remove.post>[0]
          options?: Parameters<typeof client.channel.blacklist_remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelBlacklistRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelBlacklistRemoveAllMutationKey() {
  return ['channel', '/channel/blacklist_remove_all', 'POST'] as const
}

export function getPostChannelBlacklistRemoveAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.blacklist_remove_all.post>[0]
      options?: Parameters<typeof client.channel.blacklist_remove_all.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelBlacklistRemoveAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.blacklist_remove_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelBlacklistRemoveAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.blacklist_remove_all.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.blacklist_remove_all.post>[0]
          options?: Parameters<typeof client.channel.blacklist_remove_all.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelBlacklistRemoveAllMutationOptions<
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

export function getPostChannelWhitelistAddMutationKey() {
  return ['channel', '/channel/whitelist_add', 'POST'] as const
}

export function getPostChannelWhitelistAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist_add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.whitelist_add.post>[0]
      options?: Parameters<typeof client.channel.whitelist_add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelWhitelistAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.whitelist_add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelWhitelistAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.whitelist_add.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.whitelist_add.post>[0]
          options?: Parameters<typeof client.channel.whitelist_add.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelWhitelistAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelWhitelistSetMutationKey() {
  return ['channel', '/channel/whitelist_set', 'POST'] as const
}

export function getPostChannelWhitelistSetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_set.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist_set.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.channel.whitelist_set.post>[0]
      options?: Parameters<typeof client.channel.whitelist_set.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelWhitelistSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.whitelist_set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelWhitelistSet<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_set.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.whitelist_set.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.whitelist_set.post>[0]
          options?: Parameters<typeof client.channel.whitelist_set.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelWhitelistSetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelWhitelistRemoveMutationKey() {
  return ['channel', '/channel/whitelist_remove', 'POST'] as const
}

export function getPostChannelWhitelistRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.whitelist_remove.post>[0]
      options?: Parameters<typeof client.channel.whitelist_remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelWhitelistRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.whitelist_remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelWhitelistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.whitelist_remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.whitelist_remove.post>[0]
          options?: Parameters<typeof client.channel.whitelist_remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelWhitelistRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostChannelWhitelistRemoveAllMutationKey() {
  return ['channel', '/channel/whitelist_remove_all', 'POST'] as const
}

export function getPostChannelWhitelistRemoveAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.channel.whitelist_remove_all.post>[0]
      options?: Parameters<typeof client.channel.whitelist_remove_all.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChannelWhitelistRemoveAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.channel.whitelist_remove_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChannelWhitelistRemoveAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.channel.whitelist_remove_all.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.channel.whitelist_remove_all.post>[0]
          options?: Parameters<typeof client.channel.whitelist_remove_all.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChannelWhitelistRemoveAllMutationOptions<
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

export function getChannelWhitelistQueryKey(
  options: Parameters<typeof client.channel.whitelist.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channel', '/channel/whitelist', keyArgs] as const
}

export function getChannelWhitelistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist.get>>['error'], null>,
>(options: Parameters<typeof client.channel.whitelist.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChannelWhitelistQueryKey>
  >({
    queryKey: getChannelWhitelistQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.channel.whitelist.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChannelWhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelWhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel.whitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChannelWhitelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChannelWhitelist<
  TData = Extract<
    Awaited<ReturnType<typeof client.channel.whitelist.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.channel.whitelist.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.channel.whitelist.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChannelWhitelistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.channel.whitelist.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChannelWhitelistQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagQueryKey(options: Parameters<typeof client.tag.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tag', '/tag', keyArgs] as const
}

export function getTagQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tag.get>>['error'], null>,
>(options: Parameters<typeof client.tag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagQueryKey>
  >({
    queryKey: getTagQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tag.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTag<
  TData = Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tag.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTag<
  TData = Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tag.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tag.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.tag.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagRemoveMutationKey() {
  return ['tag', '/tag/remove', 'POST'] as const
}

export function getPostTagRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tag.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tag.remove.post>[0]
      options?: Parameters<typeof client.tag.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tag.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tag.remove.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tag.remove.post>[0]
          options?: Parameters<typeof client.tag.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsQueryKey() {
  return ['tags', '/tags'] as const
}

export function getTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsQueryKey>
  >({
    queryKey: getTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTags<
  TData = Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostManagerLoginMutationKey() {
  return ['manager', '/manager/login', 'POST'] as const
}

export function getPostManagerLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.manager.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.manager.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.manager.login.post>[0]
      options?: Parameters<typeof client.manager.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostManagerLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.manager.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostManagerLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.manager.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.manager.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.manager.login.post>[0]
          options?: Parameters<typeof client.manager.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostManagerLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVarzSettingQueryKey() {
  return ['varz', '/varz/setting'] as const
}

export function getVarzSettingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.varz.setting.get>>['error'], null>,
>(options?: Parameters<typeof client.varz.setting.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVarzSettingQueryKey>
  >({
    queryKey: getVarzSettingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.varz.setting.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVarzSetting<
  TData = Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.varz.setting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarzSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.varz.setting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVarzSettingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVarzSetting<
  TData = Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.varz.setting.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.varz.setting.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarzSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.varz.setting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVarzSettingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
