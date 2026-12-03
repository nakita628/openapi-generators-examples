import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiQueryKey() {
  return ['__api__', '/__api__'] as const
}

export function getApiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__api__.get>>['error'], null>,
>(options?: Parameters<typeof client.__api__.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQueryKey>
  >({
    queryKey: getApiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__api__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApi<
  TData = Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__api__.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.__api__.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__api__.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHeartbeatQueryKey() {
  return ['__heartbeat__', '/__heartbeat__'] as const
}

export function getHeartbeatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__heartbeat__.get>>['error'], null>,
>(options?: Parameters<typeof client.__heartbeat__.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeartbeatQueryKey>
  >({
    queryKey: getHeartbeatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__heartbeat__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHeartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__heartbeat__.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.__heartbeat__.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHeartbeatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__heartbeat__.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHeartbeatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLbheartbeatQueryKey() {
  return ['__lbheartbeat__', '/__lbheartbeat__'] as const
}

export function getLbheartbeatQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>['error'], null>,
>(options?: Parameters<typeof client.__lbheartbeat__.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLbheartbeatQueryKey>
  >({
    queryKey: getLbheartbeatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__lbheartbeat__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLbheartbeat<
  TData = Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.__lbheartbeat__.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLbheartbeatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__lbheartbeat__.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLbheartbeatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getVersionQueryKey() {
  return ['__version__', '/__version__'] as const
}

export function getVersionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__version__.get>>['error'], null>,
>(options?: Parameters<typeof client.__version__.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionQueryKey>
  >({
    queryKey: getVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.__version__.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersion<
  TData = Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.__version__.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.__version__.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.__version__.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.batch.post>[0]
            options?: Parameters<typeof client.batch.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createBuckets<
  TData = Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.buckets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.buckets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBucketsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBucketsMonitorCollectionsChangesRecordsQueryKey(
  options?: Parameters<typeof client.buckets.monitor.collections.changes.records.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/monitor/collections/changes/records', keyArgs] as const
}

export function getBucketsMonitorCollectionsChangesRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.buckets.monitor.collections.changes.records.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsMonitorCollectionsChangesRecordsQueryKey>
  >({
    queryKey: getBucketsMonitorCollectionsChangesRecordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.buckets.monitor.collections.changes.records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsMonitorCollectionsChangesRecords<
  TData = Extract<
    Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.buckets.monitor.collections.changes.records.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsMonitorCollectionsChangesRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.buckets.monitor.collections.changes.records.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsMonitorCollectionsChangesRecordsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBucketsBidCollectionsCidChangesetQueryKey(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bid}/collections/{cid}/changeset',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBucketsBidCollectionsCidChangesetQueryOptions<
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
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBidCollectionsCidChangesetQueryKey>
  >({
    queryKey: getBucketsBidCollectionsCidChangesetQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .collections(params2)
        .changeset.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBidCollectionsCidChangeset<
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
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBucketsBidCollectionsCidChangesetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.buckets>['collections']>['changeset']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getBucketsBidCollectionsCidChangesetQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBucketsBucketIdCollectionsQueryKey(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{bucket_id}/collections', params, keyArgs] as const
}

export function getBucketsBucketIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIdCollectionsQueryKey>
  >({
    queryKey: getBucketsBucketIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBucketIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.buckets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsBucketIdCollectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['collections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsBucketIdCollectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{collection_id}/records',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsQueryOptions<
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
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey>
  >({
    queryKey: getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .collections(params2)
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBucketIdCollectionsCollectionIdRecords<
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
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBucketsBucketIdCollectionsCollectionIdRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.buckets>['collections']>['records']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsBucketIdCollectionsCollectionIdRecordsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'buckets',
    '/buckets/{bucket_id}/collections/{collection_id}/records/{id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryOptions<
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
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey>
  >({
    queryKey: getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .collections(params2)
        .records(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBucketIdCollectionsCollectionIdRecordsId<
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
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsBucketIdCollectionsCollectionIdRecordsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0],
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
        .buckets(params)
        .collections(params2)
        .records(params3)
        .attachment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment<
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
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['records']>[0],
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
        .buckets(params)
        .collections(params2)
        .records(params3)
        .attachment.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachment<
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
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.buckets>['collections']>['records']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBucketsBucketIdCollectionsIdQueryKey(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{bucket_id}/collections/{id}', params, params2, keyArgs] as const
}

export function getBucketsBucketIdCollectionsIdQueryOptions<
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
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIdCollectionsIdQueryKey>
  >({
    queryKey: getBucketsBucketIdCollectionsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .collections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBucketIdCollectionsId<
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
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['collections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsBucketIdCollectionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['collections']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsBucketIdCollectionsIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getBucketsBucketIdGroupsQueryKey(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{bucket_id}/groups', params, keyArgs] as const
}

export function getBucketsBucketIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIdGroupsQueryKey>
  >({
    queryKey: getBucketsBucketIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBucketIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.buckets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsBucketIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsBucketIdGroupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBucketsBucketIdGroupsIdQueryKey(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{bucket_id}/groups/{id}', params, params2, keyArgs] as const
}

export function getBucketsBucketIdGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.buckets>[0],
  params2: Parameters<ReturnType<typeof client.buckets>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBucketsBucketIdGroupsIdQueryKey>
  >({
    queryKey: getBucketsBucketIdGroupsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsBucketIdGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.buckets>[0],
  params2: () => Parameters<ReturnType<typeof client.buckets>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsBucketIdGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.buckets>['groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBucketsBucketIdGroupsIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getBucketsIdQueryKey(
  params: Parameters<typeof client.buckets>[0],
  options?: Parameters<ReturnType<typeof client.buckets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buckets', '/buckets/{id}', params, keyArgs] as const
}

export function getBucketsIdQueryOptions<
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
    ReturnType<typeof getBucketsIdQueryKey>
  >({
    queryKey: getBucketsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .buckets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBucketsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.buckets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.buckets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBucketsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.buckets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBucketsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getContributeJsonQueryKey() {
  return ['contribute.json', '/contribute.json'] as const
}

export function getContributeJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['contribute.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['contribute.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContributeJsonQueryKey>
  >({
    queryKey: getContributeJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['contribute.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createContributeJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['contribute.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['contribute.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getContributeJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['contribute.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getContributeJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
