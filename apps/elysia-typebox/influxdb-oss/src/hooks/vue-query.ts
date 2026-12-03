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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signin.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.signin.post>[0]
            options?: Parameters<typeof client.signin.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.signout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.signout.post>[0]
            options?: Parameters<typeof client.signout.post>[1]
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

export function getDbrpsQueryKey(options?: Parameters<typeof client.dbrps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dbrps', '/dbrps', keyArgs] as const
}

export function getDbrpsQueryOptions(options?: Parameters<typeof client.dbrps.get>[0]) {
  return {
    queryKey: getDbrpsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dbrps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDbrps<
  TData = Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dbrps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dbrps.get>>, { error: null }>['data'],
          ReturnType<typeof getDbrpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dbrps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDbrpsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dbrps.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dbrps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dbrps.post>[0]
            options?: Parameters<typeof client.dbrps.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>,
  options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dbrps', '/dbrps/{dbrpID}', toValue(params), keyArgs] as const
}

export function getDbrpsDbrpIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>,
  options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0],
) {
  return {
    queryKey: computed(() => getDbrpsDbrpIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dbrps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDbrpsDbrpID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dbrps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDbrpsDbrpIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dbrps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDbrpsDbrpIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dbrps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDbrpsDbrpIDMutationKey() {
  return ['dbrps', '/dbrps/{dbrpID}', 'DELETE'] as const
}

export function getDeleteDbrpsDbrpIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>) {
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
      const { data, error } = await client.dbrps(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>) {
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
      const { data, error } = await client.dbrps(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDbrpsDbrpID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dbrps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dbrps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTelegrafPluginsQueryOptions(
  options?: Parameters<typeof client.telegraf.plugins.get>[0],
) {
  return {
    queryKey: getTelegrafPluginsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.telegraf.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTelegrafPlugins<
  TData = Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegraf.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.telegraf.plugins.get>>, { error: null }>['data'],
          ReturnType<typeof getTelegrafPluginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telegraf.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTelegrafPluginsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.telegraf.plugins.get({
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

export function getTelegrafsQueryKey(options?: Parameters<typeof client.telegrafs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['telegrafs', '/telegrafs', keyArgs] as const
}

export function getTelegrafsQueryOptions(options?: Parameters<typeof client.telegrafs.get>[0]) {
  return {
    queryKey: getTelegrafsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.telegrafs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTelegrafs<
  TData = Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.telegrafs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.telegrafs.get>>, { error: null }>['data'],
          ReturnType<typeof getTelegrafsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.telegrafs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTelegrafsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.telegrafs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.telegrafs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.telegrafs.post>[0]
            options?: Parameters<typeof client.telegrafs.post>[1]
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

export function getTelegrafsTelegrafIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
) {
  return ['telegrafs', '/telegrafs/{telegrafID}', toValue(params)] as const
}

export function getTelegrafsTelegrafIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: Parameters<ReturnType<typeof client.telegrafs>['get']>[0],
) {
  return {
    queryKey: computed(() => getTelegrafsTelegrafIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .telegrafs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTelegrafsTelegrafID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelegrafsTelegrafIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTelegrafsTelegrafIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .telegrafs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>) {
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
      const { data, error } = await client.telegrafs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTelegrafsTelegrafID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.telegrafs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>) {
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
      const { data, error } = await client.telegrafs(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/labels', toValue(params)] as const
}

export function getTelegrafsTelegrafIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: Parameters<ReturnType<typeof client.telegrafs>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getTelegrafsTelegrafIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .telegrafs(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelegrafsTelegrafIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTelegrafsTelegrafIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .telegrafs(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>) {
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
      const { data, error } = await client.telegrafs(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.telegrafs>['labels']>[0]>,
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
      const { data, error } = await client
        .telegrafs(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.telegrafs>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['labels']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/members', toValue(params)] as const
}

export function getTelegrafsTelegrafIDMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: Parameters<ReturnType<typeof client.telegrafs>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getTelegrafsTelegrafIDMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .telegrafs(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelegrafsTelegrafIDMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTelegrafsTelegrafIDMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .telegrafs(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>) {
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
      const { data, error } = await client.telegrafs(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.telegrafs>['members']>[0]>,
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
      const { data, error } = await client
        .telegrafs(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.telegrafs>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['members']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
) {
  return ['telegrafs', '/telegrafs/{telegrafID}/owners', toValue(params)] as const
}

export function getTelegrafsTelegrafIDOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: Parameters<ReturnType<typeof client.telegrafs>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getTelegrafsTelegrafIDOwnersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .telegrafs(toValue(params))
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.telegrafs>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTelegrafsTelegrafIDOwnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTelegrafsTelegrafIDOwnersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .telegrafs(toValue(params))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>) {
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
      const { data, error } = await client.telegrafs(toValue(params)).owners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.telegrafs>['owners']>[0]>,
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
      const { data, error } = await client
        .telegrafs(toValue(params))
        .owners(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.telegrafs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.telegrafs>['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.telegrafs>['owners']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
) {
  return ['variables', '/variables/{variableID}/labels', toValue(params)] as const
}

export function getVariablesVariableIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: Parameters<ReturnType<typeof client.variables>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getVariablesVariableIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .variables(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variables>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVariablesVariableIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVariablesVariableIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .variables(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>) {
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
      const { data, error } = await client.variables(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.variables>['labels']>[0]>,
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
      const { data, error } = await client
        .variables(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.variables>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.variables>['labels']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.variables>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.variables>['labels']>['delete']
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.write.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.write.post>[0]
            options: Parameters<typeof client.write.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.delete.post>[0]
            options?: Parameters<typeof client.delete.post>[1]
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

export function getLabelsQueryOptions(options?: Parameters<typeof client.labels.get>[0]) {
  return {
    queryKey: getLabelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabels<
  TData = Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.labels.get>>, { error: null }>['data'],
          ReturnType<typeof getLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLabelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.labels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.labels.post>[0]
            options?: Parameters<typeof client.labels.post>[1]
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

export function getLabelsLabelIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
) {
  return ['labels', '/labels/{labelID}', toValue(params)] as const
}

export function getLabelsLabelIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: Parameters<ReturnType<typeof client.labels>['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsLabelIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .labels(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsLabelID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsLabelIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelsLabelIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .labels(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLabelsLabelIDMutationKey() {
  return ['labels', '/labels/{labelID}', 'DELETE'] as const
}

export function getDeleteLabelsLabelIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>) {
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
      const { data, error } = await client.labels(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>) {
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
      const { data, error } = await client.labels(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLabelsLabelID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboards', '/dashboards/{dashboardID}', toValue(params), keyArgs] as const
}

export function getDashboardsDashboardIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboards>['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardsDashboardIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardsDashboardID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardsDashboardIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDashboardsDashboardIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).cells.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).cells.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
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
      const { data, error } = await client
        .dashboards(toValue(params))
        .cells(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['cells']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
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
      const { data, error } = await client
        .dashboards(toValue(params))
        .cells(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
) {
  return [
    'dashboards',
    '/dashboards/{dashboardID}/cells/{cellID}/view',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDashboardsDashboardIDCellsCellIDViewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardsDashboardIDCellsCellIDViewQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboards(toValue(params))
        .cells(toValue(params2))
        .view.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboards>['cells']>['view']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardsDashboardIDCellsCellIDViewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDashboardsDashboardIDCellsCellIDViewQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboards(toValue(params))
          .cells(toValue(params2))
          .view.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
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
        .dashboards(toValue(params))
        .cells(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['cells']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
) {
  return ['dashboards', '/dashboards/{dashboardID}/labels', toValue(params)] as const
}

export function getDashboardsDashboardIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboards>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardsDashboardIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboards(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardsDashboardIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDashboardsDashboardIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboards(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['labels']>[0]>,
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
      const { data, error } = await client
        .dashboards(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['labels']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
) {
  return ['dashboards', '/dashboards/{dashboardID}/members', toValue(params)] as const
}

export function getDashboardsDashboardIDMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboards>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardsDashboardIDMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboards(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardsDashboardIDMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDashboardsDashboardIDMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboards(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['members']>[0]>,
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
      const { data, error } = await client
        .dashboards(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
) {
  return ['dashboards', '/dashboards/{dashboardID}/owners', toValue(params)] as const
}

export function getDashboardsDashboardIDOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboards>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardsDashboardIDOwnersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboards(toValue(params))
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboards>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardsDashboardIDOwnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDashboardsDashboardIDOwnersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboards(toValue(params))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>) {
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
      const { data, error } = await client.dashboards(toValue(params)).owners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['owners']>[0]>,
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
      const { data, error } = await client
        .dashboards(toValue(params))
        .owners(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.dashboards>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboards>['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dashboards>['owners']>['delete']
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query.ast.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query.ast.post>[0]
            options?: Parameters<typeof client.query.ast.post>[1]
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

export function getQuerySuggestionsQueryOptions(
  options?: Parameters<typeof client.query.suggestions.get>[0],
) {
  return {
    queryKey: getQuerySuggestionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query.suggestions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.query.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.query.suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuerySuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQuerySuggestionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query.suggestions.get({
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

export function getQuerySuggestionsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.query.suggestions>[0]>,
) {
  return ['query', '/query/suggestions/{name}', toValue(params)] as const
}

export function getQuerySuggestionsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.query.suggestions>[0]>,
  options?: Parameters<ReturnType<typeof client.query.suggestions>['get']>[0],
) {
  return {
    queryKey: computed(() => getQuerySuggestionsNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query
        .suggestions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.query.suggestions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query.suggestions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQuerySuggestionsNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getQuerySuggestionsNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query
          .suggestions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query.analyze.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query.analyze.post>[0]
            options?: Parameters<typeof client.query.analyze.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.query.post>[0]
            options?: Parameters<typeof client.query.post>[1]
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

export function getBucketsQueryOptions(options?: Parameters<typeof client.buckets.get>[0]) {
  return {
    queryKey: getBucketsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.buckets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
          ReturnType<typeof getBucketsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBucketsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.buckets.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.buckets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.buckets.post>[0]
            options?: Parameters<typeof client.buckets.post>[1]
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

export function getBucketsBucketIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
) {
  return ['buckets', '/buckets/{bucketID}', toValue(params)] as const
}

export function getBucketsBucketIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteBucketsBucketIDMutationKey() {
  return ['buckets', '/buckets/{bucketID}', 'DELETE'] as const
}

export function getDeleteBucketsBucketIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>) {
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
      const { data, error } = await client.buckets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>) {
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
      const { data, error } = await client.buckets(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBucketsBucketID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBucketsBucketIDLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
) {
  return ['buckets', '/buckets/{bucketID}/labels', toValue(params)] as const
}

export function getBucketsBucketIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>) {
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
      const { data, error } = await client.buckets(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['labels']>[0]>,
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
      const { data, error } = await client
        .buckets(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.buckets>['labels']>['delete']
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

export function getBucketsBucketIDMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
) {
  return ['buckets', '/buckets/{bucketID}/members', toValue(params)] as const
}

export function getBucketsBucketIDMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIDMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIDMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIDMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>) {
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
      const { data, error } = await client.buckets(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['members']>[0]>,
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
      const { data, error } = await client
        .buckets(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBucketsBucketIDOwnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
) {
  return ['buckets', '/buckets/{bucketID}/owners', toValue(params)] as const
}

export function getBucketsBucketIDOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIDOwnersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIDOwnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIDOwnersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>) {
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
      const { data, error } = await client.buckets(toValue(params)).owners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['owners']>[0]>,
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
      const { data, error } = await client
        .buckets(toValue(params))
        .owners(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.buckets>['owners']>['delete']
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

export function getOrgsQueryOptions(options?: Parameters<typeof client.orgs.get>[0]) {
  return {
    queryKey: getOrgsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.orgs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrgs<
  TData = Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.orgs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.orgs.get>>, { error: null }>['data'],
          ReturnType<typeof getOrgsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.orgs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrgsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.orgs.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.orgs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.orgs.post>[0]
            options?: Parameters<typeof client.orgs.post>[1]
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

export function getOrgsOrgIDQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
  return ['orgs', '/orgs/{orgID}', toValue(params)] as const
}

export function getOrgsOrgIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgsOrgID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrgsOrgIDMutationKey() {
  return ['orgs', '/orgs/{orgID}', 'DELETE'] as const
}

export function getDeleteOrgsOrgIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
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
      const { data, error } = await client.orgs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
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
      const { data, error } = await client.orgs(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgsOrgID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.orgs>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrgsOrgIDSecretsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{orgID}/secrets', toValue(params)] as const
}

export function getOrgsOrgIDSecretsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgIDSecretsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .secrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['secrets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgIDSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['secrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgIDSecretsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .secrets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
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
      const { data, error } = await client.orgs(toValue(params)).secrets.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrgsOrgIDMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{orgID}/members', toValue(params)] as const
}

export function getOrgsOrgIDMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgIDMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgIDMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgIDMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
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
      const { data, error } = await client.orgs(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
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
      const { data, error } = await client
        .orgs(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getOrgsOrgIDOwnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
) {
  return ['orgs', '/orgs/{orgID}/owners', toValue(params)] as const
}

export function getOrgsOrgIDOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgsOrgIDOwnersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .orgs(toValue(params))
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.orgs>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgsOrgIDOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.orgs>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgsOrgIDOwnersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .orgs(toValue(params))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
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
      const { data, error } = await client.orgs(toValue(params)).owners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['owners']>[0]>,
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
      const { data, error } = await client
        .orgs(toValue(params))
        .owners(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>) {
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
      const { data, error } = await client.orgs(toValue(params)).secrets.delete.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['secrets']>[0]>,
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
      const { data, error } = await client
        .orgs(toValue(params))
        .secrets(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.orgs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.orgs>['secrets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getResourcesQueryOptions(options?: Parameters<typeof client.resources.get>[0]) {
  return {
    queryKey: getResourcesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useResources<
  TData = Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.resources.get>>, { error: null }>['data'],
          ReturnType<typeof getResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResourcesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.resources.get({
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

export function getStacksQueryKey(options: Parameters<typeof client.stacks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stacks', '/stacks', keyArgs] as const
}

export function getStacksQueryOptions(options: Parameters<typeof client.stacks.get>[0]) {
  return {
    queryKey: getStacksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stacks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStacks<
  TData = Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stacks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stacks.get>>, { error: null }>['data'],
          ReturnType<typeof getStacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.stacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStacksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stacks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stacks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stacks.post>[0]
            options?: Parameters<typeof client.stacks.post>[1]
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

export function getStacksStackIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
) {
  return ['stacks', '/stacks/{stack_id}', toValue(params)] as const
}

export function getStacksStackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: Parameters<ReturnType<typeof client.stacks>['get']>[0],
) {
  return {
    queryKey: computed(() => getStacksStackIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stacks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStacksStackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stacks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStacksStackIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stacks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStacksStackIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stacks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteStacksStackIdMutationKey() {
  return ['stacks', '/stacks/{stack_id}', 'DELETE'] as const
}

export function getDeleteStacksStackIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStacksStackId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stacks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>) {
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
      const { data, error } = await client.stacks(toValue(params)).uninstall.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.stacks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.apply.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.apply.post>[0]
            options?: Parameters<typeof client.templates.apply.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.export.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.export.post>[0]
            options?: Parameters<typeof client.templates.export.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks/{taskID}/runs', toValue(params), keyArgs] as const
}

export function getTasksTaskIDRunsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDRunsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['runs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDRunsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .runs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).runs.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
) {
  return ['tasks', '/tasks/{taskID}/runs/{runID}', toValue(params), toValue(params2)] as const
}

export function getTasksTaskIDRunsRunIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDRunsRunIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .runs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDRunsRunIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDRunsRunIDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .runs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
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
      const { data, error } = await client
        .tasks(toValue(params))
        .runs(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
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
      const { data, error } = await client
        .tasks(toValue(params))
        .runs(toValue(params2))
        .retry.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks>['runs']>['retry']['post']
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

export function getTasksTaskIDLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskID}/logs', toValue(params)] as const
}

export function getTasksTaskIDLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDLogsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDLogsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTasksTaskIDRunsRunIDLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
) {
  return ['tasks', '/tasks/{taskID}/runs/{runID}/logs', toValue(params), toValue(params2)] as const
}

export function getTasksTaskIDRunsRunIDLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDRunsRunIDLogsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .runs(toValue(params2))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['runs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['runs']>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDRunsRunIDLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDRunsRunIDLogsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .runs(toValue(params2))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTasksTaskIDLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskID}/labels', toValue(params)] as const
}

export function getTasksTaskIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDLabelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['labels']>[0]>,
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
      const { data, error } = await client
        .tasks(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getFlagsQueryOptions(options?: Parameters<typeof client.flags.get>[0]) {
  return {
    queryKey: getFlagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.flags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFlags<
  TData = Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.flags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.flags.get>>, { error: null }>['data'],
          ReturnType<typeof getFlagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.flags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFlagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.flags.get({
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

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.password.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.password.put>[0]
            options?: Parameters<typeof client.me.password.put>[1]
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

export function getTasksTaskIDMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskID}/members', toValue(params)] as const
}

export function getTasksTaskIDMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['members']>[0]>,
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
      const { data, error } = await client
        .tasks(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.tasks>['members']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tasks>['members']>['delete']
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

export function getTasksTaskIDOwnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskID}/owners', toValue(params)] as const
}

export function getTasksTaskIDOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDOwnersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDOwnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['owners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDOwnersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).owners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['owners']>[0]>,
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
      const { data, error } = await client
        .tasks(toValue(params))
        .owners(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tasks>['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).password.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).password.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getChecksQueryOptions(options: Parameters<typeof client.checks.get>[0]) {
  return {
    queryKey: getChecksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.checks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChecks<
  TData = Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.checks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.checks.get>>, { error: null }>['data'],
          ReturnType<typeof getChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.checks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChecksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.checks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checks.post>[0]
            options?: Parameters<typeof client.checks.post>[1]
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

export function getChecksCheckIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
) {
  return ['checks', '/checks/{checkID}', toValue(params)] as const
}

export function getChecksCheckIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.checks>['get']>[0],
) {
  return {
    queryKey: computed(() => getChecksCheckIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChecksCheckID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecksCheckIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChecksCheckIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChecksCheckIDMutationKey() {
  return ['checks', '/checks/{checkID}', 'PUT'] as const
}

export function getPutChecksCheckIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>) {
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
      const { data, error } = await client.checks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>) {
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
      const { data, error } = await client.checks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>) {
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
      const { data, error } = await client.checks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchChecksCheckID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.checks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getChecksCheckIDLabelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
) {
  return ['checks', '/checks/{checkID}/labels', toValue(params)] as const
}

export function getChecksCheckIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.checks>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getChecksCheckIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checks(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecksCheckIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChecksCheckIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checks(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>) {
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
      const { data, error } = await client.checks(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checks>['labels']>[0]>,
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
      const { data, error } = await client
        .checks(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.checks>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.checks>['labels']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.checks>['labels']>['delete']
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

export function getNotificationRulesQueryOptions(
  options: Parameters<typeof client.notificationRules.get>[0],
) {
  return {
    queryKey: getNotificationRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notificationRules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notificationRules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notificationRules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notificationRules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notificationRules.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notificationRules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notificationRules.post>[0]
            options?: Parameters<typeof client.notificationRules.post>[1]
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

export function getChecksCheckIDQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
) {
  return ['checks', '/checks/{checkID}/query', toValue(params)] as const
}

export function getChecksCheckIDQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0],
) {
  return {
    queryKey: computed(() => getChecksCheckIDQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .checks(toValue(params))
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.checks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.checks>['query']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChecksCheckIDQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.checks>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChecksCheckIDQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .checks(toValue(params))
          .query.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNotificationRulesRuleIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
) {
  return ['notificationRules', '/notificationRules/{ruleID}', toValue(params)] as const
}

export function getNotificationRulesRuleIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: Parameters<ReturnType<typeof client.notificationRules>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationRulesRuleIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notificationRules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationRules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationRulesRuleIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationRulesRuleIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notificationRules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>) {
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
      const { data, error } = await client.notificationRules(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>) {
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
      const { data, error } = await client.notificationRules(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>) {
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
      const { data, error } = await client.notificationRules(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
) {
  return ['notificationRules', '/notificationRules/{ruleID}/labels', toValue(params)] as const
}

export function getNotificationRulesRuleIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: Parameters<ReturnType<typeof client.notificationRules>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationRulesRuleIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notificationRules(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationRules>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationRulesRuleIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationRulesRuleIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notificationRules(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>) {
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
      const { data, error } = await client
        .notificationRules(toValue(params))
        .labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notificationRules>['labels']>[0]>,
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
        .notificationRules(toValue(params))
        .labels(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.notificationRules>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.notificationRules>['labels']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
) {
  return ['notificationRules', '/notificationRules/{ruleID}/query', toValue(params)] as const
}

export function getNotificationRulesRuleIDQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: Parameters<ReturnType<typeof client.notificationRules>['query']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationRulesRuleIDQueryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notificationRules(toValue(params))
        .query.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationRules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationRules>['query']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationRulesRuleIDQueryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationRulesRuleIDQueryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notificationRules(toValue(params))
          .query.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getNotificationEndpointsQueryOptions(
  options: Parameters<typeof client.notificationEndpoints.get>[0],
) {
  return {
    queryKey: getNotificationEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notificationEndpoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notificationEndpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.notificationEndpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notificationEndpoints.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
) {
  return ['notificationEndpoints', '/notificationEndpoints/{endpointID}', toValue(params)] as const
}

export function getNotificationEndpointsEndpointIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.notificationEndpoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationEndpointsEndpointIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notificationEndpoints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationEndpointsEndpointIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationEndpointsEndpointIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notificationEndpoints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>) {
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
      const { data, error } = await client.notificationEndpoints(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>) {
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
      const { data, error } = await client
        .notificationEndpoints(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>) {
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
      const { data, error } = await client
        .notificationEndpoints(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
) {
  return [
    'notificationEndpoints',
    '/notificationEndpoints/{endpointID}/labels',
    toValue(params),
  ] as const
}

export function getNotificationEndpointsEndpointIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationEndpointsEndpointIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .notificationEndpoints(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationEndpointsEndpointIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNotificationEndpointsEndpointIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .notificationEndpoints(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>) {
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
      const { data, error } = await client
        .notificationEndpoints(toValue(params))
        .labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notificationEndpoints>['labels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.notificationEndpoints>['labels']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.notificationEndpoints>['labels']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.notificationEndpoints>['labels']>[0]
  >,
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
        .notificationEndpoints(toValue(params))
        .labels(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.notificationEndpoints>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.notificationEndpoints>['labels']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getAuthorizationsQueryOptions(
  options?: Parameters<typeof client.authorizations.get>[0],
) {
  return {
    queryKey: getAuthorizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.authorizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAuthorizations<
  TData = Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authorizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.authorizations.get>>, { error: null }>['data'],
          ReturnType<typeof getAuthorizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authorizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAuthorizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.authorizations.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authorizations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.authorizations.post>[0]
            options?: Parameters<typeof client.authorizations.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>,
) {
  return ['authorizations', '/authorizations/{authID}', toValue(params)] as const
}

export function getAuthorizationsAuthIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>,
  options?: Parameters<ReturnType<typeof client.authorizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getAuthorizationsAuthIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .authorizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.authorizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAuthorizationsAuthIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAuthorizationsAuthIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .authorizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>) {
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
      const { data, error } = await client.authorizations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>) {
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
      const { data, error } = await client.authorizations(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.authorizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDebugPprofAllQueryOptions(
  options?: Parameters<typeof client.debug.pprof.all.get>[0],
) {
  return {
    queryKey: getDebugPprofAllQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDebugPprofAll<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.debug.pprof.all.get>>, { error: null }>['data'],
          ReturnType<typeof getDebugPprofAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofAllQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.all.get({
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

export function getDebugPprofAllocsQueryKey(
  options?: Parameters<typeof client.debug.pprof.allocs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/allocs', keyArgs] as const
}

export function getDebugPprofAllocsQueryOptions(
  options?: Parameters<typeof client.debug.pprof.allocs.get>[0],
) {
  return {
    queryKey: getDebugPprofAllocsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.allocs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.allocs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofAllocsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.allocs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofAllocsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.allocs.get({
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

export function getDebugPprofBlockQueryKey(
  options?: Parameters<typeof client.debug.pprof.block.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/block', keyArgs] as const
}

export function getDebugPprofBlockQueryOptions(
  options?: Parameters<typeof client.debug.pprof.block.get>[0],
) {
  return {
    queryKey: getDebugPprofBlockQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.block.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.block.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.block.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofBlockQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.block.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofBlockQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.block.get({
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

export function getDebugPprofCmdlineQueryKey() {
  return ['debug', '/debug/pprof/cmdline'] as const
}

export function getDebugPprofCmdlineQueryOptions(
  options?: Parameters<typeof client.debug.pprof.cmdline.get>[0],
) {
  return {
    queryKey: getDebugPprofCmdlineQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.cmdline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.cmdline.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofCmdlineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.cmdline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofCmdlineQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.cmdline.get({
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

export function getDebugPprofGoroutineQueryKey(
  options?: Parameters<typeof client.debug.pprof.goroutine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/goroutine', keyArgs] as const
}

export function getDebugPprofGoroutineQueryOptions(
  options?: Parameters<typeof client.debug.pprof.goroutine.get>[0],
) {
  return {
    queryKey: getDebugPprofGoroutineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.goroutine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.goroutine.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofGoroutineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.goroutine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofGoroutineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.goroutine.get({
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

export function getDebugPprofHeapQueryKey(
  options?: Parameters<typeof client.debug.pprof.heap.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/heap', keyArgs] as const
}

export function getDebugPprofHeapQueryOptions(
  options?: Parameters<typeof client.debug.pprof.heap.get>[0],
) {
  return {
    queryKey: getDebugPprofHeapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.heap.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDebugPprofHeap<
  TData = Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.debug.pprof.heap.get>>, { error: null }>['data'],
          ReturnType<typeof getDebugPprofHeapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.heap.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofHeapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.heap.get({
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

export function getDebugPprofMutexQueryKey(
  options?: Parameters<typeof client.debug.pprof.mutex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/mutex', keyArgs] as const
}

export function getDebugPprofMutexQueryOptions(
  options?: Parameters<typeof client.debug.pprof.mutex.get>[0],
) {
  return {
    queryKey: getDebugPprofMutexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.mutex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.mutex.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofMutexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.mutex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofMutexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.mutex.get({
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

export function getDebugPprofProfileQueryKey(
  options?: Parameters<typeof client.debug.pprof.profile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/profile', keyArgs] as const
}

export function getDebugPprofProfileQueryOptions(
  options?: Parameters<typeof client.debug.pprof.profile.get>[0],
) {
  return {
    queryKey: getDebugPprofProfileQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.profile.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.profile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofProfileQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.profile.get({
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

export function getDebugPprofThreadcreateQueryKey(
  options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/threadcreate', keyArgs] as const
}

export function getDebugPprofThreadcreateQueryOptions(
  options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0],
) {
  return {
    queryKey: getDebugPprofThreadcreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.threadcreate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.threadcreate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofThreadcreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.threadcreate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofThreadcreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.threadcreate.get({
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

export function getDebugPprofTraceQueryKey(
  options?: Parameters<typeof client.debug.pprof.trace.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['debug', '/debug/pprof/trace', keyArgs] as const
}

export function getDebugPprofTraceQueryOptions(
  options?: Parameters<typeof client.debug.pprof.trace.get>[0],
) {
  return {
    queryKey: getDebugPprofTraceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.debug.pprof.trace.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.trace.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.debug.pprof.trace.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDebugPprofTraceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.debug.pprof.trace.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDebugPprofTraceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.debug.pprof.trace.get({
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions(options?: Parameters<typeof client.metrics.get>[0]) {
  return {
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          ReturnType<typeof getMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetricsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metrics.get({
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

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions(options?: Parameters<typeof client.ready.get>[0]) {
  return {
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ready.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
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

export function getUsersUserIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{userID}', toValue(params)] as const
}

export function getUsersUserIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersUserIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersUserIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersUserIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteUsersUserIDMutationKey() {
  return ['users', '/users/{userID}', 'DELETE'] as const
}

export function getDeleteUsersUserIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUsersUserID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSetupQueryOptions(options?: Parameters<typeof client.setup.get>[0]) {
  return {
    queryKey: getSetupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setup.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetup<
  TData = Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setup.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.setup.get>>, { error: null }>['data'],
          ReturnType<typeof getSetupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.setup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setup.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.setup.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.setup.post>[0]
            options?: Parameters<typeof client.setup.post>[1]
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

export function getVariablesQueryOptions(options?: Parameters<typeof client.variables.get>[0]) {
  return {
    queryKey: getVariablesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.variables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVariables<
  TData = Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.variables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.variables.get>>, { error: null }>['data'],
          ReturnType<typeof getVariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.variables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVariablesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.variables.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.variables.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.variables.post>[0]
            options?: Parameters<typeof client.variables.post>[1]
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

export function getVariablesVariableIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
) {
  return ['variables', '/variables/{variableID}', toValue(params)] as const
}

export function getVariablesVariableIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: Parameters<ReturnType<typeof client.variables>['get']>[0],
) {
  return {
    queryKey: computed(() => getVariablesVariableIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .variables(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVariablesVariableID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.variables>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVariablesVariableIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVariablesVariableIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .variables(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>) {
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
      const { data, error } = await client.variables(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVariablesVariableID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.variables>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>) {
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
      const { data, error } = await client.variables(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>) {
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
      const { data, error } = await client.variables(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.variables>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSourcesQueryOptions(options?: Parameters<typeof client.sources.get>[0]) {
  return {
    queryKey: getSourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSources<
  TData = Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sources.get>>, { error: null }>['data'],
          ReturnType<typeof getSourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sources.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sources.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sources.post>[0]
            options?: Parameters<typeof client.sources.post>[1]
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

export function getSourcesSourceIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
) {
  return ['sources', '/sources/{sourceID}', toValue(params)] as const
}

export function getSourcesSourceIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesSourceIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSourcesSourceID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesSourceIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSourcesSourceIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSourcesSourceIDMutationKey() {
  return ['sources', '/sources/{sourceID}', 'DELETE'] as const
}

export function getDeleteSourcesSourceIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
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
      const { data, error } = await client.sources(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>) {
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
      const { data, error } = await client.sources(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSourcesSourceID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sources>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSourcesSourceIDHealthQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
) {
  return ['sources', '/sources/{sourceID}/health', toValue(params)] as const
}

export function getSourcesSourceIDHealthQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['health']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesSourceIDHealthQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .health.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['health']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesSourceIDHealthQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSourcesSourceIDHealthQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .health.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSourcesSourceIDBucketsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sources', '/sources/{sourceID}/buckets', toValue(params), keyArgs] as const
}

export function getSourcesSourceIDBucketsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: Parameters<ReturnType<typeof client.sources>['buckets']['get']>[0],
) {
  return {
    queryKey: computed(() => getSourcesSourceIDBucketsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sources(toValue(params))
        .buckets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sources>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sources>['buckets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSourcesSourceIDBucketsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSourcesSourceIDBucketsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sources(toValue(params))
          .buckets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScrapersQueryKey(options?: Parameters<typeof client.scrapers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scrapers', '/scrapers', keyArgs] as const
}

export function getScrapersQueryOptions(options?: Parameters<typeof client.scrapers.get>[0]) {
  return {
    queryKey: getScrapersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.scrapers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useScrapers<
  TData = Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scrapers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.scrapers.get>>, { error: null }>['data'],
          ReturnType<typeof getScrapersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scrapers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScrapersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.scrapers.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrapers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrapers.post>[0]
            options?: Parameters<typeof client.scrapers.post>[1]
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

export function getScrapersScraperTargetIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
) {
  return ['scrapers', '/scrapers/{scraperTargetID}', toValue(params)] as const
}

export function getScrapersScraperTargetIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: Parameters<ReturnType<typeof client.scrapers>['get']>[0],
) {
  return {
    queryKey: computed(() => getScrapersScraperTargetIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scrapers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScrapersScraperTargetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrapersScraperTargetIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScrapersScraperTargetIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scrapers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>) {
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
      const { data, error } = await client.scrapers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>) {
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
      const { data, error } = await client.scrapers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScrapersScraperTargetID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scrapers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/labels', toValue(params)] as const
}

export function getScrapersScraperTargetIDLabelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: Parameters<ReturnType<typeof client.scrapers>['labels']['get']>[0],
) {
  return {
    queryKey: computed(() => getScrapersScraperTargetIDLabelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scrapers(toValue(params))
        .labels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['labels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrapersScraperTargetIDLabelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScrapersScraperTargetIDLabelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scrapers(toValue(params))
          .labels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>) {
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
      const { data, error } = await client.scrapers(toValue(params)).labels.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.scrapers>['labels']>[0]>,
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
      const { data, error } = await client
        .scrapers(toValue(params))
        .labels(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.scrapers>['labels']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/members', toValue(params)] as const
}

export function getScrapersScraperTargetIDMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: Parameters<ReturnType<typeof client.scrapers>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getScrapersScraperTargetIDMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scrapers(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrapersScraperTargetIDMembersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScrapersScraperTargetIDMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scrapers(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>) {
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
      const { data, error } = await client.scrapers(toValue(params)).members.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.scrapers>['members']>[0]>,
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
      const { data, error } = await client
        .scrapers(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.scrapers>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.scrapers>['members']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
) {
  return ['scrapers', '/scrapers/{scraperTargetID}/owners', toValue(params)] as const
}

export function getScrapersScraperTargetIDOwnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: Parameters<ReturnType<typeof client.scrapers>['owners']['get']>[0],
) {
  return {
    queryKey: computed(() => getScrapersScraperTargetIDOwnersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .scrapers(toValue(params))
        .owners.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.scrapers>['owners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScrapersScraperTargetIDOwnersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScrapersScraperTargetIDOwnersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .scrapers(toValue(params))
          .owners.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>) {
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
      const { data, error } = await client.scrapers(toValue(params)).owners.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.scrapers>['owners']>[0]>,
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
      const { data, error } = await client
        .scrapers(toValue(params))
        .owners(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.scrapers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.scrapers>['owners']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getBackupKvQueryOptions(options?: Parameters<typeof client.backup.kv.get>[0]) {
  return {
    queryKey: getBackupKvQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backup.kv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBackupKv<
  TData = Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.kv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.backup.kv.get>>, { error: null }>['data'],
          ReturnType<typeof getBackupKvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.kv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBackupKvQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backup.kv.get({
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

export function getBackupMetadataQueryKey() {
  return ['backup', '/backup/metadata'] as const
}

export function getBackupMetadataQueryOptions(
  options?: Parameters<typeof client.backup.metadata.get>[0],
) {
  return {
    queryKey: getBackupMetadataQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backup.metadata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBackupMetadata<
  TData = Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backup.metadata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.backup.metadata.get>>, { error: null }>['data'],
          ReturnType<typeof getBackupMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backup.metadata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBackupMetadataQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backup.metadata.get({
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

export function getBackupShardsShardIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.backup.shards>[0]>,
  options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backup', '/backup/shards/{shardID}', toValue(params), keyArgs] as const
}

export function getBackupShardsShardIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.backup.shards>[0]>,
  options?: Parameters<ReturnType<typeof client.backup.shards>['get']>[0],
) {
  return {
    queryKey: computed(() => getBackupShardsShardIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.backup
        .shards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.backup.shards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backup.shards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBackupShardsShardIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getBackupShardsShardIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.backup
          .shards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restore.kv.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.restore.kv.post>[0]
            options?: Parameters<typeof client.restore.kv.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.restore.sql.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.restore.sql.post>[0]
            options?: Parameters<typeof client.restore.sql.post>[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restore.bucket>[0]>) {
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
      const { data, error } = await client.restore.bucket(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.restore.bucket>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.restore.shards>[0]>) {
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
      const { data, error } = await client.restore.shards(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.restore.shards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getRemotesQueryKey(options: Parameters<typeof client.remotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['remotes', '/remotes', keyArgs] as const
}

export function getRemotesQueryOptions(options: Parameters<typeof client.remotes.get>[0]) {
  return {
    queryKey: getRemotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.remotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRemotes<
  TData = Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.remotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.remotes.get>>, { error: null }>['data'],
          ReturnType<typeof getRemotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.remotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRemotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.remotes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.remotes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.remotes.post>[0]
            options?: Parameters<typeof client.remotes.post>[1]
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

export function getRemotesRemoteIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>,
) {
  return ['remotes', '/remotes/{remoteID}', toValue(params)] as const
}

export function getRemotesRemoteIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>,
  options?: Parameters<ReturnType<typeof client.remotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getRemotesRemoteIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .remotes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRemotesRemoteID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.remotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRemotesRemoteIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.remotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRemotesRemoteIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .remotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRemotesRemoteIDMutationKey() {
  return ['remotes', '/remotes/{remoteID}', 'DELETE'] as const
}

export function getDeleteRemotesRemoteIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>) {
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
      const { data, error } = await client.remotes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>) {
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
      const { data, error } = await client.remotes(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRemotesRemoteID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.remotes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.remotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getReplicationsQueryOptions(
  options: Parameters<typeof client.replications.get>[0],
) {
  return {
    queryKey: getReplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.replications.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReplications<
  TData = Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replications.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.replications.get>>, { error: null }>['data'],
          ReturnType<typeof getReplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.replications.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.replications.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.replications.post>[0]
            options?: Parameters<typeof client.replications.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>,
) {
  return ['replications', '/replications/{replicationID}', toValue(params)] as const
}

export function getReplicationsReplicationIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>,
  options?: Parameters<ReturnType<typeof client.replications>['get']>[0],
) {
  return {
    queryKey: computed(() => getReplicationsReplicationIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .replications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.replications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReplicationsReplicationIDQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReplicationsReplicationIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .replications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>) {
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
      const { data, error } = await client.replications(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>) {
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
      const { data, error } = await client.replications(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>) {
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
      const { data, error } = await client
        .replications(toValue(params))
        .validate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.replications>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getDashboardsQueryOptions(options?: Parameters<typeof client.dashboards.get>[0]) {
  return {
    queryKey: getDashboardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboards<
  TData = Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboards.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboards.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dashboards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dashboards.post>[0]
            options?: Parameters<typeof client.dashboards.post>[1]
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

export function getTasksQueryOptions(options?: Parameters<typeof client.tasks.get>[0]) {
  return {
    queryKey: getTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTasks<
  TData = Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tasks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tasks.post>[0]
            options?: Parameters<typeof client.tasks.post>[1]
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

export function getTasksTaskIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
) {
  return ['tasks', '/tasks/{taskID}', toValue(params)] as const
}

export function getTasksTaskIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getTasksTaskIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTasksTaskID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTasksTaskIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTasksTaskIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTasksTaskIDMutationKey() {
  return ['tasks', '/tasks/{taskID}', 'DELETE'] as const
}

export function getDeleteTasksTaskIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>) {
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
      const { data, error } = await client.tasks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTasksTaskID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
