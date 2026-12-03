import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getHealthKey() {
  return ['health'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getV1Key() {
  return ['v1'] as const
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

export function getGetReadyKey() {
  return ['ready', '/ready'] as const
}

export function useGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReady<
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ready.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetReadyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ready.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ClustersKey() {
  return ['v1', '/v1/clusters'] as const
}

export function useGetV1Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ClustersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Clusters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ClustersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ClustersClusterDatabasesKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{cluster}/databases', params, keyArgs] as const
}

export function useGetV1ClustersClusterDatabases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterDatabases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.clusters(params).databases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ClustersClusterDatabasesKey() {
  return ['v1', '/v1/clusters/{cluster}/databases', 'POST'] as const
}

export function usePostV1ClustersClusterDatabases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClustersClusterDatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ClustersClusterDatabasesDatabaseKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}', 'DELETE'] as const
}

export function useDeleteV1ClustersClusterDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ClustersClusterDatabasesDatabaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersClusterDatabasesDatabaseTablesKey(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1ClustersClusterDatabasesDatabaseTables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesDatabaseTablesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterDatabasesDatabaseTables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesDatabaseTablesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}/tables', 'POST'] as const
}

export function usePostV1ClustersClusterDatabasesDatabaseTables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClustersClusterDatabasesDatabaseTablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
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
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersClusterDatabasesDatabaseTablesTableKey(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
) {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ClustersClusterDatabasesDatabaseTablesTable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesDatabaseTablesTableKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterDatabasesDatabaseTablesTable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesDatabaseTablesTableKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ClustersClusterDatabasesDatabaseTablesTableKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}/tables/{table}', 'DELETE'] as const
}

export function useDeleteV1ClustersClusterDatabasesDatabaseTablesTable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ClustersClusterDatabasesDatabaseTablesTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ClustersClusterDatabasesDatabaseTablesTableKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}/tables/{table}', 'PATCH'] as const
}

export function usePatchV1ClustersClusterDatabasesDatabaseTablesTable<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ClustersClusterDatabasesDatabaseTablesTableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['patch']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ClustersClusterDatabasesDatabaseTablesTablePartitionsKey(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
    >['partitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1ClustersClusterDatabasesDatabaseTablesTablePartitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['partitions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
      >['partitions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesDatabaseTablesTablePartitionsKey(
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .partitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ClustersClusterDatabasesDatabaseTablesTablePartitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['partitions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
      >['partitions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ClustersClusterDatabasesDatabaseTablesTablePartitionsKey(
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
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .partitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesTablePartitionsKey() {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions',
    'POST',
  ] as const
}

export function usePostV1ClustersClusterDatabasesDatabaseTablesTablePartitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['partitions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['partitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['partitions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClustersClusterDatabasesDatabaseTablesTablePartitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['partitions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['partitions']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['partitions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['partitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .partitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionKey() {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions/{partition}',
    'DELETE',
  ] as const
}

export function useDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['partitions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
    >['partitions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['partitions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['partitions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['partitions']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
                >['partitions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
                >['partitions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .partitions(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesTableRecordsKey() {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/records',
    'POST',
  ] as const
}

export function usePostV1ClustersClusterDatabasesDatabaseTablesTableRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['records']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['records']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['records']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['records']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClustersClusterDatabasesDatabaseTablesTableRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
            >['records']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['records']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
          >['records']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['records']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
              >['records']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .clusters(params)
          .databases(params2)
          .tables(params3)
          .records.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1OpenapiJsonKey() {
  return ['v1', '/v1/openapi.json'] as const
}

export function useGetV1OpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OpenapiJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['openapi.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OpenapiJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
