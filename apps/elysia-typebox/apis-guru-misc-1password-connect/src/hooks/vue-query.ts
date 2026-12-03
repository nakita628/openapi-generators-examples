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

export function getActivityKey() {
  return ['activity'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getHeartbeatKey() {
  return ['heartbeat'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getVaultsKey() {
  return ['vaults'] as const
}

export function getActivityQueryKey(options?: Parameters<typeof client.activity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['activity', '/activity', keyArgs] as const
}

export function getActivityQueryOptions(options?: Parameters<typeof client.activity.get>[0]) {
  return {
    queryKey: getActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useActivity<
  TData = Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.activity.get>>, { error: null }>['data'],
          ReturnType<typeof getActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.activity.get({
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

export function getHeartbeatQueryKey() {
  return ['heartbeat', '/heartbeat'] as const
}

export function getHeartbeatQueryOptions(options?: Parameters<typeof client.heartbeat.get>[0]) {
  return {
    queryKey: getHeartbeatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.heartbeat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.heartbeat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.heartbeat.get>>, { error: null }>['data'],
          ReturnType<typeof getHeartbeatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.heartbeat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeartbeatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.heartbeat.get({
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

export function getVaultsQueryKey(options?: Parameters<typeof client.vaults.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vaults', '/vaults', keyArgs] as const
}

export function getVaultsQueryOptions(options?: Parameters<typeof client.vaults.get>[0]) {
  return {
    queryKey: getVaultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVaults<
  TData = Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vaults.get>>, { error: null }>['data'],
          ReturnType<typeof getVaultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVaultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vaults.get({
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

export function getVaultsVaultUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
) {
  return ['vaults', '/vaults/{vaultUuid}', toValue(params)] as const
}

export function getVaultsVaultUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  options?: Parameters<ReturnType<typeof client.vaults>['get']>[0],
) {
  return {
    queryKey: computed(() => getVaultsVaultUuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultsVaultUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vaults>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultsVaultUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vaults>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVaultsVaultUuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vaults(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVaultsVaultUuidItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vaults', '/vaults/{vaultUuid}/items', toValue(params), keyArgs] as const
}

export function getVaultsVaultUuidItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getVaultsVaultUuidItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultsVaultUuidItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultsVaultUuidItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vaults>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVaultsVaultUuidItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vaults(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostVaultsVaultUuidItemsMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items', 'POST'] as const
}

export function getPostVaultsVaultUuidItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vaults>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vaults>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVaultsVaultUuidItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vaults(toValue(params)).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVaultsVaultUuidItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vaults>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.vaults>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.vaults>['items']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVaultsVaultUuidItemsMutationOptions<TError, TOnMutateResult>(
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

export function getVaultsVaultUuidItemsItemUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
) {
  return [
    'vaults',
    '/vaults/{vaultUuid}/items/{itemUuid}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVaultsVaultUuidItemsItemUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getVaultsVaultUuidItemsItemUuidQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultsVaultUuidItemsItemUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultsVaultUuidItemsItemUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVaultsVaultUuidItemsItemUuidQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vaults(toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutVaultsVaultUuidItemsItemUuidMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', 'PUT'] as const
}

export function getPutVaultsVaultUuidItemsItemUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVaultsVaultUuidItemsItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVaultsVaultUuidItemsItemUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVaultsVaultUuidItemsItemUuidMutationOptions<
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

export function getDeleteVaultsVaultUuidItemsItemUuidMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', 'DELETE'] as const
}

export function getDeleteVaultsVaultUuidItemsItemUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVaultsVaultUuidItemsItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVaultsVaultUuidItemsItemUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVaultsVaultUuidItemsItemUuidMutationOptions<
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

export function getPatchVaultsVaultUuidItemsItemUuidMutationKey() {
  return ['vaults', '/vaults/{vaultUuid}/items/{itemUuid}', 'PATCH'] as const
}

export function getPatchVaultsVaultUuidItemsItemUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVaultsVaultUuidItemsItemUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchVaultsVaultUuidItemsItemUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['patch']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchVaultsVaultUuidItemsItemUuidMutationOptions<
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

export function getVaultsVaultUuidItemsItemUuidFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vaults',
    '/vaults/{vaultUuid}/items/{itemUuid}/files',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVaultsVaultUuidItemsItemUuidFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVaultsVaultUuidItemsItemUuidFilesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultsVaultUuidItemsItemUuidFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVaultsVaultUuidItemsItemUuidFilesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vaults(toValue(params))
          .items(toValue(params2))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'vaults',
    '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .files(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultsVaultUuidItemsItemUuidFilesFileUuid<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVaultsVaultUuidItemsItemUuidFilesFileUuidQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vaults(toValue(params))
          .items(toValue(params2))
          .files(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0]
  >,
) {
  return [
    'vaults',
    '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}/content',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vaults(toValue(params))
        .items(toValue(params2))
        .files(toValue(params3))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVaultsVaultUuidItemsItemUuidFilesFileUuidContent<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vaults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.vaults>['items']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.vaults>['items']>['files']
                >['content']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.vaults>['items']>['files']
                >['content']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.vaults>['items']>['files']>['content']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVaultsVaultUuidItemsItemUuidFilesFileUuidContentQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vaults(toValue(params))
          .items(toValue(params2))
          .files(toValue(params3))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
