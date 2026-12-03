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
  return ['__api__'] as const
}

export function getHeartbeatKey() {
  return ['__heartbeat__'] as const
}

export function getLbheartbeatKey() {
  return ['__lbheartbeat__'] as const
}

export function getUserDataKey() {
  return ['__user_data__'] as const
}

export function getVersionKey() {
  return ['__version__'] as const
}

export function getBatchKey() {
  return ['batch'] as const
}

export function getBucketsKey() {
  return ['buckets'] as const
}

export function getContributeJsonKey() {
  return ['contribute.json'] as const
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

export function getApiQueryKey() {
  return ['__api__', '/__api__'] as const
}

export function getApiQueryOptions(options?: Parameters<typeof client.__api__.get>[0]) {
  return {
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__api__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApi<
  TData = Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__api__.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
          ReturnType<typeof getApiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__api__.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__api__.get({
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
  return ['__heartbeat__', '/__heartbeat__'] as const
}

export function getHeartbeatQueryOptions(options?: Parameters<typeof client.__heartbeat__.get>[0]) {
  return {
    queryKey: getHeartbeatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__heartbeat__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__heartbeat__.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
          ReturnType<typeof getHeartbeatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__heartbeat__.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHeartbeatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__heartbeat__.get({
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

export function getLbheartbeatQueryKey() {
  return ['__lbheartbeat__', '/__lbheartbeat__'] as const
}

export function getLbheartbeatQueryOptions(
  options?: Parameters<typeof client.__lbheartbeat__.get>[0],
) {
  return {
    queryKey: getLbheartbeatQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__lbheartbeat__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLbheartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
          ReturnType<typeof getLbheartbeatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__lbheartbeat__.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLbheartbeatQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__lbheartbeat__.get({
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

export function getVersionQueryKey() {
  return ['__version__', '/__version__'] as const
}

export function getVersionQueryOptions(options?: Parameters<typeof client.__version__.get>[0]) {
  return {
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.__version__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersion<
  TData = Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__version__.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__version__.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.__version__.get({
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

export function getPostBatchMutationKey() {
  return ['batch', '/batch', 'POST'] as const
}

export function getPostBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.batch.post>[0]
      options?: Parameters<typeof client.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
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

export function getBucketsMonitorCollectionsChangesRecordsQueryKey(
  options?: Parameters<typeof client.buckets.monitor.collections.changes.records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/monitor/collections/changes/records', keyArgs] as const
}

export function getBucketsMonitorCollectionsChangesRecordsQueryOptions(
  options?: Parameters<typeof client.buckets.monitor.collections.changes.records.get>[0],
) {
  return {
    queryKey: getBucketsMonitorCollectionsChangesRecordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.buckets.monitor.collections.changes.records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsMonitorCollectionsChangesRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsMonitorCollectionsChangesRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckets.monitor.collections.changes.records.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBucketsMonitorCollectionsChangesRecordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.buckets.monitor.collections.changes.records.get({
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

export function getBucketsBidCollectionsCidChangesetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bid}/collections/{cid}/changeset',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBucketsBidCollectionsCidChangesetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBucketsBidCollectionsCidChangesetQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections(toValue(params2))
        .changeset.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBidCollectionsCidChangeset<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBidCollectionsCidChangesetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBucketsBidCollectionsCidChangesetQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .collections(toValue(params2))
          .changeset.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBucketsBucketIdCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{bucket_id}/collections', toValue(params), keyArgs] as const
}

export function getBucketsBucketIdCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIdCollectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIdCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIdCollectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{collection_id}/records',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections(toValue(params2))
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketIdCollectionsCollectionIdRecords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .collections(toValue(params2))
          .records.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{collection_id}/records/{id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections(toValue(params2))
        .records(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketIdCollectionsCollectionIdRecordsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
                >['get']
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
                  ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .collections(toValue(params2))
          .records(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationKey() {
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    'POST',
  ] as const
}

export function getPostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
          >['attachment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections(toValue(params2))
        .records(toValue(params3))
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
                >['attachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
              >['attachment']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
              >['attachment']['post']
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
  const mutationDefaults =
    getPostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationKey() {
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{collection_id}/records/{id}/attachment',
    'DELETE',
  ] as const
}

export function getDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
          >['attachment']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections(toValue(params2))
        .records(toValue(params3))
        .attachment.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
        >['attachment']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
                >['attachment']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
              >['attachment']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
              >['attachment']['delete']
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
  const mutationDefaults =
    getDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBucketsBucketIdCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBucketsBucketIdCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIdCollectionsIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .collections(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketIdCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['collections']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIdCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBucketsBucketIdCollectionsIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .collections(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBucketsBucketIdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{bucket_id}/groups', toValue(params), keyArgs] as const
}

export function getBucketsBucketIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIdGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBucketsBucketIdGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bucket_id}/groups/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getBucketsBucketIdGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsBucketIdGroupsIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsBucketIdGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.buckets>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketsBucketIdGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBucketsBucketIdGroupsIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .buckets(toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBucketsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{id}', toValue(params), keyArgs] as const
}

export function getBucketsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.buckets>[0]>,
  options?: Parameters<ReturnType<typeof client.buckets>['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .buckets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBucketsId<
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
          ReturnType<typeof getBucketsIdQueryKey>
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
      queryKey: computed(() => getBucketsIdQueryKey(params, clientOptions)),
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

export function getContributeJsonQueryKey() {
  return ['contribute.json', '/contribute.json'] as const
}

export function getContributeJsonQueryOptions(
  options?: Parameters<(typeof client)['contribute.json']['get']>[0],
) {
  return {
    queryKey: getContributeJsonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['contribute.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContributeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['contribute.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContributeJsonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['contribute.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContributeJsonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['contribute.json'].get({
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
