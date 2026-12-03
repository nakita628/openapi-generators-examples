import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getUserIdKey() {
  return ['{userId}'] as const
}

export function getGetUserIdDataSourcesKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/dataSources', params, keyArgs] as const
}

export function useGetUserIdDataSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).dataSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserIdDataSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['dataSources']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataSources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).dataSources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserIdDataSourcesKey() {
  return ['{userId}', '/{userId}/dataSources', 'POST'] as const
}

export function usePostUserIdDataSources<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserIdDataSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataSources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['dataSources']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['dataSources']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).dataSources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserIdDataSourcesDataSourceIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
) {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', params, params2] as const
}

export function useGetUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesDataSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).dataSources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesDataSourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).dataSources(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserIdDataSourcesDataSourceIdKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', 'PUT'] as const
}

export function usePutUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserIdDataSourcesDataSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).dataSources(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserIdDataSourcesDataSourceIdKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}', 'DELETE'] as const
}

export function useDeleteUserIdDataSourcesDataSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserIdDataSourcesDataSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserIdDataSourcesDataSourceIdDataPointChangesKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/dataPointChanges',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetUserIdDataSourcesDataSourceIdDataPointChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesDataSourceIdDataPointChangesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .dataPointChanges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserIdDataSourcesDataSourceIdDataPointChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesDataSourceIdDataPointChangesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client>['dataSources']>['dataPointChanges']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .dataPointChanges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .datasets(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .datasets(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey() {
  return [
    '{userId}',
    '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}',
    'DELETE',
  ] as const
}

export function useDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .datasets(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey() {
  return ['{userId}', '/{userId}/dataSources/{dataSourceId}/datasets/{datasetId}', 'PATCH'] as const
}

export function usePatchUserIdDataSourcesDataSourceIdDatasetsDatasetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['dataSources']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserIdDataSourcesDataSourceIdDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>['dataSources']>['datasets']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client(params)
          .dataSources(params2)
          .datasets(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserIdDatasetAggregateKey() {
  return ['{userId}', '/{userId}/dataset:aggregate', 'POST'] as const
}

export function usePostUserIdDatasetAggregate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserIdDatasetAggregateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dataset:aggregate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
        options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[0]
            options?: Parameters<ReturnType<typeof client>['dataset:aggregate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)['dataset:aggregate'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserIdSessionsKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/sessions', params, keyArgs] as const
}

export function useGetUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserIdSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserIdSessionsSessionIdKey() {
  return ['{userId}', '/{userId}/sessions/{sessionId}', 'PUT'] as const
}

export function usePutUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserIdSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).sessions(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserIdSessionsSessionIdKey() {
  return ['{userId}', '/{userId}/sessions/{sessionId}', 'DELETE'] as const
}

export function useDeleteUserIdSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['sessions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserIdSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>['sessions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>['sessions']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).sessions(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
