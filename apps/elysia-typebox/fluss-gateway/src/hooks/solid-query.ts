import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ClustersQueryKey() {
  return ['v1', '/v1/clusters'] as const
}

export function getV1ClustersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.clusters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersQueryKey>
  >({
    queryKey: getV1ClustersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Clusters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.clusters.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.clusters.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1ClustersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.clusters.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ClustersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ClustersClusterDatabasesQueryKey(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/clusters/{cluster}/databases', params, keyArgs] as const
}

export function getV1ClustersClusterDatabasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterDatabasesQueryKey>
  >({
    queryKey: getV1ClustersClusterDatabasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ClustersClusterDatabases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ClustersClusterDatabasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ClustersClusterDatabasesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ClustersClusterDatabasesMutationKey() {
  return ['v1', '/v1/clusters/{cluster}/databases', 'POST'] as const
}

export function getPostV1ClustersClusterDatabasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClustersClusterDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.clusters(params).databases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ClustersClusterDatabases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.clusters>['databases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.clusters>['databases']['post']>[1]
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
    const mutationDefaults = getPostV1ClustersClusterDatabasesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1ClustersClusterDatabasesDatabaseMutationKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}', 'DELETE'] as const
}

export function getDeleteV1ClustersClusterDatabasesDatabaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ClustersClusterDatabasesDatabaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ClustersClusterDatabasesDatabase<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['delete']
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
    const mutationDefaults = getDeleteV1ClustersClusterDatabasesDatabaseMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ClustersClusterDatabasesDatabaseTablesQueryKey(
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

export function getV1ClustersClusterDatabasesDatabaseTablesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterDatabasesDatabaseTablesQueryKey>
  >({
    queryKey: getV1ClustersClusterDatabasesDatabaseTablesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ClustersClusterDatabasesDatabaseTables<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ClustersClusterDatabasesDatabaseTablesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ClustersClusterDatabasesDatabaseTablesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesMutationKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}/tables', 'POST'] as const
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClustersClusterDatabasesDatabaseTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ClustersClusterDatabasesDatabaseTables<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']['post']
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
    const mutationDefaults = getPostV1ClustersClusterDatabasesDatabaseTablesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ClustersClusterDatabasesDatabaseTablesTableQueryKey(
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

export function getV1ClustersClusterDatabasesDatabaseTablesTableQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterDatabasesDatabaseTablesTableQueryKey>
  >({
    queryKey: getV1ClustersClusterDatabasesDatabaseTablesTableQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ClustersClusterDatabasesDatabaseTablesTable<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getV1ClustersClusterDatabasesDatabaseTablesTableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ClustersClusterDatabasesDatabaseTablesTableQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1ClustersClusterDatabasesDatabaseTablesTableMutationKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}/tables/{table}', 'DELETE'] as const
}

export function getDeleteV1ClustersClusterDatabasesDatabaseTablesTableMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ClustersClusterDatabasesDatabaseTablesTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ClustersClusterDatabasesDatabaseTablesTable<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getDeleteV1ClustersClusterDatabasesDatabaseTablesTableMutationOptions<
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

export function getPatchV1ClustersClusterDatabasesDatabaseTablesTableMutationKey() {
  return ['v1', '/v1/clusters/{cluster}/databases/{database}/tables/{table}', 'PATCH'] as const
}

export function getPatchV1ClustersClusterDatabasesDatabaseTablesTableMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ClustersClusterDatabasesDatabaseTablesTableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1ClustersClusterDatabasesDatabaseTablesTable<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
    const mutationDefaults = getPatchV1ClustersClusterDatabasesDatabaseTablesTableMutationOptions<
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

export function getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsQueryKey(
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

export function getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['partitions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
    >['partitions']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsQueryKey>
  >({
    queryKey: getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ClustersClusterDatabasesDatabaseTablesTablePartitions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
        >['partitions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
      >['partitions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ClustersClusterDatabasesDatabaseTablesTablePartitionsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesTablePartitionsMutationKey() {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions',
    'POST',
  ] as const
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesTablePartitionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClustersClusterDatabasesDatabaseTablesTablePartitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .partitions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ClustersClusterDatabasesDatabaseTablesTablePartitions<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostV1ClustersClusterDatabasesDatabaseTablesTablePartitionsMutationOptions<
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

export function getDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionMutationKey() {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/partitions/{partition}',
    'DELETE',
  ] as const
}

export function getDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
    >['partitions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .partitions(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartition<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
    >['partitions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getDeleteV1ClustersClusterDatabasesDatabaseTablesTablePartitionsPartitionMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesTableRecordsMutationKey() {
  return [
    'v1',
    '/v1/clusters/{cluster}/databases/{database}/tables/{table}/records',
    'POST',
  ] as const
}

export function getPostV1ClustersClusterDatabasesDatabaseTablesTableRecordsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.clusters>[0],
  params2: Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ClustersClusterDatabasesDatabaseTablesTableRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .clusters(params)
        .databases(params2)
        .tables(params3)
        .records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ClustersClusterDatabasesDatabaseTablesTableRecords<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.clusters>['databases']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.clusters>['databases']>['tables']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostV1ClustersClusterDatabasesDatabaseTablesTableRecordsMutationOptions<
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

export function getV1OpenapiJsonQueryKey() {
  return ['v1', '/v1/openapi.json'] as const
}

export function getV1OpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['openapi.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OpenapiJsonQueryKey>
  >({
    queryKey: getV1OpenapiJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1OpenapiJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['openapi.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1OpenapiJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['openapi.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1OpenapiJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
