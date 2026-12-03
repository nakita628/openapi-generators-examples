import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getSnapshotsKey() {
  return ['snapshots'] as const
}

export function getSnapshotsSecondSnapshotIdChangedblocksQueryKey(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['changedblocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots/{secondSnapshotId}/changedblocks', params, keyArgs] as const
}

export function getSnapshotsSecondSnapshotIdChangedblocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['changedblocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['changedblocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['changedblocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['changedblocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsSecondSnapshotIdChangedblocksQueryKey>
  >({
    queryKey: getSnapshotsSecondSnapshotIdChangedblocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshots(params)
        .changedblocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSnapshotsSecondSnapshotIdChangedblocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['changedblocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['changedblocks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snapshots>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['changedblocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSnapshotsSecondSnapshotIdChangedblocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['changedblocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnapshotsSecondSnapshotIdChangedblocksQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSnapshotsSnapshotIdBlocksQueryKey(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['blocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots/{snapshotId}/blocks', params, keyArgs] as const
}

export function getSnapshotsSnapshotIdBlocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['blocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.snapshots>[0],
  options?: Parameters<ReturnType<typeof client.snapshots>['blocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.snapshots>['blocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsSnapshotIdBlocksQueryKey>
  >({
    queryKey: getSnapshotsSnapshotIdBlocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .snapshots(params)
        .blocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSnapshotsSnapshotIdBlocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['blocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.snapshots>['blocks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.snapshots>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.snapshots>['blocks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSnapshotsSnapshotIdBlocksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.snapshots>['blocks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSnapshotsSnapshotIdBlocksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
      body: Parameters<typeof client.snapshots.post>[0]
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

export function createPostSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.snapshots.post>[0]
            options?: Parameters<typeof client.snapshots.post>[1]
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
    const mutationDefaults = getPostSnapshotsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
