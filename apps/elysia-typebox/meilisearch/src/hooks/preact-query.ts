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

export function getBatchesKey() {
  return ['batches'] as const
}

export function getDumpsKey() {
  return ['dumps'] as const
}

export function getExperimentalFeaturesKey() {
  return ['experimental-features'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getIndexesKey() {
  return ['indexes'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getMultiSearchKey() {
  return ['multi-search'] as const
}

export function getNetworkKey() {
  return ['network'] as const
}

export function getSnapshotsKey() {
  return ['snapshots'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getSwapIndexesKey() {
  return ['swap-indexes'] as const
}

export function getTasksKey() {
  return ['tasks'] as const
}

export function getVersionKey() {
  return ['version'] as const
}

export function getBatchesQueryKey(options?: Parameters<typeof client.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batches', '/batches', keyArgs] as const
}

export function getBatchesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(options?: Parameters<typeof client.batches.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchesQueryKey>
  >({
    queryKey: getBatchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.batches.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBatches<
  TData = Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBatches<
  TData = Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.batches.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBatchesBatchUidQueryKey(params: Parameters<typeof client.batches>[0]) {
  return ['batches', '/batches/{batchUid}', params] as const
}

export function getBatchesBatchUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: Parameters<ReturnType<typeof client.batches>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchesBatchUidQueryKey>
  >({
    queryKey: getBatchesBatchUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .batches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBatchesBatchUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBatchesBatchUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBatchesBatchUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBatchesBatchUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBatchesBatchUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBatchesBatchUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDumpsMutationKey() {
  return ['dumps', '/dumps', 'POST'] as const
}

export function getPostDumpsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dumps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dumps.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dumps.post>[0]
      options?: Parameters<typeof client.dumps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDumpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dumps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDumps<
  TError = Exclude<Awaited<ReturnType<typeof client.dumps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.dumps.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.dumps.post>[0]
          options?: Parameters<typeof client.dumps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDumpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getExperimentalFeaturesQueryKey() {
  return ['experimental-features', '/experimental-features'] as const
}

export function getExperimentalFeaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['experimental-features']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getExperimentalFeaturesQueryKey>
  >({
    queryKey: getExperimentalFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['experimental-features'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useExperimentalFeatures<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExperimentalFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['experimental-features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getExperimentalFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseExperimentalFeatures<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getExperimentalFeaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['experimental-features']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getExperimentalFeaturesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchExperimentalFeaturesMutationKey() {
  return ['experimental-features', '/experimental-features', 'PATCH'] as const
}

export function getPatchExperimentalFeaturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['experimental-features']['patch']>[0]
      options?: Parameters<(typeof client)['experimental-features']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchExperimentalFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['experimental-features'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchExperimentalFeatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['experimental-features']['patch']>[0]
          options?: Parameters<(typeof client)['experimental-features']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchExperimentalFeaturesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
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

export function getIndexesQueryKey(options?: Parameters<typeof client.indexes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes', keyArgs] as const
}

export function getIndexesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesQueryKey>
  >({
    queryKey: getIndexesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesMutationKey() {
  return ['indexes', '/indexes', 'POST'] as const
}

export function getPostIndexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.post>[0]
      options?: Parameters<typeof client.indexes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.post>[0]
          options?: Parameters<typeof client.indexes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesIndexUidQueryKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}', params] as const
}

export function getIndexesIndexUidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidQueryKey>
  >({
    queryKey: getIndexesIndexUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesIndexUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesIndexUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidMutationKey() {
  return ['indexes', '/indexes/{indexUid}', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesIndexUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesIndexUidMutationKey() {
  return ['indexes', '/indexes/{indexUid}', 'PATCH'] as const
}

export function getPatchIndexesIndexUidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesIndexUidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndexesIndexUidDeleteBatchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/delete-batch', 'POST'] as const
}

export function getPostIndexesIndexUidDeleteBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidDeleteBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params)['delete-batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidDeleteBatchMutationOptions<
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

export function getIndexesIndexUidDocumentsQueryKey(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{indexUid}/documents', params, keyArgs] as const
}

export function getIndexesIndexUidDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidDocumentsQueryKey>
  >({
    queryKey: getIndexesIndexUidDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidDocumentsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents', 'PUT'] as const
}

export function getPutIndexesIndexUidDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[0]
      options: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[0]
          options: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesIndexUidDocumentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostIndexesIndexUidDocumentsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents', 'POST'] as const
}

export function getPostIndexesIndexUidDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[0]
      options: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[0]
          options: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidDocumentsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteIndexesIndexUidDocumentsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesIndexUidDocumentsMutationOptions<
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

export function getPostIndexesIndexUidDocumentsDeleteMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents/delete', 'POST'] as const
}

export function getPostIndexesIndexUidDocumentsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidDocumentsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidDocumentsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidDocumentsDeleteMutationOptions<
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

export function getPostIndexesIndexUidDocumentsEditMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents/edit', 'POST'] as const
}

export function getPostIndexesIndexUidDocumentsEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidDocumentsEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents.edit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidDocumentsEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidDocumentsEditMutationOptions<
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

export function getPostIndexesIndexUidDocumentsFetchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents/fetch', 'POST'] as const
}

export function getPostIndexesIndexUidDocumentsFetchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidDocumentsFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents.fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidDocumentsFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidDocumentsFetchMutationOptions<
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

export function getIndexesIndexUidDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'indexes',
    '/indexes/{indexUid}/documents/{documentId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getIndexesIndexUidDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidDocumentsDocumentIdQueryKey>
  >({
    queryKey: getIndexesIndexUidDocumentsDocumentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidDocumentsDocumentIdMutationKey() {
  return ['indexes', '/indexes/{indexUid}/documents/{documentId}', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).documents(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidDocumentsDocumentIdMutationOptions<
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

export function getPostIndexesIndexUidFacetSearchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/facet-search', 'POST'] as const
}

export function getPostIndexesIndexUidFacetSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidFacetSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params)['facet-search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidFacetSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidFacetSearchMutationOptions<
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

export function getIndexesIndexUidSearchQueryKey(
  params: Parameters<typeof client.indexes>[0],
  options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{indexUid}/search', params, keyArgs] as const
}

export function getIndexesIndexUidSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSearchQueryKey>
  >({
    queryKey: getIndexesIndexUidSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getIndexesIndexUidSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndexesIndexUidSearchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/search', 'POST'] as const
}

export function getPostIndexesIndexUidSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['search']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidSearchMutationOptions<TError, TOnMutateResult>(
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

export function getIndexesIndexUidSettingsQueryKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}/settings', params] as const
}

export function getIndexesIndexUidSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidSettingsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesIndexUidSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchIndexesIndexUidSettingsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings', 'PATCH'] as const
}

export function getPatchIndexesIndexUidSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexUidSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexUidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesIndexUidSettingsMutationOptions<TError, TOnMutateResult>(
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

export function getIndexesIndexUidSettingsChatQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/chat', params] as const
}

export function getIndexesIndexUidSettingsChatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsChatQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsChatQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.chat.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsChatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsChatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsChat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsChatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsChatQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsChatMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/chat', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.chat.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesIndexUidSettingsChatMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsChatMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/chat', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsChatMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.chat.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesIndexUidSettingsChatMutationOptions<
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

export function getIndexesIndexUidSettingsDictionaryQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/dictionary', params] as const
}

export function getIndexesIndexUidSettingsDictionaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsDictionaryQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsDictionaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.dictionary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsDictionary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsDictionaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsDictionaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsDictionary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsDictionaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsDictionaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsDictionaryMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/dictionary', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsDictionaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsDictionaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.dictionary.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsDictionary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['dictionary']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsDictionaryMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsDictionaryMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/dictionary', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsDictionaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsDictionaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.dictionary.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsDictionary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['dictionary']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsDictionaryMutationOptions<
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

export function getIndexesIndexUidSettingsDisplayedAttributesQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/displayed-attributes', params] as const
}

export function getIndexesIndexUidSettingsDisplayedAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsDisplayedAttributesQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsDisplayedAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['displayed-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsDisplayedAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsDisplayedAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsDisplayedAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsDisplayedAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsDisplayedAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsDisplayedAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsDisplayedAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/displayed-attributes', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsDisplayedAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsDisplayedAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['displayed-attributes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsDisplayedAttributesMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsDisplayedAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/displayed-attributes', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsDisplayedAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsDisplayedAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['displayed-attributes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsDisplayedAttributesMutationOptions<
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

export function getIndexesIndexUidSettingsDistinctAttributeQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/distinct-attribute', params] as const
}

export function getIndexesIndexUidSettingsDistinctAttributeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsDistinctAttributeQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsDistinctAttributeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['distinct-attribute'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsDistinctAttribute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsDistinctAttributeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsDistinctAttributeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsDistinctAttribute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsDistinctAttributeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsDistinctAttributeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsDistinctAttributeMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/distinct-attribute', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsDistinctAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsDistinctAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['distinct-attribute'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsDistinctAttributeMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsDistinctAttributeMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/distinct-attribute', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsDistinctAttributeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsDistinctAttributeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['distinct-attribute'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsDistinctAttributeMutationOptions<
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

export function getIndexesIndexUidSettingsEmbeddersQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/embedders', params] as const
}

export function getIndexesIndexUidSettingsEmbeddersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsEmbeddersQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsEmbeddersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.embedders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsEmbedders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsEmbeddersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsEmbeddersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsEmbedders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsEmbeddersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsEmbeddersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidSettingsEmbeddersMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/embedders', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsEmbeddersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsEmbeddersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.embedders.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsEmbedders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['embedders']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsEmbeddersMutationOptions<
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

export function getPatchIndexesIndexUidSettingsEmbeddersMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/embedders', 'PATCH'] as const
}

export function getPatchIndexesIndexUidSettingsEmbeddersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexUidSettingsEmbeddersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.embedders.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexUidSettingsEmbedders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['embedders']['patch']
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
  const mutationDefaults = getPatchIndexesIndexUidSettingsEmbeddersMutationOptions<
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

export function getIndexesIndexUidSettingsFacetSearchQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/facet-search', params] as const
}

export function getIndexesIndexUidSettingsFacetSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsFacetSearchQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsFacetSearchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['facet-search'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsFacetSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsFacetSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsFacetSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsFacetSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsFacetSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsFacetSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsFacetSearchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/facet-search', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsFacetSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsFacetSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['facet-search'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsFacetSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['facet-search']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsFacetSearchMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsFacetSearchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/facet-search', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsFacetSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsFacetSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['facet-search'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsFacetSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsFacetSearchMutationOptions<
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

export function getIndexesIndexUidSettingsFacetingQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/faceting', params] as const
}

export function getIndexesIndexUidSettingsFacetingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsFacetingQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsFacetingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.faceting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsFaceting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsFacetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsFacetingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsFaceting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsFacetingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsFacetingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidSettingsFacetingMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/faceting', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsFacetingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsFacetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.faceting.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsFaceting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['faceting']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsFacetingMutationOptions<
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

export function getPatchIndexesIndexUidSettingsFacetingMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/faceting', 'PATCH'] as const
}

export function getPatchIndexesIndexUidSettingsFacetingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexUidSettingsFacetingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.faceting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexUidSettingsFaceting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['faceting']['patch']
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
  const mutationDefaults = getPatchIndexesIndexUidSettingsFacetingMutationOptions<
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

export function getIndexesIndexUidSettingsFilterableAttributesQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/filterable-attributes', params] as const
}

export function getIndexesIndexUidSettingsFilterableAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsFilterableAttributesQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsFilterableAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['filterable-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsFilterableAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsFilterableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsFilterableAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsFilterableAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsFilterableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsFilterableAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsFilterableAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/filterable-attributes', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsFilterableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsFilterableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['filterable-attributes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsFilterableAttributesMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsFilterableAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/filterable-attributes', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsFilterableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsFilterableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['filterable-attributes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsFilterableAttributesMutationOptions<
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

export function getIndexesIndexUidSettingsLocalizedAttributesQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/localized-attributes', params] as const
}

export function getIndexesIndexUidSettingsLocalizedAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsLocalizedAttributesQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsLocalizedAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['localized-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsLocalizedAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsLocalizedAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsLocalizedAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsLocalizedAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsLocalizedAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsLocalizedAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsLocalizedAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/localized-attributes', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsLocalizedAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsLocalizedAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['localized-attributes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsLocalizedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsLocalizedAttributesMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsLocalizedAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/localized-attributes', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsLocalizedAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsLocalizedAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['localized-attributes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsLocalizedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsLocalizedAttributesMutationOptions<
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

export function getIndexesIndexUidSettingsNonSeparatorTokensQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/non-separator-tokens', params] as const
}

export function getIndexesIndexUidSettingsNonSeparatorTokensQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsNonSeparatorTokensQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsNonSeparatorTokensQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['non-separator-tokens'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsNonSeparatorTokens<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsNonSeparatorTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsNonSeparatorTokensQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsNonSeparatorTokens<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsNonSeparatorTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsNonSeparatorTokensQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsNonSeparatorTokensMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/non-separator-tokens', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsNonSeparatorTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsNonSeparatorTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['non-separator-tokens'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsNonSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsNonSeparatorTokensMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsNonSeparatorTokensMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/non-separator-tokens', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsNonSeparatorTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsNonSeparatorTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['non-separator-tokens'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsNonSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsNonSeparatorTokensMutationOptions<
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

export function getIndexesIndexUidSettingsPaginationQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/pagination', params] as const
}

export function getIndexesIndexUidSettingsPaginationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsPaginationQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsPaginationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.pagination.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsPagination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsPaginationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsPaginationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsPagination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsPaginationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsPaginationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidSettingsPaginationMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/pagination', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsPaginationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsPaginationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.pagination.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsPagination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['pagination']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsPaginationMutationOptions<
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

export function getPatchIndexesIndexUidSettingsPaginationMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/pagination', 'PATCH'] as const
}

export function getPatchIndexesIndexUidSettingsPaginationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexUidSettingsPaginationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.pagination.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexUidSettingsPagination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['pagination']['patch']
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
  const mutationDefaults = getPatchIndexesIndexUidSettingsPaginationMutationOptions<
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

export function getIndexesIndexUidSettingsPrefixSearchQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/prefix-search', params] as const
}

export function getIndexesIndexUidSettingsPrefixSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsPrefixSearchQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsPrefixSearchQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['prefix-search'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsPrefixSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsPrefixSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsPrefixSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsPrefixSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsPrefixSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsPrefixSearchQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsPrefixSearchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/prefix-search', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsPrefixSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsPrefixSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['prefix-search'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsPrefixSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['prefix-search']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsPrefixSearchMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsPrefixSearchMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/prefix-search', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsPrefixSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsPrefixSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['prefix-search'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsPrefixSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsPrefixSearchMutationOptions<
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

export function getIndexesIndexUidSettingsProximityPrecisionQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/proximity-precision', params] as const
}

export function getIndexesIndexUidSettingsProximityPrecisionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsProximityPrecisionQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsProximityPrecisionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['proximity-precision'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsProximityPrecision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsProximityPrecisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsProximityPrecisionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsProximityPrecision<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsProximityPrecisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsProximityPrecisionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsProximityPrecisionMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/proximity-precision', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsProximityPrecisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsProximityPrecisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['proximity-precision'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsProximityPrecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsProximityPrecisionMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsProximityPrecisionMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/proximity-precision', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsProximityPrecisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsProximityPrecisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['proximity-precision'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsProximityPrecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsProximityPrecisionMutationOptions<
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

export function getIndexesIndexUidSettingsRankingRulesQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/ranking-rules', params] as const
}

export function getIndexesIndexUidSettingsRankingRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsRankingRulesQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsRankingRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['ranking-rules'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsRankingRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsRankingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsRankingRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsRankingRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsRankingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsRankingRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsRankingRulesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/ranking-rules', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsRankingRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsRankingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['ranking-rules'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsRankingRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsRankingRulesMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsRankingRulesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/ranking-rules', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsRankingRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsRankingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['ranking-rules'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsRankingRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsRankingRulesMutationOptions<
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

export function getIndexesIndexUidSettingsSearchCutoffMsQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/search-cutoff-ms', params] as const
}

export function getIndexesIndexUidSettingsSearchCutoffMsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsSearchCutoffMsQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsSearchCutoffMsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['search-cutoff-ms'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsSearchCutoffMs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSearchCutoffMsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsSearchCutoffMsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsSearchCutoffMs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSearchCutoffMsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsSearchCutoffMsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsSearchCutoffMsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/search-cutoff-ms', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsSearchCutoffMsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsSearchCutoffMsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['search-cutoff-ms'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsSearchCutoffMs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsSearchCutoffMsMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsSearchCutoffMsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/search-cutoff-ms', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsSearchCutoffMsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsSearchCutoffMsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['search-cutoff-ms'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsSearchCutoffMs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsSearchCutoffMsMutationOptions<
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

export function getIndexesIndexUidSettingsSearchableAttributesQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/searchable-attributes', params] as const
}

export function getIndexesIndexUidSettingsSearchableAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsSearchableAttributesQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsSearchableAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['searchable-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsSearchableAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSearchableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsSearchableAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsSearchableAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSearchableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsSearchableAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsSearchableAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/searchable-attributes', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsSearchableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsSearchableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['searchable-attributes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsSearchableAttributesMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsSearchableAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/searchable-attributes', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsSearchableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsSearchableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['searchable-attributes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsSearchableAttributesMutationOptions<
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

export function getIndexesIndexUidSettingsSeparatorTokensQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/separator-tokens', params] as const
}

export function getIndexesIndexUidSettingsSeparatorTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsSeparatorTokensQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsSeparatorTokensQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['separator-tokens'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsSeparatorTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSeparatorTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsSeparatorTokensQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsSeparatorTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSeparatorTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsSeparatorTokensQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsSeparatorTokensMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/separator-tokens', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsSeparatorTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsSeparatorTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['separator-tokens'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsSeparatorTokensMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsSeparatorTokensMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/separator-tokens', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsSeparatorTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsSeparatorTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['separator-tokens'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsSeparatorTokensMutationOptions<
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

export function getIndexesIndexUidSettingsSortableAttributesQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/sortable-attributes', params] as const
}

export function getIndexesIndexUidSettingsSortableAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<
    ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsSortableAttributesQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsSortableAttributesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['sortable-attributes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsSortableAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSortableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsSortableAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsSortableAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSortableAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsSortableAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsSortableAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/sortable-attributes', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsSortableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsSortableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['sortable-attributes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsSortableAttributesMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsSortableAttributesMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/sortable-attributes', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsSortableAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsSortableAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['sortable-attributes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsSortableAttributesMutationOptions<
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

export function getIndexesIndexUidSettingsStopWordsQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/stop-words', params] as const
}

export function getIndexesIndexUidSettingsStopWordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsStopWordsQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsStopWordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['stop-words'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsStopWords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsStopWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsStopWordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsStopWords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsStopWordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsStopWordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsStopWordsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/stop-words', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsStopWordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsStopWordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings['stop-words'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsStopWords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['stop-words']['put']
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
  const mutationDefaults = getPutIndexesIndexUidSettingsStopWordsMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsStopWordsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/stop-words', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsStopWordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsStopWordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['stop-words'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsStopWords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['stop-words']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsStopWordsMutationOptions<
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

export function getIndexesIndexUidSettingsSynonymsQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/synonyms', params] as const
}

export function getIndexesIndexUidSettingsSynonymsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsSynonymsQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsSynonymsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings.synonyms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsSynonymsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsSynonyms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsSynonymsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsSynonymsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIndexesIndexUidSettingsSynonymsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/synonyms', 'PUT'] as const
}

export function getPutIndexesIndexUidSettingsSynonymsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIndexesIndexUidSettingsSynonymsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.synonyms.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIndexesIndexUidSettingsSynonyms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIndexesIndexUidSettingsSynonymsMutationOptions<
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

export function getDeleteIndexesIndexUidSettingsSynonymsMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/synonyms', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsSynonymsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsSynonymsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).settings.synonyms.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsSynonyms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['synonyms']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsSynonymsMutationOptions<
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

export function getIndexesIndexUidSettingsTypoToleranceQueryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/typo-tolerance', params] as const
}

export function getIndexesIndexUidSettingsTypoToleranceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSettingsTypoToleranceQueryKey>
  >({
    queryKey: getIndexesIndexUidSettingsTypoToleranceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['typo-tolerance'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSettingsTypoTolerance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsTypoToleranceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidSettingsTypoToleranceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSettingsTypoTolerance<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSettingsTypoToleranceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSettingsTypoToleranceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIndexesIndexUidSettingsTypoToleranceMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/typo-tolerance', 'DELETE'] as const
}

export function getDeleteIndexesIndexUidSettingsTypoToleranceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexUidSettingsTypoToleranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['typo-tolerance'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexUidSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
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
  const mutationDefaults = getDeleteIndexesIndexUidSettingsTypoToleranceMutationOptions<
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

export function getPatchIndexesIndexUidSettingsTypoToleranceMutationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/typo-tolerance', 'PATCH'] as const
}

export function getPatchIndexesIndexUidSettingsTypoToleranceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>[0]
      options?: Parameters<
        ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexUidSettingsTypoToleranceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .indexes(params)
        .settings['typo-tolerance'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexUidSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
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
  const mutationDefaults = getPatchIndexesIndexUidSettingsTypoToleranceMutationOptions<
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

export function getIndexesIndexUidSimilarQueryKey(
  params: Parameters<typeof client.indexes>[0],
  options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{indexUid}/similar', params, keyArgs] as const
}

export function getIndexesIndexUidSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidSimilarQueryKey>
  >({
    queryKey: getIndexesIndexUidSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .similar.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getIndexesIndexUidSimilarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidSimilarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndexesIndexUidSimilarMutationKey() {
  return ['indexes', '/indexes/{indexUid}/similar', 'POST'] as const
}

export function getPostIndexesIndexUidSimilarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexUidSimilarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).similar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexUidSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexUidSimilarMutationOptions<TError, TOnMutateResult>(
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

export function getIndexesIndexUidStatsQueryKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}/stats', params] as const
}

export function getIndexesIndexUidStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexUidStatsQueryKey>
  >({
    queryKey: getIndexesIndexUidStatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexUidStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexUidStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexUidStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexUidStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexUidStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getKeysQueryKey(options: Parameters<typeof client.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys', keyArgs] as const
}

export function getKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options: Parameters<typeof client.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysQueryKey>
  >({
    queryKey: getKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostKeysMutationKey() {
  return ['keys', '/keys', 'POST'] as const
}

export function getPostKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.keys.post>[0]
          options?: Parameters<typeof client.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeysUidOrKeyQueryKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{uidOrKey}', params] as const
}

export function getKeysUidOrKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysUidOrKeyQueryKey>
  >({
    queryKey: getKeysUidOrKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeysUidOrKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysUidOrKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeysUidOrKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeysUidOrKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysUidOrKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeysUidOrKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteKeysUidOrKeyMutationKey() {
  return ['keys', '/keys/{uidOrKey}', 'DELETE'] as const
}

export function getDeleteKeysUidOrKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeysUidOrKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeysUidOrKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeysUidOrKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchKeysUidOrKeyMutationKey() {
  return ['keys', '/keys/{uidOrKey}', 'PATCH'] as const
}

export function getPatchKeysUidOrKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchKeysUidOrKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchKeysUidOrKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.keys>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchKeysUidOrKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLogsStderrMutationKey() {
  return ['logs', '/logs/stderr', 'POST'] as const
}

export function getPostLogsStderrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stderr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logs.stderr.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logs.stderr.post>[0]
      options?: Parameters<typeof client.logs.stderr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogsStderrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.stderr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogsStderr<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stderr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logs.stderr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.logs.stderr.post>[0]
          options?: Parameters<typeof client.logs.stderr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogsStderrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLogsStreamMutationKey() {
  return ['logs', '/logs/stream', 'POST'] as const
}

export function getPostLogsStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stream.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logs.stream.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.logs.stream.post>[0]
      options?: Parameters<typeof client.logs.stream.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.stream.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogsStream<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stream.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logs.stream.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.logs.stream.post>[0]
          options?: Parameters<typeof client.logs.stream.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogsStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLogsStreamMutationKey() {
  return ['logs', '/logs/stream', 'DELETE'] as const
}

export function getDeleteLogsStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stream.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.logs.stream.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.logs.stream.delete>[0]
      options?: Parameters<typeof client.logs.stream.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLogsStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.logs.stream.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLogsStream<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stream.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.logs.stream.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.logs.stream.delete>[0]
          options?: Parameters<typeof client.logs.stream.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLogsStreamMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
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

export function getPostMultiSearchMutationKey() {
  return ['multi-search', '/multi-search', 'POST'] as const
}

export function getPostMultiSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multi-search']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['multi-search']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['multi-search']['post']>[0]
      options?: Parameters<(typeof client)['multi-search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMultiSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multi-search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMultiSearch<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multi-search']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multi-search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['multi-search']['post']>[0]
          options?: Parameters<(typeof client)['multi-search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMultiSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkQueryKey() {
  return ['network', '/network'] as const
}

export function getNetworkQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(options?: Parameters<typeof client.network.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkQueryKey>
  >({
    queryKey: getNetworkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.network.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetwork<
  TData = Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.network.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchNetworkMutationKey() {
  return ['network', '/network', 'PATCH'] as const
}

export function getPatchNetworkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.network.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.network.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.network.patch>[0]
      options?: Parameters<typeof client.network.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.network.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetwork<
  TError = Exclude<Awaited<ReturnType<typeof client.network.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.network.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.network.patch>[0]
          options?: Parameters<typeof client.network.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchNetworkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSnapshotsMutationKey() {
  return ['snapshots', '/snapshots', 'POST'] as const
}

export function getPostSnapshotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.snapshots.post>[0]
      options?: Parameters<typeof client.snapshots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.snapshots.post>[0]
          options?: Parameters<typeof client.snapshots.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSnapshotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatsQueryKey() {
  return ['stats', '/stats'] as const
}

export function getStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryKey>
  >({
    queryKey: getStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSwapIndexesMutationKey() {
  return ['swap-indexes', '/swap-indexes', 'POST'] as const
}

export function getPostSwapIndexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['swap-indexes']['post']>[0]
      options?: Parameters<(typeof client)['swap-indexes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSwapIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['swap-indexes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSwapIndexes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['swap-indexes']['post']>[0]
          options?: Parameters<(typeof client)['swap-indexes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSwapIndexesMutationOptions<TError, TOnMutateResult>()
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

export function getDeleteTasksMutationKey() {
  return ['tasks', '/tasks', 'DELETE'] as const
}

export function getDeleteTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tasks.delete>[0]
      options?: Parameters<typeof client.tasks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.tasks.delete>[0]
          options?: Parameters<typeof client.tasks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTasksCancelMutationKey() {
  return ['tasks', '/tasks/cancel', 'POST'] as const
}

export function getPostTasksCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tasks.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.tasks.cancel.post>[0]
      options?: Parameters<typeof client.tasks.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTasksCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tasks.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTasksCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tasks.cancel.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.tasks.cancel.post>[0]
          options?: Parameters<typeof client.tasks.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTasksCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTasksTaskUidQueryKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskUid}', params] as const
}

export function getTasksTaskUidQueryOptions<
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
    ReturnType<typeof getTasksTaskUidQueryKey>
  >({
    queryKey: getTasksTaskUidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTasksTaskUid<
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
        ReturnType<typeof getTasksTaskUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTasksTaskUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTasksTaskUid<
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
        ReturnType<typeof getTasksTaskUidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTasksTaskUidQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVersionQueryKey() {
  return ['version', '/version'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: Parameters<typeof client.version.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVersion<
  TData = Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
