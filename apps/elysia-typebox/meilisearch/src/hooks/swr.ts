import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetBatchesKey(options?: Parameters<typeof client.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batches', '/batches', keyArgs] as const
}

export function useGetBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBatchesBatchUidKey(params: Parameters<typeof client.batches>[0]) {
  return ['batches', '/batches/{batchUid}', params] as const
}

export function useGetBatchesBatchUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchesBatchUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchesBatchUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchesBatchUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDumpsKey() {
  return ['dumps', '/dumps', 'POST'] as const
}

export function usePostDumps<
  TError = Exclude<Awaited<ReturnType<typeof client.dumps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dumps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.dumps.post>[0]
      options?: Parameters<typeof client.dumps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDumpsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dumps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.dumps.post>[0]
        options?: Parameters<typeof client.dumps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.dumps.post>[0]
            options?: Parameters<typeof client.dumps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dumps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExperimentalFeaturesKey() {
  return ['experimental-features', '/experimental-features'] as const
}

export function useGetExperimentalFeatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['experimental-features']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExperimentalFeaturesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['experimental-features'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExperimentalFeatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['experimental-features']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExperimentalFeaturesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['experimental-features']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['experimental-features'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchExperimentalFeaturesKey() {
  return ['experimental-features', '/experimental-features', 'PATCH'] as const
}

export function usePatchExperimentalFeatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['experimental-features']['patch']>[0]
      options?: Parameters<(typeof client)['experimental-features']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExperimentalFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['experimental-features']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['experimental-features']['patch']>[0]
        options?: Parameters<(typeof client)['experimental-features']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['experimental-features']['patch']>[0]
            options?: Parameters<(typeof client)['experimental-features']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['experimental-features'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexesKey(options?: Parameters<typeof client.indexes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes', keyArgs] as const
}

export function useGetIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.indexes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.indexes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexesKey() {
  return ['indexes', '/indexes', 'POST'] as const
}

export function usePostIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.indexes.post>[0]
      options?: Parameters<typeof client.indexes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.indexes.post>[0]
        options?: Parameters<typeof client.indexes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.indexes.post>[0]
            options?: Parameters<typeof client.indexes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}', params] as const
}

export function useGetIndexesIndexUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidKey() {
  return ['indexes', '/indexes/{indexUid}', 'DELETE'] as const
}

export function useDeleteIndexesIndexUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIndexesIndexUidKey() {
  return ['indexes', '/indexes/{indexUid}', 'PATCH'] as const
}

export function usePatchIndexesIndexUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIndexesIndexUidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexesIndexUidDeleteBatchKey() {
  return ['indexes', '/indexes/{indexUid}/delete-batch', 'POST'] as const
}

export function usePostIndexesIndexUidDeleteBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidDeleteBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['delete-batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['delete-batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          ['delete-batch'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidDocumentsKey(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{indexUid}/documents', params, keyArgs] as const
}

export function useGetIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidDocumentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidDocumentsKey() {
  return ['indexes', '/indexes/{indexUid}/documents', 'PUT'] as const
}

export function usePutIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[0]
        options: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[0]
        options: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[0]
            options: Parameters<ReturnType<typeof client.indexes>['documents']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).documents.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexesIndexUidDocumentsKey() {
  return ['indexes', '/indexes/{indexUid}/documents', 'POST'] as const
}

export function usePostIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[0]
            options: Parameters<ReturnType<typeof client.indexes>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidDocumentsKey() {
  return ['indexes', '/indexes/{indexUid}/documents', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).documents.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexesIndexUidDocumentsDeleteKey() {
  return ['indexes', '/indexes/{indexUid}/documents/delete', 'POST'] as const
}

export function usePostIndexesIndexUidDocumentsDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidDocumentsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['documents']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['documents']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .documents.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexesIndexUidDocumentsEditKey() {
  return ['indexes', '/indexes/{indexUid}/documents/edit', 'POST'] as const
}

export function usePostIndexesIndexUidDocumentsEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidDocumentsEditKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['edit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['documents']['edit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .documents.edit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexesIndexUidDocumentsFetchKey() {
  return ['indexes', '/indexes/{indexUid}/documents/fetch', 'POST'] as const
}

export function usePostIndexesIndexUidDocumentsFetch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidDocumentsFetchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['documents']['fetch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['documents']['fetch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .documents.fetch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidDocumentsDocumentIdKey(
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

export function useGetIndexesIndexUidDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidDocumentsDocumentIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).documents(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidDocumentsDocumentIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).documents(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidDocumentsDocumentIdKey() {
  return ['indexes', '/indexes/{indexUid}/documents/{documentId}', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  params2: Parameters<ReturnType<typeof client.indexes>['documents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.indexes>['documents']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .documents(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIndexesIndexUidFacetSearchKey() {
  return ['indexes', '/indexes/{indexUid}/facet-search', 'POST'] as const
}

export function usePostIndexesIndexUidFacetSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidFacetSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['facet-search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['facet-search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          ['facet-search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSearchKey(
  params: Parameters<typeof client.indexes>[0],
  options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{indexUid}/search', params, keyArgs] as const
}

export function useGetIndexesIndexUidSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.indexes>['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexesIndexUidSearchKey() {
  return ['indexes', '/indexes/{indexUid}/search', 'POST'] as const
}

export function usePostIndexesIndexUidSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}/settings', params] as const
}

export function useGetIndexesIndexUidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsKey() {
  return ['indexes', '/indexes/{indexUid}/settings', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['settings']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).settings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIndexesIndexUidSettingsKey() {
  return ['indexes', '/indexes/{indexUid}/settings', 'PATCH'] as const
}

export function usePatchIndexesIndexUidSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIndexesIndexUidSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['settings']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsChatKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}/settings/chat', params] as const
}

export function useGetIndexesIndexUidSettingsChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsChatKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsChatKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.chat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsChatKey() {
  return ['indexes', '/indexes/{indexUid}/settings/chat', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.chat.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsChatKey() {
  return ['indexes', '/indexes/{indexUid}/settings/chat', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsChat<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['chat']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['settings']['chat']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.chat.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsDictionaryKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/dictionary', params] as const
}

export function useGetIndexesIndexUidSettingsDictionary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsDictionaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.dictionary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsDictionary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsDictionaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.dictionary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsDictionaryKey() {
  return ['indexes', '/indexes/{indexUid}/settings/dictionary', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsDictionary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsDictionaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['dictionary']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.dictionary.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsDictionaryKey() {
  return ['indexes', '/indexes/{indexUid}/settings/dictionary', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsDictionary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['dictionary']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsDictionaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['dictionary']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['dictionary']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['dictionary']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['dictionary']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.dictionary.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsDisplayedAttributesKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/displayed-attributes', params] as const
}

export function useGetIndexesIndexUidSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsDisplayedAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['displayed-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsDisplayedAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['displayed-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsDisplayedAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/displayed-attributes', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsDisplayedAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['displayed-attributes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['displayed-attributes'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsDisplayedAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/displayed-attributes', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsDisplayedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsDisplayedAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['displayed-attributes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['displayed-attributes'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsDistinctAttributeKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/distinct-attribute', params] as const
}

export function useGetIndexesIndexUidSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsDistinctAttributeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['distinct-attribute'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsDistinctAttributeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['distinct-attribute'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsDistinctAttributeKey() {
  return ['indexes', '/indexes/{indexUid}/settings/distinct-attribute', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsDistinctAttributeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['distinct-attribute']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['distinct-attribute'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsDistinctAttributeKey() {
  return ['indexes', '/indexes/{indexUid}/settings/distinct-attribute', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsDistinctAttribute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsDistinctAttributeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['distinct-attribute']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['distinct-attribute'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsEmbeddersKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/embedders', params] as const
}

export function useGetIndexesIndexUidSettingsEmbedders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsEmbeddersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.embedders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsEmbedders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsEmbeddersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.embedders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsEmbeddersKey() {
  return ['indexes', '/indexes/{indexUid}/settings/embedders', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsEmbedders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['embedders']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsEmbeddersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['embedders']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['embedders']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['embedders']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.embedders.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIndexesIndexUidSettingsEmbeddersKey() {
  return ['indexes', '/indexes/{indexUid}/settings/embedders', 'PATCH'] as const
}

export function usePatchIndexesIndexUidSettingsEmbedders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIndexesIndexUidSettingsEmbeddersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['embedders']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['embedders']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.embedders.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsFacetSearchKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/facet-search', params] as const
}

export function useGetIndexesIndexUidSettingsFacetSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsFacetSearchKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['facet-search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsFacetSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsFacetSearchKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['facet-search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsFacetSearchKey() {
  return ['indexes', '/indexes/{indexUid}/settings/facet-search', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsFacetSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['facet-search']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsFacetSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['facet-search']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['facet-search']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['facet-search']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['facet-search'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsFacetSearchKey() {
  return ['indexes', '/indexes/{indexUid}/settings/facet-search', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsFacetSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsFacetSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['facet-search']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['facet-search']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['facet-search'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsFacetingKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/faceting', params] as const
}

export function useGetIndexesIndexUidSettingsFaceting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsFacetingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.faceting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsFaceting<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsFacetingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.faceting.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsFacetingKey() {
  return ['indexes', '/indexes/{indexUid}/settings/faceting', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsFaceting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsFacetingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['faceting']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.faceting.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIndexesIndexUidSettingsFacetingKey() {
  return ['indexes', '/indexes/{indexUid}/settings/faceting', 'PATCH'] as const
}

export function usePatchIndexesIndexUidSettingsFaceting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIndexesIndexUidSettingsFacetingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['faceting']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['faceting']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.faceting.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsFilterableAttributesKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/filterable-attributes', params] as const
}

export function useGetIndexesIndexUidSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsFilterableAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['filterable-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsFilterableAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['filterable-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsFilterableAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/filterable-attributes', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsFilterableAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['filterable-attributes'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsFilterableAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/filterable-attributes', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsFilterableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsFilterableAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['filterable-attributes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['filterable-attributes'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsLocalizedAttributesKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/localized-attributes', params] as const
}

export function useGetIndexesIndexUidSettingsLocalizedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsLocalizedAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['localized-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsLocalizedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsLocalizedAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['localized-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsLocalizedAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/localized-attributes', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsLocalizedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsLocalizedAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['localized-attributes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['localized-attributes'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsLocalizedAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/localized-attributes', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsLocalizedAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsLocalizedAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['localized-attributes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['localized-attributes'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsNonSeparatorTokensKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/non-separator-tokens', params] as const
}

export function useGetIndexesIndexUidSettingsNonSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsNonSeparatorTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['non-separator-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsNonSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsNonSeparatorTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['non-separator-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsNonSeparatorTokensKey() {
  return ['indexes', '/indexes/{indexUid}/settings/non-separator-tokens', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsNonSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsNonSeparatorTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['non-separator-tokens'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsNonSeparatorTokensKey() {
  return ['indexes', '/indexes/{indexUid}/settings/non-separator-tokens', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsNonSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsNonSeparatorTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['non-separator-tokens']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['non-separator-tokens'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsPaginationKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/pagination', params] as const
}

export function useGetIndexesIndexUidSettingsPagination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsPaginationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.pagination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsPagination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsPaginationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.pagination.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsPaginationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/pagination', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsPagination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['pagination']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsPaginationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['pagination']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['pagination']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['pagination']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.pagination.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIndexesIndexUidSettingsPaginationKey() {
  return ['indexes', '/indexes/{indexUid}/settings/pagination', 'PATCH'] as const
}

export function usePatchIndexesIndexUidSettingsPagination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['pagination']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIndexesIndexUidSettingsPaginationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['pagination']['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['pagination']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['pagination']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['pagination']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.pagination.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsPrefixSearchKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/prefix-search', params] as const
}

export function useGetIndexesIndexUidSettingsPrefixSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsPrefixSearchKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['prefix-search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsPrefixSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsPrefixSearchKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['prefix-search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsPrefixSearchKey() {
  return ['indexes', '/indexes/{indexUid}/settings/prefix-search', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsPrefixSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['prefix-search']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsPrefixSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['prefix-search']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['prefix-search']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['prefix-search']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['prefix-search']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['prefix-search'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsPrefixSearchKey() {
  return ['indexes', '/indexes/{indexUid}/settings/prefix-search', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsPrefixSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsPrefixSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['prefix-search']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['prefix-search'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsProximityPrecisionKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/proximity-precision', params] as const
}

export function useGetIndexesIndexUidSettingsProximityPrecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsProximityPrecisionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['proximity-precision'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsProximityPrecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsProximityPrecisionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['proximity-precision'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsProximityPrecisionKey() {
  return ['indexes', '/indexes/{indexUid}/settings/proximity-precision', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsProximityPrecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsProximityPrecisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['proximity-precision']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['proximity-precision'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsProximityPrecisionKey() {
  return ['indexes', '/indexes/{indexUid}/settings/proximity-precision', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsProximityPrecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsProximityPrecisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['proximity-precision']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['proximity-precision'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsRankingRulesKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/ranking-rules', params] as const
}

export function useGetIndexesIndexUidSettingsRankingRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsRankingRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['ranking-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsRankingRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsRankingRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['ranking-rules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsRankingRulesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/ranking-rules', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsRankingRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsRankingRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['ranking-rules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['ranking-rules'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsRankingRulesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/ranking-rules', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsRankingRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsRankingRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['ranking-rules']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['ranking-rules'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsSearchCutoffMsKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/search-cutoff-ms', params] as const
}

export function useGetIndexesIndexUidSettingsSearchCutoffMs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSearchCutoffMsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['search-cutoff-ms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsSearchCutoffMs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSearchCutoffMsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['search-cutoff-ms'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsSearchCutoffMsKey() {
  return ['indexes', '/indexes/{indexUid}/settings/search-cutoff-ms', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsSearchCutoffMs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsSearchCutoffMsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['search-cutoff-ms'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsSearchCutoffMsKey() {
  return ['indexes', '/indexes/{indexUid}/settings/search-cutoff-ms', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsSearchCutoffMs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsSearchCutoffMsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['search-cutoff-ms']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['search-cutoff-ms'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsSearchableAttributesKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/searchable-attributes', params] as const
}

export function useGetIndexesIndexUidSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSearchableAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['searchable-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSearchableAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['searchable-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsSearchableAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/searchable-attributes', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsSearchableAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['searchable-attributes'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsSearchableAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/searchable-attributes', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsSearchableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsSearchableAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['searchable-attributes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['searchable-attributes'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsSeparatorTokensKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/separator-tokens', params] as const
}

export function useGetIndexesIndexUidSettingsSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSeparatorTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['separator-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSeparatorTokensKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['separator-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsSeparatorTokensKey() {
  return ['indexes', '/indexes/{indexUid}/settings/separator-tokens', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsSeparatorTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['separator-tokens']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['separator-tokens'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsSeparatorTokensKey() {
  return ['indexes', '/indexes/{indexUid}/settings/separator-tokens', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsSeparatorTokens<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsSeparatorTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['separator-tokens']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['separator-tokens'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsSortableAttributesKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/sortable-attributes', params] as const
}

export function useGetIndexesIndexUidSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSortableAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['sortable-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSortableAttributesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['sortable-attributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsSortableAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/sortable-attributes', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsSortableAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['sortable-attributes']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['sortable-attributes'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsSortableAttributesKey() {
  return ['indexes', '/indexes/{indexUid}/settings/sortable-attributes', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsSortableAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsSortableAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['sortable-attributes']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['sortable-attributes'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsStopWordsKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/stop-words', params] as const
}

export function useGetIndexesIndexUidSettingsStopWords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsStopWordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['stop-words'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsStopWords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsStopWordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['stop-words'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsStopWordsKey() {
  return ['indexes', '/indexes/{indexUid}/settings/stop-words', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsStopWords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsStopWordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['stop-words']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['stop-words'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsStopWordsKey() {
  return ['indexes', '/indexes/{indexUid}/settings/stop-words', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsStopWords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['stop-words']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsStopWordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['stop-words']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['stop-words']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['stop-words']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['stop-words']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['stop-words'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsSynonymsKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/synonyms', params] as const
}

export function useGetIndexesIndexUidSettingsSynonyms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSynonymsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.synonyms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsSynonyms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsSynonymsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).settings.synonyms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIndexesIndexUidSettingsSynonymsKey() {
  return ['indexes', '/indexes/{indexUid}/settings/synonyms', 'PUT'] as const
}

export function usePutIndexesIndexUidSettingsSynonyms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIndexesIndexUidSettingsSynonymsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['synonyms']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.synonyms.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsSynonymsKey() {
  return ['indexes', '/indexes/{indexUid}/settings/synonyms', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsSynonyms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsSynonymsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['settings']['synonyms']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['synonyms']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings.synonyms.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSettingsTypoToleranceKey(
  params: Parameters<typeof client.indexes>[0],
) {
  return ['indexes', '/indexes/{indexUid}/settings/typo-tolerance', params] as const
}

export function useGetIndexesIndexUidSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsTypoToleranceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['typo-tolerance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSettingsTypoToleranceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .indexes(params)
          .settings['typo-tolerance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIndexesIndexUidSettingsTypoToleranceKey() {
  return ['indexes', '/indexes/{indexUid}/settings/typo-tolerance', 'DELETE'] as const
}

export function useDeleteIndexesIndexUidSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexesIndexUidSettingsTypoToleranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['typo-tolerance']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['typo-tolerance'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIndexesIndexUidSettingsTypoToleranceKey() {
  return ['indexes', '/indexes/{indexUid}/settings/typo-tolerance', 'PATCH'] as const
}

export function usePatchIndexesIndexUidSettingsTypoTolerance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIndexesIndexUidSettingsTypoToleranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.indexes>['settings']['typo-tolerance']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .indexes(params)
          .settings['typo-tolerance'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidSimilarKey(
  params: Parameters<typeof client.indexes>[0],
  options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{indexUid}/similar', params, keyArgs] as const
}

export function useGetIndexesIndexUidSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.indexes>['similar']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidSimilarKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).similar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexesIndexUidSimilarKey() {
  return ['indexes', '/indexes/{indexUid}/similar', 'POST'] as const
}

export function usePostIndexesIndexUidSimilar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexesIndexUidSimilarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['similar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[0]
        options?: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[0]
            options?: Parameters<ReturnType<typeof client.indexes>['similar']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.indexes(params).similar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIndexesIndexUidStatsKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{indexUid}/stats', params] as const
}

export function useGetIndexesIndexUidStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidStatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexesIndexUidStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.indexes>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexesIndexUidStatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.indexes>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexes(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKeysKey(options: Parameters<typeof client.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys', keyArgs] as const
}

export function useGetKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKeysKey() {
  return ['keys', '/keys', 'POST'] as const
}

export function usePostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.keys.post>[0]
        options?: Parameters<typeof client.keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.keys.post>[0]
            options?: Parameters<typeof client.keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKeysUidOrKeyKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{uidOrKey}', params] as const
}

export function useGetKeysUidOrKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysUidOrKeyKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKeysUidOrKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetKeysUidOrKeyKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteKeysUidOrKeyKey() {
  return ['keys', '/keys/{uidOrKey}', 'DELETE'] as const
}

export function useDeleteKeysUidOrKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKeysUidOrKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchKeysUidOrKeyKey() {
  return ['keys', '/keys/{uidOrKey}', 'PATCH'] as const
}

export function usePatchKeysUidOrKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchKeysUidOrKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.keys>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.keys>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.keys(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLogsStderrKey() {
  return ['logs', '/logs/stderr', 'POST'] as const
}

export function usePostLogsStderr<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stderr.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.stderr.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.logs.stderr.post>[0]
      options?: Parameters<typeof client.logs.stderr.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogsStderrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.logs.stderr.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.logs.stderr.post>[0]
        options?: Parameters<typeof client.logs.stderr.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.logs.stderr.post>[0]
            options?: Parameters<typeof client.logs.stderr.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.logs.stderr.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLogsStreamKey() {
  return ['logs', '/logs/stream', 'POST'] as const
}

export function usePostLogsStream<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.stream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.logs.stream.post>[0]
      options?: Parameters<typeof client.logs.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.logs.stream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.logs.stream.post>[0]
        options?: Parameters<typeof client.logs.stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.logs.stream.post>[0]
            options?: Parameters<typeof client.logs.stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.logs.stream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLogsStreamKey() {
  return ['logs', '/logs/stream', 'DELETE'] as const
}

export function useDeleteLogsStream<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.stream.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.stream.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.logs.stream.delete>[0]
      options?: Parameters<typeof client.logs.stream.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLogsStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.logs.stream.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.logs.stream.delete>[0]
        options?: Parameters<typeof client.logs.stream.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.logs.stream.delete>[0]
            options?: Parameters<typeof client.logs.stream.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.logs.stream.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetricsKey() {
  return ['metrics', '/metrics'] as const
}

export function useGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMultiSearchKey() {
  return ['multi-search', '/multi-search', 'POST'] as const
}

export function usePostMultiSearch<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multi-search']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['multi-search']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['multi-search']['post']>[0]
      options?: Parameters<(typeof client)['multi-search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMultiSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['multi-search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['multi-search']['post']>[0]
        options?: Parameters<(typeof client)['multi-search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['multi-search']['post']>[0]
            options?: Parameters<(typeof client)['multi-search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['multi-search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworkKey() {
  return ['network', '/network'] as const
}

export function useGetNetwork<
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.network.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNetworkKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.network.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetwork<
  TError = Exclude<Awaited<ReturnType<typeof client.network.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.network.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNetworkKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.network.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.network.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchNetworkKey() {
  return ['network', '/network', 'PATCH'] as const
}

export function usePatchNetwork<
  TError = Exclude<Awaited<ReturnType<typeof client.network.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.network.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.network.patch>[0]
      options?: Parameters<typeof client.network.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNetworkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.network.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.network.patch>[0]
        options?: Parameters<typeof client.network.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.network.patch>[0]
            options?: Parameters<typeof client.network.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.network.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSnapshotsKey() {
  return ['snapshots', '/snapshots', 'POST'] as const
}

export function usePostSnapshots<
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.snapshots.post>[0]
      options?: Parameters<typeof client.snapshots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.snapshots.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.snapshots.post>[0]
        options?: Parameters<typeof client.snapshots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.snapshots.post>[0]
            options?: Parameters<typeof client.snapshots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.snapshots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStatsKey() {
  return ['stats', '/stats'] as const
}

export function useGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStats<
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.stats.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSwapIndexesKey() {
  return ['swap-indexes', '/swap-indexes', 'POST'] as const
}

export function usePostSwapIndexes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['swap-indexes']['post']>[0]
      options?: Parameters<(typeof client)['swap-indexes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSwapIndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['swap-indexes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['swap-indexes']['post']>[0]
        options?: Parameters<(typeof client)['swap-indexes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['swap-indexes']['post']>[0]
            options?: Parameters<(typeof client)['swap-indexes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['swap-indexes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksKey(options?: Parameters<typeof client.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tasks', '/tasks', keyArgs] as const
}

export function useGetTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTasksKey() {
  return ['tasks', '/tasks', 'DELETE'] as const
}

export function useDeleteTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.tasks.delete>[0]
      options?: Parameters<typeof client.tasks.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tasks.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.tasks.delete>[0]
        options?: Parameters<typeof client.tasks.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.tasks.delete>[0]
            options?: Parameters<typeof client.tasks.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTasksCancelKey() {
  return ['tasks', '/tasks/cancel', 'POST'] as const
}

export function usePostTasksCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.tasks.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tasks.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.tasks.cancel.post>[0]
      options?: Parameters<typeof client.tasks.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTasksCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tasks.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.tasks.cancel.post>[0]
        options?: Parameters<typeof client.tasks.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.tasks.cancel.post>[0]
            options?: Parameters<typeof client.tasks.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tasks.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTasksTaskUidKey(params: Parameters<typeof client.tasks>[0]) {
  return ['tasks', '/tasks/{taskUid}', params] as const
}

export function useGetTasksTaskUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksTaskUidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTasksTaskUid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tasks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTasksTaskUidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tasks>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVersionKey() {
  return ['version', '/version'] as const
}

export function useGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
