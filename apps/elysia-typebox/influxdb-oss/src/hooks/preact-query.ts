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

export function getAuthorizationsKey() {
  return ['authorizations'] as const
}

export function getBackupKey() {
  return ['backup'] as const
}

export function getBucketsKey() {
  return ['buckets'] as const
}

export function getChecksKey() {
  return ['checks'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getDashboardsKey() {
  return ['dashboards'] as const
}

export function getDbrpsKey() {
  return ['dbrps'] as const
}

export function getDebugKey() {
  return ['debug'] as const
}

export function getDeleteKey() {
  return ['delete'] as const
}

export function getFlagsKey() {
  return ['flags'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getNotificationEndpointsKey() {
  return ['notificationEndpoints'] as const
}

export function getNotificationRulesKey() {
  return ['notificationRules'] as const
}

export function getOrgsKey() {
  return ['orgs'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getRemotesKey() {
  return ['remotes'] as const
}

export function getReplicationsKey() {
  return ['replications'] as const
}

export function getResourcesKey() {
  return ['resources'] as const
}

export function getRestoreKey() {
  return ['restore'] as const
}

export function getScrapersKey() {
  return ['scrapers'] as const
}

export function getSetupKey() {
  return ['setup'] as const
}

export function getSigninKey() {
  return ['signin'] as const
}

export function getSignoutKey() {
  return ['signout'] as const
}

export function getSourcesKey() {
  return ['sources'] as const
}

export function getStacksKey() {
  return ['stacks'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getTelegrafKey() {
  return ['telegraf'] as const
}

export function getTelegrafsKey() {
  return ['telegrafs'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVariablesKey() {
  return ['variables'] as const
}

export function getWriteKey() {
  return ['write'] as const
}

export function getPostSigninMutationKey() {
  return ['signin', '/signin', 'POST'] as const
}

export function getPostSigninMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.signin.post>[0]
      options?: Parameters<typeof client.signin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSigninMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignin<
  TError = Exclude<Awaited<ReturnType<typeof client.signin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.signin.post>[0]
          options?: Parameters<typeof client.signin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSigninMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSignoutMutationKey() {
  return ['signout', '/signout', 'POST'] as const
}

export function getPostSignoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.signout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.signout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.signout.post>[0]
      options?: Parameters<typeof client.signout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSignoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.signout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSignout<
  TError = Exclude<Awaited<ReturnType<typeof client.signout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.signout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.signout.post>[0]
          options?: Parameters<typeof client.signout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSignoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPingQueryKey>
  >({
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getHeadPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(options?: Parameters<typeof client.ping.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadPingQueryKey>
  >({
    queryKey: getHeadPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadPing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDbrpsQueryKey(options?: Parameters<typeof client.dbrps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dbrps', '/dbrps', keyArgs] as const
}

export function getDbrpsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.get>>['error'], null>,
>(options?: Parameters<typeof client.dbrps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDbrpsQueryKey>
  >({
    queryKey: getDbrpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dbrps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDbrps<
  TData = Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDbrpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dbrps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDbrpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDbrps<
  TData = Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDbrpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dbrps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDbrpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDbrpsMutationKey() {
  return ['dbrps', '/dbrps', 'POST'] as const
}

export function getPostDbrpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dbrps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dbrps.post>[0]
      options?: Parameters<typeof client.dbrps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDbrpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dbrps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDbrps<
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dbrps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dbrps.post>[0]
          options?: Parameters<typeof client.dbrps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDbrpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDbrpsDbrpIDQueryKey(
  params: Parameters<typeof client.dbrps>[0],
  options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dbrps', '/dbrps/{dbrpID}', params, keyArgs] as const
}

export function getDbrpsDbrpIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDbrpsDbrpIDQueryKey>
  >({
    queryKey: getDbrpsDbrpIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dbrps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDbrpsDbrpID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDbrpsDbrpIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDbrpsDbrpIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDbrpsDbrpID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDbrpsDbrpIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDbrpsDbrpIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDbrpsDbrpIDMutationKey() {
  return ['dbrps', '/dbrps/{dbrpID}', 'DELETE'] as const
}

export function getDeleteDbrpsDbrpIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dbrps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dbrps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dbrps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDbrpsDbrpIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dbrps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dbrps>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dbrps>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDbrpsDbrpIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDbrpsDbrpIDMutationKey() {
  return ['dbrps', '/dbrps/{dbrpID}', 'PATCH'] as const
}

export function getPatchDbrpsDbrpIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dbrps>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dbrps>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dbrps>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDbrpsDbrpIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dbrps(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dbrps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dbrps>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dbrps>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDbrpsDbrpIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTelegrafPluginsQueryKey(
  options?: Parameters<typeof client.telegraf.plugins.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telegraf', '/telegraf/plugins', keyArgs] as const
}

export function getTelegrafPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegraf.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.telegraf.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTelegrafPluginsQueryKey>
  >({
    queryKey: getTelegrafPluginsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.telegraf.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTelegrafPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegraf.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telegraf.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTelegrafPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTelegrafPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegraf.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telegraf.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTelegrafPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTelegrafsQueryKey(options?: Parameters<typeof client.telegrafs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telegrafs', '/telegrafs', keyArgs] as const
}

export function getTelegrafsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.get>>['error'], null>,
>(options?: Parameters<typeof client.telegrafs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTelegrafsQueryKey>
  >({
    queryKey: getTelegrafsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.telegrafs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTelegrafs<
  TData = Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telegrafs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTelegrafsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTelegrafs<
  TData = Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telegrafs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTelegrafsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTelegrafsMutationKey() {
  return ['telegrafs', '/telegrafs', 'POST'] as const
}

export function getPostTelegrafsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.telegrafs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.telegrafs.post>[0]
      options?: Parameters<typeof client.telegrafs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelegrafsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelegrafs<
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.telegrafs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.telegrafs.post>[0]
          options?: Parameters<typeof client.telegrafs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelegrafsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTelegrafsTelegrafIDQueryKey(params: Parameters<typeof client.telegrafs>[0]) {
  return ['telegrafs', '/telegrafs/{telegrafID}', params] as const
}

export function getTelegrafsTelegrafIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: Parameters<ReturnType<typeof client.telegrafs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelegrafsTelegrafIDQueryKey>
  >({
    queryKey: getTelegrafsTelegrafIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .telegrafs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTelegrafsTelegrafID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTelegrafsTelegrafIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTelegrafsTelegrafID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTelegrafsTelegrafIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutTelegrafsTelegrafIDMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}', 'PUT'] as const
}

export function getPutTelegrafsTelegrafIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.telegrafs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.telegrafs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.telegrafs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTelegrafsTelegrafIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTelegrafsTelegrafID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.telegrafs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.telegrafs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTelegrafsTelegrafIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTelegrafsTelegrafIDMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}', 'DELETE'] as const
}

export function getDeleteTelegrafsTelegrafIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.telegrafs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTelegrafsTelegrafIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTelegrafsTelegrafID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.telegrafs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTelegrafsTelegrafIDMutationOptions<TError, TOnMutateResult>(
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

export function getTelegrafsTelegrafIDLabelsQueryKey(
  params: Parameters<typeof client.telegrafs>[0],
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels', params] as const
}

export function getTelegrafsTelegrafIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelegrafsTelegrafIDLabelsQueryKey>
  >({
    queryKey: getTelegrafsTelegrafIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .telegrafs(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTelegrafsTelegrafIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTelegrafsTelegrafIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTelegrafsTelegrafIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTelegrafsTelegrafIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTelegrafsTelegrafIDLabelsMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels', 'POST'] as const
}

export function getPostTelegrafsTelegrafIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.telegrafs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelegrafsTelegrafIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelegrafsTelegrafIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelegrafsTelegrafIDLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTelegrafsTelegrafIDLabelsLabelIDMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteTelegrafsTelegrafIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTelegrafsTelegrafIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTelegrafsTelegrafIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']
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
  const mutationDefaults = getDeleteTelegrafsTelegrafIDLabelsLabelIDMutationOptions<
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

export function getTelegrafsTelegrafIDMembersQueryKey(
  params: Parameters<typeof client.telegrafs>[0],
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/members', params] as const
}

export function getTelegrafsTelegrafIDMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: Parameters<ReturnType<typeof client.telegrafs>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelegrafsTelegrafIDMembersQueryKey>
  >({
    queryKey: getTelegrafsTelegrafIDMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .telegrafs(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTelegrafsTelegrafIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTelegrafsTelegrafIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTelegrafsTelegrafIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTelegrafsTelegrafIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTelegrafsTelegrafIDMembersMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/members', 'POST'] as const
}

export function getPostTelegrafsTelegrafIDMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.telegrafs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelegrafsTelegrafIDMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelegrafsTelegrafIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.telegrafs>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelegrafsTelegrafIDMembersMutationOptions<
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

export function getDeleteTelegrafsTelegrafIDMembersUserIDMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/members/{userID}', 'DELETE'] as const
}

export function getDeleteTelegrafsTelegrafIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTelegrafsTelegrafIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTelegrafsTelegrafIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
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
  const mutationDefaults = getDeleteTelegrafsTelegrafIDMembersUserIDMutationOptions<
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

export function getTelegrafsTelegrafIDOwnersQueryKey(
  params: Parameters<typeof client.telegrafs>[0],
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners', params] as const
}

export function getTelegrafsTelegrafIDOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTelegrafsTelegrafIDOwnersQueryKey>
  >({
    queryKey: getTelegrafsTelegrafIDOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .telegrafs(params)
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTelegrafsTelegrafIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTelegrafsTelegrafIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTelegrafsTelegrafIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTelegrafsTelegrafIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTelegrafsTelegrafIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTelegrafsTelegrafIDOwnersMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners', 'POST'] as const
}

export function getPostTelegrafsTelegrafIDOwnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.telegrafs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTelegrafsTelegrafIDOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTelegrafsTelegrafIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTelegrafsTelegrafIDOwnersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTelegrafsTelegrafIDOwnersUserIDMutationKey() {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners/{userID}', 'DELETE'] as const
}

export function getDeleteTelegrafsTelegrafIDOwnersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTelegrafsTelegrafIDOwnersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.telegrafs(params).owners(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTelegrafsTelegrafIDOwnersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.telegrafs>[0],
  params2: Parameters<ReturnType<typeof client.telegrafs>['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']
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
  const mutationDefaults = getDeleteTelegrafsTelegrafIDOwnersUserIDMutationOptions<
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

export function getVariablesVariableIDLabelsQueryKey(
  params: Parameters<typeof client.variables>[0],
) {
  return ['variables', '/variables/{variableID}/labels', params] as const
}

export function getVariablesVariableIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: Parameters<ReturnType<typeof client.variables>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariablesVariableIDLabelsQueryKey>
  >({
    queryKey: getVariablesVariableIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .variables(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVariablesVariableIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesVariableIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variables>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVariablesVariableIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVariablesVariableIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesVariableIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variables>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVariablesVariableIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVariablesVariableIDLabelsMutationKey() {
  return ['variables', '/variables/{variableID}/labels', 'POST'] as const
}

export function getPostVariablesVariableIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.variables>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.variables>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVariablesVariableIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVariablesVariableIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.variables>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.variables>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVariablesVariableIDLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteVariablesVariableIDLabelsLabelIDMutationKey() {
  return ['variables', '/variables/{variableID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteVariablesVariableIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  params2: Parameters<ReturnType<typeof client.variables>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVariablesVariableIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVariablesVariableIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  params2: Parameters<ReturnType<typeof client.variables>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.variables>['labels']>['delete']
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
  const mutationDefaults = getDeleteVariablesVariableIDLabelsLabelIDMutationOptions<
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

export function getPostWriteMutationKey() {
  return ['write', '/write', 'POST'] as const
}

export function getPostWriteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.write.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.write.post>[0]
      options: Parameters<typeof client.write.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.write.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWrite<
  TError = Exclude<Awaited<ReturnType<typeof client.write.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.write.post>[0]
          options: Parameters<typeof client.write.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWriteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeleteMutationKey() {
  return ['delete', '/delete', 'POST'] as const
}

export function getPostDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.delete.post>[0]
      options?: Parameters<typeof client.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.delete.post>[0]
          options?: Parameters<typeof client.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsQueryKey(options?: Parameters<typeof client.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels', keyArgs] as const
}

export function getLabelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(options?: Parameters<typeof client.labels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsQueryKey>
  >({
    queryKey: getLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLabelsMutationKey() {
  return ['labels', '/labels', 'POST'] as const
}

export function getPostLabelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.labels.post>[0]
      options?: Parameters<typeof client.labels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLabels<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.labels.post>[0]
          options?: Parameters<typeof client.labels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLabelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLabelsLabelIDQueryKey(params: Parameters<typeof client.labels>[0]) {
  return ['labels', '/labels/{labelID}', params] as const
}

export function getLabelsLabelIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLabelsLabelIDQueryKey>
  >({
    queryKey: getLabelsLabelIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .labels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLabelsLabelID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsLabelIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLabelsLabelIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLabelsLabelID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLabelsLabelIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLabelsLabelIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteLabelsLabelIDMutationKey() {
  return ['labels', '/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteLabelsLabelIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.labels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLabelsLabelIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLabelsLabelIDMutationKey() {
  return ['labels', '/labels/{labelID}', 'PATCH'] as const
}

export function getPatchLabelsLabelIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.labels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.labels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.labels>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.labels>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLabelsLabelIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardsDashboardIDQueryKey(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards', '/dashboards/{dashboardID}', params, keyArgs] as const
}

export function getDashboardsDashboardIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIDQueryKey>
  >({
    queryKey: getDashboardsDashboardIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDashboardsDashboardIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.dashboards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDashboardsDashboardIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchDashboardsDashboardIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}', 'PATCH'] as const
}

export function getPatchDashboardsDashboardIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDashboardsDashboardIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDashboardsDashboardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDashboardsDashboardIDMutationOptions<TError, TOnMutateResult>(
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

export function getPutDashboardsDashboardIDCellsMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells', 'PUT'] as const
}

export function getPutDashboardsDashboardIDCellsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDashboardsDashboardIDCellsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).cells.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDashboardsDashboardIDCells<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['cells']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDashboardsDashboardIDCellsMutationOptions<TError, TOnMutateResult>(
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

export function getPostDashboardsDashboardIDCellsMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells', 'POST'] as const
}

export function getPostDashboardsDashboardIDCellsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsDashboardIDCellsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).cells.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardsDashboardIDCells<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['cells']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['cells']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsDashboardIDCellsMutationOptions<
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

export function getDeleteDashboardsDashboardIDCellsCellIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIDCellsCellIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIDCellsCellIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).cells(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardIDCellsCellID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']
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
  const mutationDefaults = getDeleteDashboardsDashboardIDCellsCellIDMutationOptions<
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

export function getPatchDashboardsDashboardIDCellsCellIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}', 'PATCH'] as const
}

export function getPatchDashboardsDashboardIDCellsCellIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDashboardsDashboardIDCellsCellIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).cells(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDashboardsDashboardIDCellsCellID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['cells']>['patch']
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
  const mutationDefaults = getPatchDashboardsDashboardIDCellsCellIDMutationOptions<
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

export function getDashboardsDashboardIDCellsCellIDViewQueryKey(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}/view', params, params2] as const
}

export function getDashboardsDashboardIDCellsCellIDViewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIDCellsCellIDViewQueryKey>
  >({
    queryKey: getDashboardsDashboardIDCellsCellIDViewQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .cells(params2)
        .view.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardIDCellsCellIDView<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDCellsCellIDViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIDCellsCellIDViewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardIDCellsCellIDView<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDCellsCellIDViewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIDCellsCellIDViewQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchDashboardsDashboardIDCellsCellIDViewMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/cells/{cellID}/view', 'PATCH'] as const
}

export function getPatchDashboardsDashboardIDCellsCellIDViewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDashboardsDashboardIDCellsCellIDViewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dashboards(params)
        .cells(params2)
        .view.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDashboardsDashboardIDCellsCellIDView<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['cells']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['patch']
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
  const mutationDefaults = getPatchDashboardsDashboardIDCellsCellIDViewMutationOptions<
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

export function getDashboardsDashboardIDLabelsQueryKey(
  params: Parameters<typeof client.dashboards>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/labels', params] as const
}

export function getDashboardsDashboardIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIDLabelsQueryKey>
  >({
    queryKey: getDashboardsDashboardIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDashboardsDashboardIDLabelsMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/labels', 'POST'] as const
}

export function getPostDashboardsDashboardIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsDashboardIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardsDashboardIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsDashboardIDLabelsMutationOptions<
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

export function getDeleteDashboardsDashboardIDLabelsLabelIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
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
  const mutationDefaults = getDeleteDashboardsDashboardIDLabelsLabelIDMutationOptions<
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

export function getDashboardsDashboardIDMembersQueryKey(
  params: Parameters<typeof client.dashboards>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/members', params] as const
}

export function getDashboardsDashboardIDMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIDMembersQueryKey>
  >({
    queryKey: getDashboardsDashboardIDMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDashboardsDashboardIDMembersMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/members', 'POST'] as const
}

export function getPostDashboardsDashboardIDMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsDashboardIDMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardsDashboardIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsDashboardIDMembersMutationOptions<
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

export function getDeleteDashboardsDashboardIDMembersUserIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/members/{userID}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['members']>['delete']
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
  const mutationDefaults = getDeleteDashboardsDashboardIDMembersUserIDMutationOptions<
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

export function getDashboardsDashboardIDOwnersQueryKey(
  params: Parameters<typeof client.dashboards>[0],
) {
  return ['dashboards', '/dashboards/{dashboardID}/owners', params] as const
}

export function getDashboardsDashboardIDOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: Parameters<ReturnType<typeof client.dashboards>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsDashboardIDOwnersQueryKey>
  >({
    queryKey: getDashboardsDashboardIDOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dashboards(params)
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDashboardsDashboardIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDashboardsDashboardIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDashboardsDashboardIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsDashboardIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboards>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDashboardsDashboardIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDashboardsDashboardIDOwnersMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/owners', 'POST'] as const
}

export function getPostDashboardsDashboardIDOwnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dashboards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsDashboardIDOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardsDashboardIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dashboards>['owners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsDashboardIDOwnersMutationOptions<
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

export function getDeleteDashboardsDashboardIDOwnersUserIDMutationKey() {
  return ['dashboards', '/dashboards/{dashboardID}/owners/{userID}', 'DELETE'] as const
}

export function getDeleteDashboardsDashboardIDOwnersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardsDashboardIDOwnersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards(params).owners(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardsDashboardIDOwnersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dashboards>[0],
  params2: Parameters<ReturnType<typeof client.dashboards>['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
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
  const mutationDefaults = getDeleteDashboardsDashboardIDOwnersUserIDMutationOptions<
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

export function getPostQueryAstMutationKey() {
  return ['query', '/query/ast', 'POST'] as const
}

export function getPostQueryAstMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.ast.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.ast.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.ast.post>[0]
      options?: Parameters<typeof client.query.ast.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryAstMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.ast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryAst<
  TError = Exclude<Awaited<ReturnType<typeof client.query.ast.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.ast.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.ast.post>[0]
          options?: Parameters<typeof client.query.ast.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryAstMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuerySuggestionsQueryKey() {
  return ['query', '/query/suggestions'] as const
}

export function getQuerySuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.suggestions.get>>['error'], null>,
>(options?: Parameters<typeof client.query.suggestions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuerySuggestionsQueryKey>
  >({
    queryKey: getQuerySuggestionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuerySuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuerySuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuerySuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuerySuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.query.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.suggestions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.suggestions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuerySuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuerySuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getQuerySuggestionsNameQueryKey(
  params: Parameters<typeof client.query.suggestions>[0],
) {
  return ['query', '/query/suggestions/{name}', params] as const
}

export function getQuerySuggestionsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.suggestions>[0],
  options?: Parameters<ReturnType<typeof client.query.suggestions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuerySuggestionsNameQueryKey>
  >({
    queryKey: getQuerySuggestionsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query
        .suggestions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuerySuggestionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.suggestions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuerySuggestionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.suggestions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getQuerySuggestionsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseQuerySuggestionsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.query.suggestions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuerySuggestionsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.suggestions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getQuerySuggestionsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostQueryAnalyzeMutationKey() {
  return ['query', '/query/analyze', 'POST'] as const
}

export function getPostQueryAnalyzeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.analyze.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.analyze.post>[0]
      options?: Parameters<typeof client.query.analyze.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueryAnalyze<
  TError = Exclude<Awaited<ReturnType<typeof client.query.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.analyze.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.analyze.post>[0]
          options?: Parameters<typeof client.query.analyze.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryAnalyzeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueryMutationKey() {
  return ['query', '/query', 'POST'] as const
}

export function getPostQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.post>[0]
      options?: Parameters<typeof client.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.post>[0]
          options?: Parameters<typeof client.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBucketsQueryKey(options?: Parameters<typeof client.buckets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets', keyArgs] as const
}

export function getBucketsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(options?: Parameters<typeof client.buckets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsQueryKey>
  >({
    queryKey: getBucketsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.buckets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBucketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBucketsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBucketsMutationKey() {
  return ['buckets', '/buckets', 'POST'] as const
}

export function getPostBucketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.buckets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.buckets.post>[0]
      options?: Parameters<typeof client.buckets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBucketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBuckets<
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.buckets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.buckets.post>[0]
          options?: Parameters<typeof client.buckets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBucketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBucketsBucketIDQueryKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}', params] as const
}

export function getBucketsBucketIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIDQueryKey>
  >({
    queryKey: getBucketsBucketIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBucketsBucketID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBucketsBucketIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBucketsBucketID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBucketsBucketIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteBucketsBucketIDMutationKey() {
  return ['buckets', '/buckets/{bucketID}', 'DELETE'] as const
}

export function getDeleteBucketsBucketIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.buckets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.buckets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketsBucketIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.buckets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.buckets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBucketsBucketIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBucketsBucketIDMutationKey() {
  return ['buckets', '/buckets/{bucketID}', 'PATCH'] as const
}

export function getPatchBucketsBucketIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.buckets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.buckets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBucketsBucketIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.buckets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.buckets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchBucketsBucketIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBucketsBucketIDLabelsQueryKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}/labels', params] as const
}

export function getBucketsBucketIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIDLabelsQueryKey>
  >({
    queryKey: getBucketsBucketIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBucketsBucketIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBucketsBucketIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBucketsBucketIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBucketsBucketIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBucketsBucketIDLabelsMutationKey() {
  return ['buckets', '/buckets/{bucketID}/labels', 'POST'] as const
}

export function getPostBucketsBucketIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBucketsBucketIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBucketsBucketIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.buckets>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBucketsBucketIDLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBucketsBucketIDLabelsLabelIDMutationKey() {
  return ['buckets', '/buckets/{bucketID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteBucketsBucketIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketsBucketIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketsBucketIDLabelsLabelID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBucketsBucketIDLabelsLabelIDMutationOptions<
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

export function getBucketsBucketIDMembersQueryKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}/members', params] as const
}

export function getBucketsBucketIDMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIDMembersQueryKey>
  >({
    queryKey: getBucketsBucketIDMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBucketsBucketIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBucketsBucketIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBucketsBucketIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBucketsBucketIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBucketsBucketIDMembersMutationKey() {
  return ['buckets', '/buckets/{bucketID}/members', 'POST'] as const
}

export function getPostBucketsBucketIDMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.buckets>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.buckets>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBucketsBucketIDMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBucketsBucketIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.buckets>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.buckets>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBucketsBucketIDMembersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBucketsBucketIDMembersUserIDMutationKey() {
  return ['buckets', '/buckets/{bucketID}/members/{userID}', 'DELETE'] as const
}

export function getDeleteBucketsBucketIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketsBucketIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketsBucketIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.buckets>['members']>['delete']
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
  const mutationDefaults = getDeleteBucketsBucketIDMembersUserIDMutationOptions<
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

export function getBucketsBucketIDOwnersQueryKey(params: Parameters<typeof client.buckets>[0]) {
  return ['buckets', '/buckets/{bucketID}/owners', params] as const
}

export function getBucketsBucketIDOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIDOwnersQueryKey>
  >({
    queryKey: getBucketsBucketIDOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBucketsBucketIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBucketsBucketIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBucketsBucketIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBucketsBucketIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBucketsBucketIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostBucketsBucketIDOwnersMutationKey() {
  return ['buckets', '/buckets/{bucketID}/owners', 'POST'] as const
}

export function getPostBucketsBucketIDOwnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.buckets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBucketsBucketIDOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBucketsBucketIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.buckets>['owners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBucketsBucketIDOwnersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteBucketsBucketIDOwnersUserIDMutationKey() {
  return ['buckets', '/buckets/{bucketID}/owners/{userID}', 'DELETE'] as const
}

export function getDeleteBucketsBucketIDOwnersUserIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketsBucketIDOwnersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.buckets(params).owners(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketsBucketIDOwnersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBucketsBucketIDOwnersUserIDMutationOptions<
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

export function getOrgsQueryKey(options?: Parameters<typeof client.orgs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['orgs', '/orgs', keyArgs] as const
}

export function getOrgsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(options?: Parameters<typeof client.orgs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsQueryKey>
  >({
    queryKey: getOrgsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.orgs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrgs<
  TData = Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orgs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgs<
  TData = Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orgs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrgsMutationKey() {
  return ['orgs', '/orgs', 'POST'] as const
}

export function getPostOrgsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orgs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orgs.post>[0]
      options?: Parameters<typeof client.orgs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgs<
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.orgs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.orgs.post>[0]
          options?: Parameters<typeof client.orgs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgsOrgIDQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}', params] as const
}

export function getOrgsOrgIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgIDQueryKey>
  >({
    queryKey: getOrgsOrgIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgsOrgID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgsOrgIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgsOrgID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgsOrgIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOrgsOrgIDMutationKey() {
  return ['orgs', '/orgs/{orgID}', 'DELETE'] as const
}

export function getDeleteOrgsOrgIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orgs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.orgs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.orgs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgsOrgIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.orgs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.orgs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgsOrgIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchOrgsOrgIDMutationKey() {
  return ['orgs', '/orgs/{orgID}', 'PATCH'] as const
}

export function getPatchOrgsOrgIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orgs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.orgs>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgsOrgIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orgs>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.orgs>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgsOrgIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgsOrgIDSecretsQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}/secrets', params] as const
}

export function getOrgsOrgIDSecretsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgIDSecretsQueryKey>
  >({
    queryKey: getOrgsOrgIDSecretsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .secrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgsOrgIDSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgsOrgIDSecretsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgsOrgIDSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgsOrgIDSecretsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchOrgsOrgIDSecretsMutationKey() {
  return ['orgs', '/orgs/{orgID}/secrets', 'PATCH'] as const
}

export function getPatchOrgsOrgIDSecretsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgsOrgIDSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).secrets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgsOrgIDSecrets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.orgs>['secrets']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchOrgsOrgIDSecretsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgsOrgIDMembersQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}/members', params] as const
}

export function getOrgsOrgIDMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgIDMembersQueryKey>
  >({
    queryKey: getOrgsOrgIDMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgsOrgIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgsOrgIDMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgsOrgIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgsOrgIDMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrgsOrgIDMembersMutationKey() {
  return ['orgs', '/orgs/{orgID}/members', 'POST'] as const
}

export function getPostOrgsOrgIDMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsOrgIDMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgsOrgIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orgs>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orgs>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgsOrgIDMembersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrgsOrgIDMembersUserIDMutationKey() {
  return ['orgs', '/orgs/{orgID}/members/{userID}', 'DELETE'] as const
}

export function getDeleteOrgsOrgIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgsOrgIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgsOrgIDMembersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['members']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgsOrgIDMembersUserIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getOrgsOrgIDOwnersQueryKey(params: Parameters<typeof client.orgs>[0]) {
  return ['orgs', '/orgs/{orgID}/owners', params] as const
}

export function getOrgsOrgIDOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgsOrgIDOwnersQueryKey>
  >({
    queryKey: getOrgsOrgIDOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .orgs(params)
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrgsOrgIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrgsOrgIDOwnersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrgsOrgIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgsOrgIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrgsOrgIDOwnersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrgsOrgIDOwnersMutationKey() {
  return ['orgs', '/orgs/{orgID}/owners', 'POST'] as const
}

export function getPostOrgsOrgIDOwnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsOrgIDOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgsOrgIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orgs>['owners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgsOrgIDOwnersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrgsOrgIDOwnersUserIDMutationKey() {
  return ['orgs', '/orgs/{orgID}/owners/{userID}', 'DELETE'] as const
}

export function getDeleteOrgsOrgIDOwnersUserIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgsOrgIDOwnersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).owners(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgsOrgIDOwnersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['owners']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgsOrgIDOwnersUserIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostOrgsOrgIDSecretsDeleteMutationKey() {
  return ['orgs', '/orgs/{orgID}/secrets/delete', 'POST'] as const
}

export function getPostOrgsOrgIDSecretsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.orgs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrgsOrgIDSecretsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).secrets.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrgsOrgIDSecretsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.orgs>['secrets']['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrgsOrgIDSecretsDeleteMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteOrgsOrgIDSecretsSecretIDMutationKey() {
  return ['orgs', '/orgs/{orgID}/secrets/{secretID}', 'DELETE'] as const
}

export function getDeleteOrgsOrgIDSecretsSecretIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['secrets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgsOrgIDSecretsSecretIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orgs(params).secrets(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgsOrgIDSecretsSecretID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.orgs>[0],
  params2: Parameters<ReturnType<typeof client.orgs>['secrets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.orgs>['secrets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrgsOrgIDSecretsSecretIDMutationOptions<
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

export function getResourcesQueryKey() {
  return ['resources', '/resources'] as const
}

export function getResourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.resources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResourcesQueryKey>
  >({
    queryKey: getResourcesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStacksQueryKey(options: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function getStacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(options: Parameters<typeof client.stacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStacksQueryKey>
  >({
    queryKey: getStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stacks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStacksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStacksMutationKey() {
  return ['stacks', '/stacks', 'POST'] as const
}

export function getPostStacksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stacks.post>[0]
      options?: Parameters<typeof client.stacks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacks<
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.stacks.post>[0]
          options?: Parameters<typeof client.stacks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStacksStackIdQueryKey(params: Parameters<typeof client.stacks>[0]) {
  return ['stacks', '/stacks/{stack_id}', params] as const
}

export function getStacksStackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: Parameters<ReturnType<typeof client.stacks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStacksStackIdQueryKey>
  >({
    queryKey: getStacksStackIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stacks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStacksStackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStacksStackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStacksStackIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStacksStackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStacksStackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStacksStackIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteStacksStackIdMutationKey() {
  return ['stacks', '/stacks/{stack_id}', 'DELETE'] as const
}

export function getDeleteStacksStackIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStacksStackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stacks>['delete']>[0]
          options: Parameters<ReturnType<typeof client.stacks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteStacksStackIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchStacksStackIdMutationKey() {
  return ['stacks', '/stacks/{stack_id}', 'PATCH'] as const
}

export function getPatchStacksStackIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stacks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStacksStackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.stacks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.stacks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStacksStackIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStacksStackIdUninstallMutationKey() {
  return ['stacks', '/stacks/{stack_id}/uninstall', 'POST'] as const
}

export function getPostStacksStackIdUninstallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stacks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[0]
      options?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStacksStackIdUninstallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stacks(params).uninstall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStacksStackIdUninstall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stacks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stacks>['uninstall']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[0]
          options?: Parameters<ReturnType<typeof client.stacks>['uninstall']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStacksStackIdUninstallMutationOptions<TError, TOnMutateResult>(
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

export function getPostTemplatesApplyMutationKey() {
  return ['templates', '/templates/apply', 'POST'] as const
}

export function getPostTemplatesApplyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.apply.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.apply.post>[0]
      options?: Parameters<typeof client.templates.apply.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesApply<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.apply.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.templates.apply.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.templates.apply.post>[0]
          options?: Parameters<typeof client.templates.apply.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesApplyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTemplatesExportMutationKey() {
  return ['templates', '/templates/export', 'POST'] as const
}

export function getPostTemplatesExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.export.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.export.post>[0]
      options?: Parameters<typeof client.templates.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTemplatesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.templates.export.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.templates.export.post>[0]
          options?: Parameters<typeof client.templates.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTemplatesExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIDRunsQueryKey(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{taskID}/runs', params, keyArgs] as const
}

export function getTasksTaskIDRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDRunsQueryKey>
  >({
    queryKey: getTasksTaskIDRunsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIDRunsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIDRunsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksTaskIDRunsMutationKey() {
  return ['tasks', '/tasks/{taskID}/runs', 'POST'] as const
}

export function getPostTasksTaskIDRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIDRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIDRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIDRunsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIDRunsRunIDQueryKey(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
) {
  return ['tasks', '/tasks/{taskID}/runs/{runID}', params, params2] as const
}

export function getTasksTaskIDRunsRunIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDRunsRunIDQueryKey>
  >({
    queryKey: getTasksTaskIDRunsRunIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .runs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDRunsRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDRunsRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIDRunsRunIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDRunsRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDRunsRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIDRunsRunIDQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTasksTaskIDRunsRunIDMutationKey() {
  return ['tasks', '/tasks/{taskID}/runs/{runID}', 'DELETE'] as const
}

export function getDeleteTasksTaskIDRunsRunIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIDRunsRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).runs(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskIDRunsRunID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIDRunsRunIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostTasksTaskIDRunsRunIDRetryMutationKey() {
  return ['tasks', '/tasks/{taskID}/runs/{runID}/retry', 'POST'] as const
}

export function getPostTasksTaskIDRunsRunIDRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIDRunsRunIDRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).runs(params2).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIDRunsRunIDRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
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
  const mutationDefaults = getPostTasksTaskIDRunsRunIDRetryMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getTasksTaskIDLogsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/logs', params] as const
}

export function getTasksTaskIDLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDLogsQueryKey>
  >({
    queryKey: getTasksTaskIDLogsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIDLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIDLogsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTasksTaskIDRunsRunIDLogsQueryKey(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
) {
  return ['tasks', '/tasks/{taskID}/runs/{runID}/logs', params, params2] as const
}

export function getTasksTaskIDRunsRunIDLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDRunsRunIDLogsQueryKey>
  >({
    queryKey: getTasksTaskIDRunsRunIDLogsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .runs(params2)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDRunsRunIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDRunsRunIDLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTasksTaskIDRunsRunIDLogsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDRunsRunIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDRunsRunIDLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTasksTaskIDRunsRunIDLogsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTasksTaskIDLabelsQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/labels', params] as const
}

export function getTasksTaskIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDLabelsQueryKey>
  >({
    queryKey: getTasksTaskIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIDLabelsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIDLabelsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksTaskIDLabelsMutationKey() {
  return ['tasks', '/tasks/{taskID}/labels', 'POST'] as const
}

export function getPostTasksTaskIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIDLabelsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTasksTaskIDLabelsLabelIDMutationKey() {
  return ['tasks', '/tasks/{taskID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteTasksTaskIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskIDLabelsLabelID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['labels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIDLabelsLabelIDMutationOptions<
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

export function getFlagsQueryKey() {
  return ['flags', '/flags'] as const
}

export function getFlagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flags.get>>['error'], null>,
>(options?: Parameters<typeof client.flags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFlagsQueryKey>
  >({
    queryKey: getFlagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFlags<
  TData = Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFlagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFlags<
  TData = Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFlagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFlagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMePasswordMutationKey() {
  return ['me', '/me/password', 'PUT'] as const
}

export function getPutMePasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.password.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.password.put>[0]
      options?: Parameters<typeof client.me.password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMePassword<
  TError = Exclude<Awaited<ReturnType<typeof client.me.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.me.password.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.me.password.put>[0]
          options?: Parameters<typeof client.me.password.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIDMembersQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/members', params] as const
}

export function getTasksTaskIDMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDMembersQueryKey>
  >({
    queryKey: getTasksTaskIDMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIDMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIDMembersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksTaskIDMembersMutationKey() {
  return ['tasks', '/tasks/{taskID}/members', 'POST'] as const
}

export function getPostTasksTaskIDMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIDMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIDMembersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTasksTaskIDMembersUserIDMutationKey() {
  return ['tasks', '/tasks/{taskID}/members/{userID}', 'DELETE'] as const
}

export function getDeleteTasksTaskIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskIDMembersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIDMembersUserIDMutationOptions<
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

export function getTasksTaskIDOwnersQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}/owners', params] as const
}

export function getTasksTaskIDOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDOwnersQueryKey>
  >({
    queryKey: getTasksTaskIDOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIDOwnersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIDOwnersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksTaskIDOwnersMutationKey() {
  return ['tasks', '/tasks/{taskID}/owners', 'POST'] as const
}

export function getPostTasksTaskIDOwnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksTaskIDOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksTaskIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['owners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksTaskIDOwnersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTasksTaskIDOwnersUserIDMutationKey() {
  return ['tasks', '/tasks/{taskID}/owners/{userID}', 'DELETE'] as const
}

export function getDeleteTasksTaskIDOwnersUserIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIDOwnersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).owners(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskIDOwnersUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  params2: Parameters<ReturnType<typeof client.tasks>['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['owners']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIDOwnersUserIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPutUsersUserIDPasswordMutationKey() {
  return ['users', '/users/{userID}/password', 'PUT'] as const
}

export function getPutUsersUserIDPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersUserIDPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersUserIDPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['password']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['password']['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['password']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersUserIDPasswordMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIDPasswordMutationKey() {
  return ['users', '/users/{userID}/password', 'POST'] as const
}

export function getPostUsersUserIDPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIDPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIDPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIDPasswordMutationOptions<TError, TOnMutateResult>(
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

export function getChecksQueryKey(options: Parameters<typeof client.checks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['checks', '/checks', keyArgs] as const
}

export function getChecksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(options: Parameters<typeof client.checks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksQueryKey>
  >({
    queryKey: getChecksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.checks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChecks<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getChecksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChecks<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChecksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getChecksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChecksMutationKey() {
  return ['checks', '/checks', 'POST'] as const
}

export function getPostChecksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checks.post>[0]
      options?: Parameters<typeof client.checks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChecks<
  TError = Exclude<Awaited<ReturnType<typeof client.checks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.checks.post>[0]
          options?: Parameters<typeof client.checks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChecksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChecksCheckIDQueryKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{checkID}', params] as const
}

export function getChecksCheckIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: Parameters<ReturnType<typeof client.checks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChecksCheckIDQueryKey>
  >({
    queryKey: getChecksCheckIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecksCheckID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecksCheckIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChecksCheckIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChecksCheckID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecksCheckIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChecksCheckIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutChecksCheckIDMutationKey() {
  return ['checks', '/checks/{checkID}', 'PUT'] as const
}

export function getPutChecksCheckIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.checks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChecksCheckIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.checks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChecksCheckIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChecksCheckIDMutationKey() {
  return ['checks', '/checks/{checkID}', 'DELETE'] as const
}

export function getDeleteChecksCheckIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecksCheckIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.checks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.checks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChecksCheckIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchChecksCheckIDMutationKey() {
  return ['checks', '/checks/{checkID}', 'PATCH'] as const
}

export function getPatchChecksCheckIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.checks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchChecksCheckIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.checks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchChecksCheckIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChecksCheckIDLabelsQueryKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{checkID}/labels', params] as const
}

export function getChecksCheckIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: Parameters<ReturnType<typeof client.checks>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecksCheckIDLabelsQueryKey>
  >({
    queryKey: getChecksCheckIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checks(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecksCheckIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecksCheckIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChecksCheckIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChecksCheckIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecksCheckIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChecksCheckIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChecksCheckIDLabelsMutationKey() {
  return ['checks', '/checks/{checkID}/labels', 'POST'] as const
}

export function getPostChecksCheckIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.checks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.checks>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.checks>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChecksCheckIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChecksCheckIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.checks>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.checks>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChecksCheckIDLabelsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteChecksCheckIDLabelsLabelIDMutationKey() {
  return ['checks', '/checks/{checkID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteChecksCheckIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checks>[0],
  params2: Parameters<ReturnType<typeof client.checks>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChecksCheckIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checks(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChecksCheckIDLabelsLabelID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.checks>[0],
  params2: Parameters<ReturnType<typeof client.checks>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChecksCheckIDLabelsLabelIDMutationOptions<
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

export function getNotificationRulesQueryKey(
  options: Parameters<typeof client.notificationRules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notificationRules', '/notificationRules', keyArgs] as const
}

export function getNotificationRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notificationRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.get>>['error'], null>,
>(options: Parameters<typeof client.notificationRules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationRulesQueryKey>
  >({
    queryKey: getNotificationRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notificationRules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.notificationRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notificationRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNotificationRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.notificationRules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.notificationRules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notificationRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNotificationRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotificationRulesMutationKey() {
  return ['notificationRules', '/notificationRules', 'POST'] as const
}

export function getPostNotificationRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notificationRules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notificationRules.post>[0]
      options?: Parameters<typeof client.notificationRules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationRules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationRules<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationRules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.notificationRules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.notificationRules.post>[0]
          options?: Parameters<typeof client.notificationRules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChecksCheckIDQueryQueryKey(params: Parameters<typeof client.checks>[0]) {
  return ['checks', '/checks/{checkID}/query', params] as const
}

export function getChecksCheckIDQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChecksCheckIDQueryQueryKey>
  >({
    queryKey: getChecksCheckIDQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .checks(params)
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChecksCheckIDQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecksCheckIDQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChecksCheckIDQueryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChecksCheckIDQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChecksCheckIDQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChecksCheckIDQueryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNotificationRulesRuleIDQueryKey(
  params: Parameters<typeof client.notificationRules>[0],
) {
  return ['notificationRules', '/notificationRules/{ruleID}', params] as const
}

export function getNotificationRulesRuleIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: Parameters<ReturnType<typeof client.notificationRules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationRulesRuleIDQueryKey>
  >({
    queryKey: getNotificationRulesRuleIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notificationRules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationRulesRuleID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesRuleIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationRules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationRulesRuleIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationRulesRuleID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesRuleIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationRules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationRulesRuleIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNotificationRulesRuleIDMutationKey() {
  return ['notificationRules', '/notificationRules/{ruleID}', 'PUT'] as const
}

export function getPutNotificationRulesRuleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationRules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notificationRules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notificationRules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationRulesRuleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationRules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notificationRules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.notificationRules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationRulesRuleIDMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteNotificationRulesRuleIDMutationKey() {
  return ['notificationRules', '/notificationRules/{ruleID}', 'DELETE'] as const
}

export function getDeleteNotificationRulesRuleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationRules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationRulesRuleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationRules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.notificationRules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationRulesRuleIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchNotificationRulesRuleIDMutationKey() {
  return ['notificationRules', '/notificationRules/{ruleID}', 'PATCH'] as const
}

export function getPatchNotificationRulesRuleIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationRules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notificationRules>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.notificationRules>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationRulesRuleIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationRules(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationRulesRuleID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notificationRules>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.notificationRules>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNotificationRulesRuleIDMutationOptions<TError, TOnMutateResult>(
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

export function getNotificationRulesRuleIDLabelsQueryKey(
  params: Parameters<typeof client.notificationRules>[0],
) {
  return ['notificationRules', '/notificationRules/{ruleID}/labels', params] as const
}

export function getNotificationRulesRuleIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationRulesRuleIDLabelsQueryKey>
  >({
    queryKey: getNotificationRulesRuleIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notificationRules(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationRulesRuleIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesRuleIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationRulesRuleIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationRulesRuleIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesRuleIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationRulesRuleIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNotificationRulesRuleIDLabelsMutationKey() {
  return ['notificationRules', '/notificationRules/{ruleID}/labels', 'POST'] as const
}

export function getPostNotificationRulesRuleIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationRules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationRulesRuleIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationRules(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationRulesRuleIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationRulesRuleIDLabelsMutationOptions<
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

export function getDeleteNotificationRulesRuleIDLabelsLabelIDMutationKey() {
  return ['notificationRules', '/notificationRules/{ruleID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteNotificationRulesRuleIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationRules>[0],
  params2: Parameters<ReturnType<typeof client.notificationRules>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationRulesRuleIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notificationRules(params)
        .labels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationRulesRuleIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationRules>[0],
  params2: Parameters<ReturnType<typeof client.notificationRules>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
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
  const mutationDefaults = getDeleteNotificationRulesRuleIDLabelsLabelIDMutationOptions<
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

export function getNotificationRulesRuleIDQueryQueryKey(
  params: Parameters<typeof client.notificationRules>[0],
) {
  return ['notificationRules', '/notificationRules/{ruleID}/query', params] as const
}

export function getNotificationRulesRuleIDQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: Parameters<ReturnType<typeof client.notificationRules>['query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationRulesRuleIDQueryQueryKey>
  >({
    queryKey: getNotificationRulesRuleIDQueryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notificationRules(params)
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationRulesRuleIDQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesRuleIDQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationRules>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationRulesRuleIDQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationRulesRuleIDQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationRules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationRulesRuleIDQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationRules>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationRulesRuleIDQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNotificationEndpointsQueryKey(
  options: Parameters<typeof client.notificationEndpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notificationEndpoints', '/notificationEndpoints', keyArgs] as const
}

export function getNotificationEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.get>>['error'], null>,
>(options: Parameters<typeof client.notificationEndpoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.notificationEndpoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationEndpointsQueryKey>
  >({
    queryKey: getNotificationEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notificationEndpoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notificationEndpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNotificationEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notificationEndpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNotificationEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNotificationEndpointsMutationKey() {
  return ['notificationEndpoints', '/notificationEndpoints', 'POST'] as const
}

export function getPostNotificationEndpointsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.notificationEndpoints.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.notificationEndpoints.post>[0]
      options?: Parameters<typeof client.notificationEndpoints.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationEndpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.notificationEndpoints.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notificationEndpoints.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.notificationEndpoints.post>[0]
          options?: Parameters<typeof client.notificationEndpoints.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationEndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationEndpointsEndpointIDQueryKey(
  params: Parameters<typeof client.notificationEndpoints>[0],
) {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', params] as const
}

export function getNotificationEndpointsEndpointIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: Parameters<ReturnType<typeof client.notificationEndpoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationEndpointsEndpointIDQueryKey>
  >({
    queryKey: getNotificationEndpointsEndpointIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notificationEndpoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationEndpointsEndpointID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationEndpointsEndpointIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationEndpointsEndpointIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationEndpointsEndpointID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationEndpointsEndpointIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationEndpointsEndpointIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNotificationEndpointsEndpointIDMutationKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', 'PUT'] as const
}

export function getPutNotificationEndpointsEndpointIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationEndpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationEndpointsEndpointIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationEndpoints(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[0]
          options?: Parameters<ReturnType<typeof client.notificationEndpoints>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationEndpointsEndpointIDMutationOptions<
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

export function getDeleteNotificationEndpointsEndpointIDMutationKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', 'DELETE'] as const
}

export function getDeleteNotificationEndpointsEndpointIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationEndpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationEndpointsEndpointIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationEndpoints(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.notificationEndpoints>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNotificationEndpointsEndpointIDMutationOptions<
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

export function getPatchNotificationEndpointsEndpointIDMutationKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', 'PATCH'] as const
}

export function getPatchNotificationEndpointsEndpointIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationEndpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNotificationEndpointsEndpointIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationEndpoints(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNotificationEndpointsEndpointID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.notificationEndpoints>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNotificationEndpointsEndpointIDMutationOptions<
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

export function getNotificationEndpointsEndpointIDLabelsQueryKey(
  params: Parameters<typeof client.notificationEndpoints>[0],
) {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}/labels', params] as const
}

export function getNotificationEndpointsEndpointIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationEndpointsEndpointIDLabelsQueryKey>
  >({
    queryKey: getNotificationEndpointsEndpointIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .notificationEndpoints(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationEndpointsEndpointIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationEndpointsEndpointIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNotificationEndpointsEndpointIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNotificationEndpointsEndpointIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationEndpointsEndpointIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNotificationEndpointsEndpointIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNotificationEndpointsEndpointIDLabelsMutationKey() {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}/labels', 'POST'] as const
}

export function getPostNotificationEndpointsEndpointIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.notificationEndpoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationEndpointsEndpointIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notificationEndpoints(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationEndpointsEndpointIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationEndpointsEndpointIDLabelsMutationOptions<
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

export function getDeleteNotificationEndpointsEndpointIDLabelsLabelIDMutationKey() {
  return [
    'notificationEndpoints',
    '/notificationEndpoints/{endpointID}/labels/{labelID}',
    'DELETE',
  ] as const
}

export function getDeleteNotificationEndpointsEndpointIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  params2: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationEndpointsEndpointIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .notificationEndpoints(params)
        .labels(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationEndpointsEndpointIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.notificationEndpoints>[0],
  params2: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']>['delete']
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
  const mutationDefaults = getDeleteNotificationEndpointsEndpointIDLabelsLabelIDMutationOptions<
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

export function getAuthorizationsQueryKey(
  options?: Parameters<typeof client.authorizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['authorizations', '/authorizations', keyArgs] as const
}

export function getAuthorizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.get>>['error'], null>,
>(options?: Parameters<typeof client.authorizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizationsQueryKey>
  >({
    queryKey: getAuthorizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authorizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAuthorizations<
  TData = Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authorizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAuthorizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAuthorizations<
  TData = Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authorizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAuthorizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAuthorizationsMutationKey() {
  return ['authorizations', '/authorizations', 'POST'] as const
}

export function getPostAuthorizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorizations.post>[0]
      options?: Parameters<typeof client.authorizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAuthorizations<
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.authorizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.authorizations.post>[0]
          options?: Parameters<typeof client.authorizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAuthorizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAuthorizationsAuthIDQueryKey(
  params: Parameters<typeof client.authorizations>[0],
) {
  return ['authorizations', '/authorizations/{authID}', params] as const
}

export function getAuthorizationsAuthIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: Parameters<ReturnType<typeof client.authorizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAuthorizationsAuthIDQueryKey>
  >({
    queryKey: getAuthorizationsAuthIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .authorizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAuthorizationsAuthID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizationsAuthIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authorizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAuthorizationsAuthIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAuthorizationsAuthID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAuthorizationsAuthIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.authorizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAuthorizationsAuthIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAuthorizationsAuthIDMutationKey() {
  return ['authorizations', '/authorizations/{authID}', 'DELETE'] as const
}

export function getDeleteAuthorizationsAuthIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.authorizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.authorizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAuthorizationsAuthIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAuthorizationsAuthID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.authorizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.authorizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAuthorizationsAuthIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAuthorizationsAuthIDMutationKey() {
  return ['authorizations', '/authorizations/{authID}', 'PATCH'] as const
}

export function getPatchAuthorizationsAuthIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.authorizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.authorizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAuthorizationsAuthIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAuthorizationsAuthID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.authorizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.authorizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.authorizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAuthorizationsAuthIDMutationOptions<TError, TOnMutateResult>(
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

export function getDebugPprofAllQueryKey(
  options?: Parameters<typeof client.debug.pprof.all.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/all', keyArgs] as const
}

export function getDebugPprofAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.all.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofAllQueryKey>
  >({
    queryKey: getDebugPprofAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofAll<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofAll<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofAllocsQueryKey(
  options?: Parameters<typeof client.debug.pprof.allocs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/allocs', keyArgs] as const
}

export function getDebugPprofAllocsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.allocs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofAllocsQueryKey>
  >({
    queryKey: getDebugPprofAllocsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.allocs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofAllocs<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofAllocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.allocs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofAllocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofAllocs<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofAllocsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.allocs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofAllocsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofBlockQueryKey(
  options?: Parameters<typeof client.debug.pprof.block.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/block', keyArgs] as const
}

export function getDebugPprofBlockQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.block.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.block.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.block.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofBlockQueryKey>
  >({
    queryKey: getDebugPprofBlockQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.block.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofBlock<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.block.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.block.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofBlockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.block.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofBlockQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofBlock<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.block.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.block.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.block.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofBlockQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.block.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofBlockQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofCmdlineQueryKey() {
  return ['debug', '/debug/pprof/cmdline'] as const
}

export function getDebugPprofCmdlineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.cmdline.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofCmdlineQueryKey>
  >({
    queryKey: getDebugPprofCmdlineQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.cmdline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofCmdline<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofCmdlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.cmdline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofCmdlineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofCmdline<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofCmdlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.cmdline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofCmdlineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofGoroutineQueryKey(
  options?: Parameters<typeof client.debug.pprof.goroutine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/goroutine', keyArgs] as const
}

export function getDebugPprofGoroutineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.goroutine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofGoroutineQueryKey>
  >({
    queryKey: getDebugPprofGoroutineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.goroutine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofGoroutine<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofGoroutineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.goroutine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofGoroutineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofGoroutine<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofGoroutineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.goroutine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofGoroutineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofHeapQueryKey(
  options?: Parameters<typeof client.debug.pprof.heap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/heap', keyArgs] as const
}

export function getDebugPprofHeapQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.heap.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofHeapQueryKey>
  >({
    queryKey: getDebugPprofHeapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.heap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofHeap<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofHeapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.heap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofHeapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofHeap<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofHeapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.heap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofHeapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofMutexQueryKey(
  options?: Parameters<typeof client.debug.pprof.mutex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/mutex', keyArgs] as const
}

export function getDebugPprofMutexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.mutex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofMutexQueryKey>
  >({
    queryKey: getDebugPprofMutexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.mutex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofMutex<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofMutexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.mutex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofMutexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofMutex<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofMutexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.mutex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofMutexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofProfileQueryKey(
  options?: Parameters<typeof client.debug.pprof.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/profile', keyArgs] as const
}

export function getDebugPprofProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofProfileQueryKey>
  >({
    queryKey: getDebugPprofProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofProfile<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.profile.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofProfileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofThreadcreateQueryKey(
  options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/threadcreate', keyArgs] as const
}

export function getDebugPprofThreadcreateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofThreadcreateQueryKey>
  >({
    queryKey: getDebugPprofThreadcreateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.threadcreate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofThreadcreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofThreadcreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofThreadcreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofThreadcreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofThreadcreateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofThreadcreateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDebugPprofTraceQueryKey(
  options?: Parameters<typeof client.debug.pprof.trace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/trace', keyArgs] as const
}

export function getDebugPprofTraceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.trace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>['error'], null>,
>(options?: Parameters<typeof client.debug.pprof.trace.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDebugPprofTraceQueryKey>
  >({
    queryKey: getDebugPprofTraceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.debug.pprof.trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDebugPprofTrace<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.trace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofTraceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.trace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDebugPprofTraceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDebugPprofTrace<
  TData = Extract<
    Awaited<ReturnType<typeof client.debug.pprof.trace.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.debug.pprof.trace.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDebugPprofTraceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.trace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDebugPprofTraceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReadyQueryKey>
  >({
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersUserIDQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userID}', params] as const
}

export function getUsersUserIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersUserIDQueryKey>
  >({
    queryKey: getUsersUserIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersUserIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersUserIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersUserIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUserIDMutationKey() {
  return ['users', '/users/{userID}', 'DELETE'] as const
}

export function getDeleteUsersUserIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchUsersUserIDMutationKey() {
  return ['users', '/users/{userID}', 'PATCH'] as const
}

export function getPatchUsersUserIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUsersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUsersUserIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSetupQueryKey() {
  return ['setup', '/setup'] as const
}

export function getSetupQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.get>>['error'], null>,
>(options?: Parameters<typeof client.setup.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetupQueryKey>
  >({
    queryKey: getSetupQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSetup<
  TData = Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSetupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSetup<
  TData = Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSetupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSetupMutationKey() {
  return ['setup', '/setup', 'POST'] as const
}

export function getPostSetupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.setup.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.setup.post>[0]
      options?: Parameters<typeof client.setup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.setup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetup<
  TError = Exclude<Awaited<ReturnType<typeof client.setup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.setup.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.setup.post>[0]
          options?: Parameters<typeof client.setup.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSetupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVariablesQueryKey(options?: Parameters<typeof client.variables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['variables', '/variables', keyArgs] as const
}

export function getVariablesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(options?: Parameters<typeof client.variables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVariablesQueryKey>
  >({
    queryKey: getVariablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.variables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVariables<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVariables<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVariablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVariablesMutationKey() {
  return ['variables', '/variables', 'POST'] as const
}

export function getPostVariablesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.variables.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.variables.post>[0]
      options?: Parameters<typeof client.variables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVariables<
  TError = Exclude<Awaited<ReturnType<typeof client.variables.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.variables.post>[0]
          options?: Parameters<typeof client.variables.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVariablesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVariablesVariableIDQueryKey(params: Parameters<typeof client.variables>[0]) {
  return ['variables', '/variables/{variableID}', params] as const
}

export function getVariablesVariableIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: Parameters<ReturnType<typeof client.variables>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVariablesVariableIDQueryKey>
  >({
    queryKey: getVariablesVariableIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .variables(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVariablesVariableID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesVariableIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVariablesVariableIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVariablesVariableID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVariablesVariableIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.variables>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVariablesVariableIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVariablesVariableIDMutationKey() {
  return ['variables', '/variables/{variableID}', 'PUT'] as const
}

export function getPutVariablesVariableIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.variables>['put']>[0]
      options?: Parameters<ReturnType<typeof client.variables>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVariablesVariableIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVariablesVariableID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.variables>['put']>[0]
          options?: Parameters<ReturnType<typeof client.variables>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVariablesVariableIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVariablesVariableIDMutationKey() {
  return ['variables', '/variables/{variableID}', 'DELETE'] as const
}

export function getDeleteVariablesVariableIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.variables>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.variables>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVariablesVariableIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVariablesVariableID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.variables>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.variables>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVariablesVariableIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchVariablesVariableIDMutationKey() {
  return ['variables', '/variables/{variableID}', 'PATCH'] as const
}

export function getPatchVariablesVariableIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.variables>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.variables>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.variables>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVariablesVariableIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.variables(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVariablesVariableID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.variables>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.variables>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.variables>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.variables>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVariablesVariableIDMutationOptions<TError, TOnMutateResult>(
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

export function getSourcesQueryKey(options?: Parameters<typeof client.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources', keyArgs] as const
}

export function getSourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(options?: Parameters<typeof client.sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesQueryKey>
  >({
    queryKey: getSourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSourcesMutationKey() {
  return ['sources', '/sources', 'POST'] as const
}

export function getPostSourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sources.post>[0]
      options?: Parameters<typeof client.sources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSources<
  TError = Exclude<Awaited<ReturnType<typeof client.sources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sources.post>[0]
          options?: Parameters<typeof client.sources.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSourcesSourceIDQueryKey(params: Parameters<typeof client.sources>[0]) {
  return ['sources', '/sources/{sourceID}', params] as const
}

export function getSourcesSourceIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesSourceIDQueryKey>
  >({
    queryKey: getSourcesSourceIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourcesSourceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesSourceIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSourcesSourceIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSourcesSourceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesSourceIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSourcesSourceIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSourcesSourceIDMutationKey() {
  return ['sources', '/sources/{sourceID}', 'DELETE'] as const
}

export function getDeleteSourcesSourceIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSourcesSourceIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sources>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSourcesSourceIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSourcesSourceIDMutationKey() {
  return ['sources', '/sources/{sourceID}', 'PATCH'] as const
}

export function getPatchSourcesSourceIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sources>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sources>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSourcesSourceIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sources(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sources>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.sources>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSourcesSourceIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSourcesSourceIDHealthQueryKey(params: Parameters<typeof client.sources>[0]) {
  return ['sources', '/sources/{sourceID}/health', params] as const
}

export function getSourcesSourceIDHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['health']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesSourceIDHealthQueryKey>
  >({
    queryKey: getSourcesSourceIDHealthQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .health.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourcesSourceIDHealth<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesSourceIDHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['health']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourcesSourceIDHealthQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourcesSourceIDHealth<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesSourceIDHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['health']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourcesSourceIDHealthQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSourcesSourceIDBucketsQueryKey(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{sourceID}/buckets', params, keyArgs] as const
}

export function getSourcesSourceIDBucketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSourcesSourceIDBucketsQueryKey>
  >({
    queryKey: getSourcesSourceIDBucketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sources(params)
        .buckets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSourcesSourceIDBuckets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesSourceIDBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSourcesSourceIDBucketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSourcesSourceIDBuckets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSourcesSourceIDBucketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSourcesSourceIDBucketsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScrapersQueryKey(options?: Parameters<typeof client.scrapers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scrapers', '/scrapers', keyArgs] as const
}

export function getScrapersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.get>>['error'], null>,
>(options?: Parameters<typeof client.scrapers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScrapersQueryKey>
  >({
    queryKey: getScrapersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scrapers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScrapers<
  TData = Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scrapers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScrapersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScrapers<
  TData = Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scrapers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScrapersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScrapersMutationKey() {
  return ['scrapers', '/scrapers', 'POST'] as const
}

export function getPostScrapersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrapers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrapers.post>[0]
      options?: Parameters<typeof client.scrapers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrapersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrapers<
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scrapers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scrapers.post>[0]
          options?: Parameters<typeof client.scrapers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrapersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScrapersScraperTargetIDQueryKey(params: Parameters<typeof client.scrapers>[0]) {
  return ['scrapers', '/scrapers/{scraperTargetID}', params] as const
}

export function getScrapersScraperTargetIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: Parameters<ReturnType<typeof client.scrapers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScrapersScraperTargetIDQueryKey>
  >({
    queryKey: getScrapersScraperTargetIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scrapers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScrapersScraperTargetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScrapersScraperTargetIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScrapersScraperTargetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScrapersScraperTargetIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteScrapersScraperTargetIDMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}', 'DELETE'] as const
}

export function getDeleteScrapersScraperTargetIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scrapers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scrapers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scrapers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScrapersScraperTargetIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScrapersScraperTargetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scrapers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scrapers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScrapersScraperTargetIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchScrapersScraperTargetIDMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}', 'PATCH'] as const
}

export function getPatchScrapersScraperTargetIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scrapers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scrapers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.scrapers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScrapersScraperTargetIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScrapersScraperTargetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scrapers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.scrapers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchScrapersScraperTargetIDMutationOptions<TError, TOnMutateResult>(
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

export function getScrapersScraperTargetIDLabelsQueryKey(
  params: Parameters<typeof client.scrapers>[0],
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels', params] as const
}

export function getScrapersScraperTargetIDLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: Parameters<ReturnType<typeof client.scrapers>['labels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScrapersScraperTargetIDLabelsQueryKey>
  >({
    queryKey: getScrapersScraperTargetIDLabelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scrapers(params)
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScrapersScraperTargetIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScrapersScraperTargetIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScrapersScraperTargetIDLabels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScrapersScraperTargetIDLabelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScrapersScraperTargetIDLabelsMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels', 'POST'] as const
}

export function getPostScrapersScraperTargetIDLabelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scrapers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrapersScraperTargetIDLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).labels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrapersScraperTargetIDLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scrapers>['labels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrapersScraperTargetIDLabelsMutationOptions<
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

export function getDeleteScrapersScraperTargetIDLabelsLabelIDMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteScrapersScraperTargetIDLabelsLabelIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['labels']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScrapersScraperTargetIDLabelsLabelIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).labels(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScrapersScraperTargetIDLabelsLabelID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['labels']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scrapers>['labels']>['delete']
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
  const mutationDefaults = getDeleteScrapersScraperTargetIDLabelsLabelIDMutationOptions<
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

export function getScrapersScraperTargetIDMembersQueryKey(
  params: Parameters<typeof client.scrapers>[0],
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/members', params] as const
}

export function getScrapersScraperTargetIDMembersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: Parameters<ReturnType<typeof client.scrapers>['members']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScrapersScraperTargetIDMembersQueryKey>
  >({
    queryKey: getScrapersScraperTargetIDMembersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scrapers(params)
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScrapersScraperTargetIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScrapersScraperTargetIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScrapersScraperTargetIDMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScrapersScraperTargetIDMembersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScrapersScraperTargetIDMembersMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/members', 'POST'] as const
}

export function getPostScrapersScraperTargetIDMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scrapers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrapersScraperTargetIDMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrapersScraperTargetIDMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scrapers>['members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrapersScraperTargetIDMembersMutationOptions<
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

export function getDeleteScrapersScraperTargetIDMembersUserIDMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/members/{userID}', 'DELETE'] as const
}

export function getDeleteScrapersScraperTargetIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScrapersScraperTargetIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).members(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScrapersScraperTargetIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']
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
  const mutationDefaults = getDeleteScrapersScraperTargetIDMembersUserIDMutationOptions<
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

export function getScrapersScraperTargetIDOwnersQueryKey(
  params: Parameters<typeof client.scrapers>[0],
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners', params] as const
}

export function getScrapersScraperTargetIDOwnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: Parameters<ReturnType<typeof client.scrapers>['owners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScrapersScraperTargetIDOwnersQueryKey>
  >({
    queryKey: getScrapersScraperTargetIDOwnersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scrapers(params)
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScrapersScraperTargetIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScrapersScraperTargetIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScrapersScraperTargetIDOwners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScrapersScraperTargetIDOwnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scrapers>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScrapersScraperTargetIDOwnersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostScrapersScraperTargetIDOwnersMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners', 'POST'] as const
}

export function getPostScrapersScraperTargetIDOwnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scrapers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrapersScraperTargetIDOwnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).owners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrapersScraperTargetIDOwners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.scrapers>['owners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrapersScraperTargetIDOwnersMutationOptions<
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

export function getDeleteScrapersScraperTargetIDOwnersUserIDMutationKey() {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners/{userID}', 'DELETE'] as const
}

export function getDeleteScrapersScraperTargetIDOwnersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['owners']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScrapersScraperTargetIDOwnersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrapers(params).owners(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScrapersScraperTargetIDOwnersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scrapers>[0],
  params2: Parameters<ReturnType<typeof client.scrapers>['owners']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.scrapers>['owners']>['delete']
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
  const mutationDefaults = getDeleteScrapersScraperTargetIDOwnersUserIDMutationOptions<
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

export function getBackupKvQueryKey() {
  return ['backup', '/backup/kv'] as const
}

export function getBackupKvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.kv.get>>['error'], null>,
>(options?: Parameters<typeof client.backup.kv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupKvQueryKey>
  >({
    queryKey: getBackupKvQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup.kv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupKv<
  TData = Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.kv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupKvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.kv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupKvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupKv<
  TData = Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.kv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupKvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.kv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupKvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupMetadataQueryKey() {
  return ['backup', '/backup/metadata'] as const
}

export function getBackupMetadataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.metadata.get>>['error'], null>,
>(options?: Parameters<typeof client.backup.metadata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupMetadataQueryKey>
  >({
    queryKey: getBackupMetadataQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackupMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupMetadataQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupShardsShardIDQueryKey(
  params: Parameters<typeof client.backup.shards>[0],
  options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/shards/{shardID}', params, keyArgs] as const
}

export function getBackupShardsShardIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.shards>[0],
  options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBackupShardsShardIDQueryKey>
  >({
    queryKey: getBackupShardsShardIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backup
        .shards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupShardsShardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.shards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupShardsShardIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBackupShardsShardIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBackupShardsShardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.backup.shards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupShardsShardIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBackupShardsShardIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRestoreKvMutationKey() {
  return ['restore', '/restore/kv', 'POST'] as const
}

export function getPostRestoreKvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.kv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restore.kv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restore.kv.post>[0]
      options?: Parameters<typeof client.restore.kv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreKvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restore.kv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestoreKv<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.kv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.restore.kv.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.restore.kv.post>[0]
          options?: Parameters<typeof client.restore.kv.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestoreKvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRestoreSqlMutationKey() {
  return ['restore', '/restore/sql', 'POST'] as const
}

export function getPostRestoreSqlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.sql.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.restore.sql.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.restore.sql.post>[0]
      options?: Parameters<typeof client.restore.sql.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreSqlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restore.sql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestoreSql<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.sql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.restore.sql.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.restore.sql.post>[0]
          options?: Parameters<typeof client.restore.sql.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestoreSqlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRestoreBucketBucketIDMutationKey() {
  return ['restore', '/restore/bucket/{bucketID}', 'POST'] as const
}

export function getPostRestoreBucketBucketIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restore.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restore.bucket>['post']>[0]
      options?: Parameters<ReturnType<typeof client.restore.bucket>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreBucketBucketIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restore.bucket(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestoreBucketBucketID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restore.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.restore.bucket>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.restore.bucket>['post']>[0]
          options?: Parameters<ReturnType<typeof client.restore.bucket>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestoreBucketBucketIDMutationOptions<TError, TOnMutateResult>(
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

export function getPostRestoreBucketMetadataMutationKey() {
  return ['restore', '/restore/bucketMetadata', 'POST'] as const
}

export function getPostRestoreBucketMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.restore.bucketMetadata.post>[0]
      options?: Parameters<typeof client.restore.bucketMetadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreBucketMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restore.bucketMetadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestoreBucketMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.restore.bucketMetadata.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.restore.bucketMetadata.post>[0]
          options?: Parameters<typeof client.restore.bucketMetadata.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestoreBucketMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRestoreShardsShardIDMutationKey() {
  return ['restore', '/restore/shards/{shardID}', 'POST'] as const
}

export function getPostRestoreShardsShardIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.restore.shards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.restore.shards>['post']>[0]
      options?: Parameters<ReturnType<typeof client.restore.shards>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRestoreShardsShardIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.restore.shards(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRestoreShardsShardID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.restore.shards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.restore.shards>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.restore.shards>['post']>[0]
          options?: Parameters<ReturnType<typeof client.restore.shards>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRestoreShardsShardIDMutationOptions<TError, TOnMutateResult>(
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

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRemotesQueryKey(options: Parameters<typeof client.remotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['remotes', '/remotes', keyArgs] as const
}

export function getRemotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.get>>['error'], null>,
>(options: Parameters<typeof client.remotes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemotesQueryKey>
  >({
    queryKey: getRemotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.remotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRemotes<
  TData = Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRemotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.remotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRemotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRemotes<
  TData = Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRemotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.remotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRemotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRemotesMutationKey() {
  return ['remotes', '/remotes', 'POST'] as const
}

export function getPostRemotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.remotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.remotes.post>[0]
      options?: Parameters<typeof client.remotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRemotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRemotes<
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.remotes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.remotes.post>[0]
          options?: Parameters<typeof client.remotes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRemotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRemotesRemoteIDQueryKey(params: Parameters<typeof client.remotes>[0]) {
  return ['remotes', '/remotes/{remoteID}', params] as const
}

export function getRemotesRemoteIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: Parameters<ReturnType<typeof client.remotes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRemotesRemoteIDQueryKey>
  >({
    queryKey: getRemotesRemoteIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .remotes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRemotesRemoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemotesRemoteIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRemotesRemoteIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRemotesRemoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRemotesRemoteIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRemotesRemoteIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRemotesRemoteIDMutationKey() {
  return ['remotes', '/remotes/{remoteID}', 'DELETE'] as const
}

export function getDeleteRemotesRemoteIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.remotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.remotes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.remotes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRemotesRemoteIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remotes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.remotes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.remotes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRemotesRemoteIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchRemotesRemoteIDMutationKey() {
  return ['remotes', '/remotes/{remoteID}', 'PATCH'] as const
}

export function getPatchRemotesRemoteIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.remotes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.remotes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.remotes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRemotesRemoteIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.remotes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.remotes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.remotes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.remotes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRemotesRemoteIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReplicationsQueryKey(options: Parameters<typeof client.replications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['replications', '/replications', keyArgs] as const
}

export function getReplicationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replications.get>>['error'], null>,
>(options: Parameters<typeof client.replications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReplicationsQueryKey>
  >({
    queryKey: getReplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.replications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReplications<
  TData = Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getReplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReplications<
  TData = Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getReplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReplicationsMutationKey() {
  return ['replications', '/replications', 'POST'] as const
}

export function getPostReplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.replications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.replications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.replications.post>[0]
      options?: Parameters<typeof client.replications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.replications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReplications<
  TError = Exclude<Awaited<ReturnType<typeof client.replications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.replications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.replications.post>[0]
          options?: Parameters<typeof client.replications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReplicationsReplicationIDQueryKey(
  params: Parameters<typeof client.replications>[0],
) {
  return ['replications', '/replications/{replicationID}', params] as const
}

export function getReplicationsReplicationIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: Parameters<ReturnType<typeof client.replications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReplicationsReplicationIDQueryKey>
  >({
    queryKey: getReplicationsReplicationIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .replications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReplicationsReplicationID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReplicationsReplicationIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.replications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReplicationsReplicationIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReplicationsReplicationID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReplicationsReplicationIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.replications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReplicationsReplicationIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteReplicationsReplicationIDMutationKey() {
  return ['replications', '/replications/{replicationID}', 'DELETE'] as const
}

export function getDeleteReplicationsReplicationIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.replications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.replications>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.replications>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReplicationsReplicationIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.replications(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReplicationsReplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.replications>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.replications>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.replications>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteReplicationsReplicationIDMutationOptions<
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

export function getPatchReplicationsReplicationIDMutationKey() {
  return ['replications', '/replications/{replicationID}', 'PATCH'] as const
}

export function getPatchReplicationsReplicationIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.replications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.replications>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.replications>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchReplicationsReplicationIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.replications(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReplicationsReplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.replications>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.replications>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.replications>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchReplicationsReplicationIDMutationOptions<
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

export function getPostReplicationsReplicationIDValidateMutationKey() {
  return ['replications', '/replications/{replicationID}/validate', 'POST'] as const
}

export function getPostReplicationsReplicationIDValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.replications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReplicationsReplicationIDValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.replications(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReplicationsReplicationIDValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.replications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.replications>['validate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.replications>['validate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReplicationsReplicationIDValidateMutationOptions<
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

export function getDashboardsQueryKey(options?: Parameters<typeof client.dashboards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards', '/dashboards', keyArgs] as const
}

export function getDashboardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(options?: Parameters<typeof client.dashboards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDashboardsQueryKey>
  >({
    queryKey: getDashboardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dashboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDashboards<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDashboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDashboards<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDashboardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDashboardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDashboardsMutationKey() {
  return ['dashboards', '/dashboards', 'POST'] as const
}

export function getPostDashboardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboards.post>[0]
      options?: Parameters<typeof client.dashboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboards<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.dashboards.post>[0]
          options?: Parameters<typeof client.dashboards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDashboardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksQueryKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function getTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksQueryKey>
  >({
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTasksMutationKey() {
  return ['tasks', '/tasks', 'POST'] as const
}

export function getPostTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tasks.post>[0]
      options?: Parameters<typeof client.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tasks.post>[0]
          options?: Parameters<typeof client.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskIDQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskID}', params] as const
}

export function getTasksTaskIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTasksTaskIDQueryKey>
  >({
    queryKey: getTasksTaskIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTasksTaskIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteTasksTaskIDMutationKey() {
  return ['tasks', '/tasks/{taskID}', 'DELETE'] as const
}

export function getDeleteTasksTaskIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksTaskIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tasks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksTaskIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchTasksTaskIDMutationKey() {
  return ['tasks', '/tasks/{taskID}', 'PATCH'] as const
}

export function getPatchTasksTaskIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tasks>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTasksTaskIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tasks>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tasks>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTasksTaskIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
